import { useState, useCallback, useRef, useEffect } from "react";
import { Taxonomy, TaxonomyItem, mockTaxonomies } from "./types/taxonomy";
import { TaxonomyNavigation } from "./components/TaxonomyNavigation";
import { TaxonomyColumn } from "./components/TaxonomyColumn";
import { TaxonomyToolbar } from "./components/TaxonomyToolbar";
import { TopBar } from "./components/TopBar";
import { AddItemDialog } from "./components/AddItemDialog";
import { ImportTaxonomyDialog } from "./components/ImportTaxonomyDialog";
import { DetailsPanel } from "./components/DetailsPanel";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./components/ui/sheet";
import { TooltipProvider } from "./components/ui/tooltip";
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

export interface HistoryEntry {
  taxonomy: Taxonomy;
  description: string;
  timestamp: number;
}

export default function App() {
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>(mockTaxonomies);
  const [selectedTaxonomy, setSelectedTaxonomy] = useState<Taxonomy>();
  const [selectedPath, setSelectedPath] = useState<TaxonomyItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null);
  const [highlightedItems, setHighlightedItems] = useState<Set<string>>(new Set());
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [addDialogState, setAddDialogState] = useState<{
    parentId?: string;
    rank: string;
  }>({ rank: '' });
  const [columnFilters, setColumnFilters] = useState<{ [rank: string]: string }>({});
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [multiSelectedItems, setMultiSelectedItems] = useState<Set<string>>(new Set());
  const [multiSelectRank, setMultiSelectRank] = useState<string | null>(null);
  const [lastSelectedId, setLastSelectedId] = useState<string | null>(null);
  
  // Details panel state
  const [detailsPanelOpen, setDetailsPanelOpen] = useState(false);
  const [detailsPanelItem, setDetailsPanelItem] = useState<TaxonomyItem | null>(null);
  
  // History tracking
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Refs to control column scrolling
  const columnRefs = useRef<{ [key: string]: { scrollToItem: (itemId: string) => void } }>({});
  const historyIndexRef = useRef(-1);

  // Sync ref with state
  useEffect(() => {
    historyIndexRef.current = historyIndex;
  }, [historyIndex]);

  // Dark mode detection based on system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const updateTheme = (e: MediaQueryList | MediaQueryListEvent) => {
      if (e.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };
    
    // Set initial theme
    updateTheme(mediaQuery);
    
    // Listen for changes
    mediaQuery.addEventListener('change', updateTheme);
    
    return () => mediaQuery.removeEventListener('change', updateTheme);
  }, []);

  // Add to history - defined early to avoid circular dependencies
  const addToHistory = (taxonomy: Taxonomy, description: string) => {
    const currentIndex = historyIndexRef.current;
    
    setHistory(prev => {
      // Remove any future history if we're not at the end
      const newHistory = prev.slice(0, currentIndex + 1);
      // Add new entry
      newHistory.push({
        taxonomy: { ...taxonomy },
        description,
        timestamp: Date.now()
      });
      // Limit history to 50 entries
      if (newHistory.length > 50) {
        newHistory.shift();
        return newHistory;
      }
      return newHistory;
    });
    
    // Update history index
    setHistoryIndex(prev => {
      const newHistory = history.slice(0, prev + 1);
      newHistory.push({ taxonomy, description, timestamp: Date.now() });
      // If we're at the limit, don't increment (we shifted one off)
      if (newHistory.length > 50) {
        return prev;
      }
      return prev + 1;
    });
  };

  const handleSelectTaxonomy = (taxonomy: Taxonomy) => {
    setSelectedTaxonomy(taxonomy);
    setSelectedPath([]);
    setSelectedItem(null);
    setHighlightedItems(new Set());
    setColumnFilters({});
    setIsPanelOpen(false);
    setMultiSelectedItems(new Set());
    setMultiSelectRank(null);
    setLastSelectedId(null);
    // Reset history when switching taxonomies - initialize with original state
    setHistory([{
      taxonomy: { ...taxonomy },
      description: 'Original state',
      timestamp: Date.now()
    }]);
    setHistoryIndex(0);
  };

  const handleImportTaxonomy = (newTaxonomy: Taxonomy) => {
    // Add the new taxonomy to the list
    setTaxonomies(prev => [...prev, newTaxonomy]);
    
    // Automatically select the imported taxonomy
    setSelectedTaxonomy(newTaxonomy);
    setSelectedPath([]);
    setSelectedItem(null);
    setHighlightedItems(new Set());
    // Initialize history with original state for imported taxonomy
    setHistory([{
      taxonomy: { ...newTaxonomy },
      description: 'Original state',
      timestamp: Date.now()
    }]);
    setHistoryIndex(0);
  };

  const handleDownloadTemplate = () => {
    // Create a template taxonomy structure
    const template: Taxonomy = {
      id: "template-id",
      name: "Sample Taxonomy Name",
      description: "A sample taxonomy to demonstrate the required structure",
      ranks: ["Level 1", "Level 2", "Level 3"],
      items: [
        {
          id: "item-1",
          name: "First Level Item A",
          rank: "Level 1",
          description: "Description for first level item A"
        },
        {
          id: "item-2", 
          name: "First Level Item B",
          rank: "Level 1",
          description: "Description for first level item B"
        },
        {
          id: "item-3",
          name: "Second Level Item A1",
          rank: "Level 2",
          parentId: "item-1",
          description: "Child of First Level Item A"
        },
        {
          id: "item-4",
          name: "Second Level Item A2", 
          rank: "Level 2",
          parentId: "item-1",
          description: "Another child of First Level Item A"
        },
        {
          id: "item-5",
          name: "Second Level Item B1",
          rank: "Level 2", 
          parentId: "item-2",
          description: "Child of First Level Item B"
        },
        {
          id: "item-6",
          name: "Third Level Item A1a",
          rank: "Level 3",
          parentId: "item-3", 
          description: "Grandchild item - child of Second Level Item A1",
          code: "EX001"
        }
      ]
    };

    // Add template metadata
    const templateWithMeta = {
      ...template,
      _template: true,
      _instructions: {
        usage: "Replace this template data with your own taxonomy structure",
        required_fields: {
          id: "Unique identifier for the taxonomy",
          name: "Display name for the taxonomy", 
          description: "Brief description of the taxonomy",
          ranks: "Array of rank names in hierarchical order (e.g., ['Kingdom', 'Phylum', 'Class'])",
          items: "Array of taxonomy items"
        },
        item_structure: {
          id: "Unique identifier for the item",
          name: "Display name for the item",
          rank: "Must match one of the ranks defined above", 
          parentId: "Optional - ID of parent item (omit for top-level items)",
          description: "Optional - Description of the item",
          code: "Optional - Unique code for leaf nodes (end of lineage)"
        },
        notes: [
          "All item IDs must be unique across the entire taxonomy",
          "Each item's rank must exist in the ranks array",
          "Parent-child relationships are created using parentId references",
          "Top-level items should not have a parentId",
          "Leaf nodes (end of lineage) can have unique codes for identification",
          "Codes should be unique across the entire taxonomy",
          "The structure will be validated during import"
        ]
      }
    };

    // Convert to JSON string with pretty formatting
    const jsonString = JSON.stringify(templateWithMeta, null, 2);

    // Create blob and download
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = 'taxonomy-import-template.json';
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportTaxonomy = (taxonomy: Taxonomy) => {
    // Create the export data
    const exportData = {
      ...taxonomy,
      exportedAt: new Date().toISOString(),
      version: "1.0"
    };

    // Convert to JSON string with pretty formatting
    const jsonString = JSON.stringify(exportData, null, 2);

    // Create blob and download
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `${taxonomy.name.toLowerCase().replace(/\s+/g, '-')}-taxonomy.json`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const findAllAncestors = useCallback((item: TaxonomyItem, taxonomy: Taxonomy): TaxonomyItem[] => {
    const ancestors: TaxonomyItem[] = [];
    let currentParentId = item.parentId;
    
    while (currentParentId) {
      const parent = taxonomy.items.find(i => i.id === currentParentId);
      if (parent) {
        ancestors.push(parent);
        currentParentId = parent.parentId;
      } else {
        break;
      }
    }
    
    return ancestors;
  }, []);

  const findAllDescendants = useCallback((item: TaxonomyItem, taxonomy: Taxonomy): TaxonomyItem[] => {
    const descendants: TaxonomyItem[] = [];
    const queue = [item.id];
    
    while (queue.length > 0) {
      const currentId = queue.shift()!;
      const children = taxonomy.items.filter(i => i.parentId === currentId);
      
      descendants.push(...children);
      queue.push(...children.map(child => child.id));
    }
    
    return descendants;
  }, []);

  const scrollToHighlightedItems = useCallback((highlightedItemIds: Set<string>) => {
    if (!selectedTaxonomy) return;

    // Group highlighted items by rank to find the topmost item in each column
    const itemsByRank: { [rank: string]: TaxonomyItem[] } = {};
    
    selectedTaxonomy.items.forEach(item => {
      if (highlightedItemIds.has(item.id)) {
        if (!itemsByRank[item.rank]) {
          itemsByRank[item.rank] = [];
        }
        itemsByRank[item.rank].push(item);
      }
    });

    // For each rank that has highlighted items, scroll to the first one
    Object.entries(itemsByRank).forEach(([rank, items]) => {
      if (items.length > 0 && columnRefs.current[rank]) {
        // Find the topmost item based on its actual position in the taxonomy.items array
        // This preserves the rendering order rather than alphabetical order
        const topmostItem = items.reduce((top, current) => {
          const topIndex = selectedTaxonomy.items.findIndex(i => i.id === top.id);
          const currentIndex = selectedTaxonomy.items.findIndex(i => i.id === current.id);
          return currentIndex < topIndex ? current : top;
        });
        
        // Use setTimeout to ensure the highlighting has been applied to the DOM
        setTimeout(() => {
          columnRefs.current[rank]?.scrollToItem(topmostItem.id);
        }, 50);
      }
    });
  }, [selectedTaxonomy]);

  const handleSelectItem = useCallback((item: TaxonomyItem, depth: number) => {
    if (!selectedTaxonomy) return;

    // Clear multi-selection
    setMultiSelectedItems(new Set());
    setMultiSelectRank(null);
    setLastSelectedId(null);

    // Always clear previous highlighting first
    setHighlightedItems(new Set());
    
    // Update the selected path to include this item at the correct depth
    // Use functional update to avoid stale state
    setSelectedPath(prevPath => {
      const newPath = prevPath.slice(0, depth);
      newPath[depth] = item;
      return newPath;
    });
    
    // Set the selected item
    setSelectedItem(item);
    
    // Find ancestors and descendants using the current taxonomy
    const ancestors = findAllAncestors(item, selectedTaxonomy);
    const descendants = findAllDescendants(item, selectedTaxonomy);
    
    // Create new set of highlighted items (ancestors + descendants, excluding the selected item itself)
    const newHighlighted = new Set<string>();
    ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
    descendants.forEach(descendant => newHighlighted.add(descendant.id));
    
    // Set the new highlighting
    setHighlightedItems(newHighlighted);
    
    // Scroll to highlighted items in each column
    scrollToHighlightedItems(newHighlighted);
    
    // Debug logging to help troubleshoot
    console.log('Selected item:', item.name, item.id);
    console.log('Ancestors:', ancestors.map(a => a.name));
    console.log('Descendants:', descendants.map(d => d.name));
    console.log('Highlighted IDs:', Array.from(newHighlighted));
  }, [selectedTaxonomy, findAllAncestors, findAllDescendants, scrollToHighlightedItems]);

  // Helper function to select an item after an edit, calculating its depth automatically
  const selectItemAfterEdit = useCallback((item: TaxonomyItem, taxonomy: Taxonomy) => {
    // Calculate the depth by counting ancestors
    const ancestors = findAllAncestors(item, taxonomy);
    const depth = ancestors.length;
    
    // Clear multi-selection
    setMultiSelectedItems(new Set());
    setMultiSelectRank(null);
    setLastSelectedId(null);

    // Build the path from root to this item
    const newPath = [...ancestors, item];
    setSelectedPath(newPath);
    
    // Set the selected item
    setSelectedItem(item);
    
    // Find descendants
    const descendants = findAllDescendants(item, taxonomy);
    
    // Create new set of highlighted items (ancestors + descendants)
    const newHighlighted = new Set<string>();
    ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
    descendants.forEach(descendant => newHighlighted.add(descendant.id));
    
    // Set the new highlighting
    setHighlightedItems(newHighlighted);
    
    // Scroll to highlighted items in each column
    setTimeout(() => {
      scrollToHighlightedItems(newHighlighted);
    }, 50);
  }, [findAllAncestors, findAllDescendants, scrollToHighlightedItems]);

  const handleMultiSelect = useCallback((item: TaxonomyItem, rank: string, event: React.MouseEvent, allItemsInColumn: TaxonomyItem[]) => {
    if (!selectedTaxonomy) return;

    const isCmdOrCtrl = event.metaKey || event.ctrlKey;
    const isShift = event.shiftKey;

    // If clicking in a different column, clear multi-selection
    if (multiSelectRank && multiSelectRank !== rank) {
      setMultiSelectedItems(new Set([item.id]));
      setMultiSelectRank(rank);
      setLastSelectedId(item.id);
      
      // Calculate highlighting for the new single selection
      const ancestors = findAllAncestors(item, selectedTaxonomy);
      const descendants = findAllDescendants(item, selectedTaxonomy);
      const newHighlighted = new Set<string>();
      ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
      descendants.forEach(descendant => newHighlighted.add(descendant.id));
      setHighlightedItems(newHighlighted);
      setSelectedItem(null);
      setSelectedPath([]);
      return;
    }

    let finalMultiSelection: Set<string>;

    if (isShift) {
      // Range selection: select all items between lastSelectedId (or primary selected) and current item
      // If lastSelectedId is not set, check if there's a primary selected item in this column
      const rangeStartId = lastSelectedId || (selectedItem && allItemsInColumn.find(i => i.id === selectedItem.id) ? selectedItem.id : null);
      
      if (rangeStartId) {
        const lastIndex = allItemsInColumn.findIndex(i => i.id === rangeStartId);
        const currentIndex = allItemsInColumn.findIndex(i => i.id === item.id);
        
        if (lastIndex !== -1 && currentIndex !== -1) {
          const start = Math.min(lastIndex, currentIndex);
          const end = Math.max(lastIndex, currentIndex);
          const rangeItems = allItemsInColumn.slice(start, end + 1);
          
          finalMultiSelection = new Set(rangeItems.map(i => i.id));
          setMultiSelectedItems(finalMultiSelection);
          setMultiSelectRank(rank);
          // Set lastSelectedId to the range start for subsequent shift-clicks
          setLastSelectedId(rangeStartId);
        } else {
          finalMultiSelection = new Set([item.id]);
          setMultiSelectedItems(finalMultiSelection);
          setMultiSelectRank(rank);
          setLastSelectedId(item.id);
        }
      } else {
        // No previous selection, start fresh
        finalMultiSelection = new Set([item.id]);
        setMultiSelectedItems(finalMultiSelection);
        setMultiSelectRank(rank);
        setLastSelectedId(item.id);
      }
    } else if (isCmdOrCtrl) {
      // Toggle selection: add or remove item from selection
      const newSet = new Set(multiSelectedItems);
      if (newSet.has(item.id)) {
        newSet.delete(item.id);
      } else {
        newSet.add(item.id);
      }
      finalMultiSelection = newSet;
      setMultiSelectedItems(finalMultiSelection);
      setMultiSelectRank(rank);
      setLastSelectedId(item.id);
    } else {
      // Regular click: start new selection
      finalMultiSelection = new Set([item.id]);
      setMultiSelectedItems(finalMultiSelection);
      setMultiSelectRank(rank);
      setLastSelectedId(item.id);
    }

    // Calculate highlighting for all multi-selected items
    const newHighlighted = new Set<string>();
    finalMultiSelection.forEach(itemId => {
      const selectedItem = selectedTaxonomy.items.find(i => i.id === itemId);
      if (selectedItem) {
        const ancestors = findAllAncestors(selectedItem, selectedTaxonomy);
        const descendants = findAllDescendants(selectedItem, selectedTaxonomy);
        ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
        descendants.forEach(descendant => newHighlighted.add(descendant.id));
      }
    });
    
    setHighlightedItems(newHighlighted);
    setSelectedItem(null);
    setSelectedPath([]);
  }, [selectedTaxonomy, multiSelectRank, lastSelectedId, multiSelectedItems, selectedItem, findAllAncestors, findAllDescendants]);

  const handleEditItem = (updatedItem: TaxonomyItem) => {
    if (!selectedTaxonomy) return;

    const originalItem = selectedTaxonomy.items.find(item => item.id === updatedItem.id);
    
    const updatedItems = selectedTaxonomy.items.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    );

    const updatedTaxonomy = { ...selectedTaxonomy, items: updatedItems };
    
    // Add to history
    addToHistory(updatedTaxonomy, `Edited "${originalItem?.name || 'item'}" to "${updatedItem.name}"`);
    
    setSelectedTaxonomy(updatedTaxonomy);
    
    setTaxonomies(prev => prev.map(t => 
      t.id === selectedTaxonomy.id ? updatedTaxonomy : t
    ));

    // Update selected item if it was edited and recalculate highlighting
    if (selectedItem?.id === updatedItem.id) {
      setSelectedItem(updatedItem);
      
      // Recalculate highlighting with updated taxonomy
      const ancestors = findAllAncestors(updatedItem, updatedTaxonomy);
      const descendants = findAllDescendants(updatedItem, updatedTaxonomy);
      
      const newHighlighted = new Set<string>();
      ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
      descendants.forEach(descendant => newHighlighted.add(descendant.id));
      
      setHighlightedItems(newHighlighted);
    } else {
      // If the edited item is not the selected item, use the helper function to select it
      selectItemAfterEdit(updatedItem, updatedTaxonomy);
    }
  };

  const handleDeleteItem = (itemToDelete: TaxonomyItem) => {
    if (!selectedTaxonomy) return;

    // Remove the item and all its descendants
    const removeItemAndDescendants = (items: TaxonomyItem[], targetId: string): TaxonomyItem[] => {
      return items.filter(item => {
        if (item.id === targetId) return false;
        if (item.parentId === targetId) return false;
        // Check if any ancestor was deleted
        let parentId = item.parentId;
        while (parentId) {
          if (parentId === targetId) return false;
          const parent = items.find(p => p.id === parentId);
          parentId = parent?.parentId;
        }
        return true;
      });
    };

    const updatedItems = removeItemAndDescendants(selectedTaxonomy.items, itemToDelete.id);
    const updatedTaxonomy = { ...selectedTaxonomy, items: updatedItems };
    
    // Add to history
    addToHistory(updatedTaxonomy, `Deleted "${itemToDelete.name}"`);
    
    setSelectedTaxonomy(updatedTaxonomy);
    
    setTaxonomies(prev => prev.map(t => 
      t.id === selectedTaxonomy.id ? updatedTaxonomy : t
    ));

    // Clear selection if deleted item was in the path or was selected
    const newPath = selectedPath.filter(item => item.id !== itemToDelete.id);
    setSelectedPath(newPath);
    
    if (selectedItem?.id === itemToDelete.id) {
      setSelectedItem(null);
      setHighlightedItems(new Set());
    } else if (selectedItem) {
      // Recalculate highlighting if we still have a selected item
      const ancestors = findAllAncestors(selectedItem, updatedTaxonomy);
      const descendants = findAllDescendants(selectedItem, updatedTaxonomy);
      
      const newHighlighted = new Set<string>();
      ancestors.forEach(ancestor => newHighlighted.add(ancestor.id));
      descendants.forEach(descendant => newHighlighted.add(descendant.id));
      
      setHighlightedItems(newHighlighted);
    }
  };

  const handleAddItem = (parentId?: string) => {
    if (!selectedTaxonomy) return;

    let rank: string;
    if (!parentId) {
      // Adding to root level
      rank = selectedTaxonomy.ranks[0];
    } else {
      // Find parent item and get next rank
      const parentItem = selectedTaxonomy.items.find(item => item.id === parentId);
      if (!parentItem) return;
      
      const parentRankIndex = selectedTaxonomy.ranks.indexOf(parentItem.rank);
      if (parentRankIndex === -1 || parentRankIndex >= selectedTaxonomy.ranks.length - 1) return;
      
      rank = selectedTaxonomy.ranks[parentRankIndex + 1];
    }

    setAddDialogState({ parentId, rank });
    setAddDialogOpen(true);
  };

  const handleAddNewItem = (newItem: TaxonomyItem) => {
    if (!selectedTaxonomy) return;

    const updatedItems = [...selectedTaxonomy.items, newItem];
    const updatedTaxonomy = { ...selectedTaxonomy, items: updatedItems };
    
    // Add to history
    addToHistory(updatedTaxonomy, `Added "${newItem.name}"`);
    
    setSelectedTaxonomy(updatedTaxonomy);
    
    setTaxonomies(prev => prev.map(t => 
      t.id === selectedTaxonomy.id ? updatedTaxonomy : t
    ));

    // Select the newly added item to highlight it
    selectItemAfterEdit(newItem, updatedTaxonomy);
  };

  const getAllItemsForRank = (rank: string): TaxonomyItem[] => {
    if (!selectedTaxonomy) return [];
    return selectedTaxonomy.items.filter(item => item.rank === rank);
  };

  const getItemsForRank = (rank: string, parentId?: string): TaxonomyItem[] => {
    if (!selectedTaxonomy) return [];
    
    return selectedTaxonomy.items.filter(item => 
      item.rank === rank && item.parentId === parentId
    );
  };

  const getParentItemsForRank = (rank: string): TaxonomyItem[] => {
    if (!selectedTaxonomy) return [];
    
    const rankIndex = selectedTaxonomy.ranks.indexOf(rank);
    if (rankIndex <= 0) return []; // No parent rank for first rank
    
    const parentRank = selectedTaxonomy.ranks[rankIndex - 1];
    const allItemsInRank = getAllItemsForRank(rank);
    const parentIds = [...new Set(allItemsInRank.map(item => item.parentId).filter(Boolean))];
    
    return selectedTaxonomy.items.filter(item => 
      item.rank === parentRank && parentIds.includes(item.id)
    );
  };

  const getVisibleColumns = () => {
    if (!selectedTaxonomy) return [];

    const columns = [];

    for (let i = 0; i < selectedTaxonomy.ranks.length; i++) {
      const rank = selectedTaxonomy.ranks[i];
      const allItemsInRank = getAllItemsForRank(rank);
      
      if (allItemsInRank.length === 0 && i > 0) {
        // Don't show empty columns beyond the first rank unless there's a selection path
        if (!selectedPath[i - 1]) break;
      }

      let itemGroups;
      
      if (i === 0) {
        // First rank - no grouping needed
        itemGroups = [{
          parentItem: undefined,
          items: allItemsInRank
        }];
      } else {
        // Group by parent items
        const parentItems = getParentItemsForRank(rank);
        
        if (parentItems.length === 0) {
          // No parent items exist, but show root items if any
          itemGroups = [{
            parentItem: undefined,
            items: getItemsForRank(rank, undefined)
          }];
        } else {
          itemGroups = parentItems.map(parentItem => ({
            parentItem,
            items: getItemsForRank(rank, parentItem.id)
          })).filter(group => group.items.length > 0);
        }
      }

      columns.push({
        rank,
        itemGroups,
        selectedItem: selectedPath[i],
        totalItems: allItemsInRank.length
      });
    }

    return columns;
  };

  const registerColumnRef = useCallback((rank: string, ref: { scrollToItem: (itemId: string) => void } | null) => {
    if (ref) {
      columnRefs.current[rank] = ref;
    } else {
      delete columnRefs.current[rank];
    }
  }, []);

  const handleMoveItem = useCallback((itemId: string, newParentId: string | undefined) => {
    if (!selectedTaxonomy) return;

    const itemToMove = selectedTaxonomy.items.find(item => item.id === itemId);
    if (!itemToMove) return;

    // Don't allow moving to itself or its own descendants
    const descendants = findAllDescendants(itemToMove, selectedTaxonomy);
    if (newParentId && (newParentId === itemId || descendants.some(d => d.id === newParentId))) {
      console.warn("Cannot move item to itself or its descendants");
      return;
    }

    // Get the new parent to determine the new rank
    let newRank: string;
    let newParentName = "root";
    if (!newParentId) {
      // Moving to root level
      newRank = selectedTaxonomy.ranks[0];
    } else {
      const newParent = selectedTaxonomy.items.find(item => item.id === newParentId);
      if (!newParent) return;
      
      newParentName = newParent.name;
      
      const parentRankIndex = selectedTaxonomy.ranks.indexOf(newParent.rank);
      if (parentRankIndex === -1 || parentRankIndex >= selectedTaxonomy.ranks.length - 1) {
        console.warn("Cannot move item to this parent - no child rank available");
        return;
      }
      
      newRank = selectedTaxonomy.ranks[parentRankIndex + 1];
    }

    // Update the item and all its descendants to new ranks
    const rankDifference = selectedTaxonomy.ranks.indexOf(newRank) - selectedTaxonomy.ranks.indexOf(itemToMove.rank);
    
    const updatedItems = selectedTaxonomy.items.map(item => {
      if (item.id === itemId) {
        // Update the moved item
        return { ...item, parentId: newParentId, rank: newRank };
      } else if (descendants.some(d => d.id === item.id)) {
        // Update descendants to maintain their relative rank depth
        const currentRankIndex = selectedTaxonomy.ranks.indexOf(item.rank);
        const newRankIndex = currentRankIndex + rankDifference;
        
        if (newRankIndex >= 0 && newRankIndex < selectedTaxonomy.ranks.length) {
          return { ...item, rank: selectedTaxonomy.ranks[newRankIndex] };
        }
        return item;
      }
      return item;
    });

    const updatedTaxonomy = { ...selectedTaxonomy, items: updatedItems };
    
    // Add to history
    addToHistory(updatedTaxonomy, `Moved \"${itemToMove.name}\" to \"${newParentName}\"`);
    
    setSelectedTaxonomy(updatedTaxonomy);
    
    setTaxonomies(prev => prev.map(t => 
      t.id === selectedTaxonomy.id ? updatedTaxonomy : t
    ));

    // Select the moved item to highlight it
    const updatedMovedItem = updatedItems.find(item => item.id === itemId);
    if (updatedMovedItem) {
      selectItemAfterEdit(updatedMovedItem, updatedTaxonomy);
    }
  }, [selectedTaxonomy, selectedItem, findAllAncestors, findAllDescendants, addToHistory, selectItemAfterEdit]);

  // New function to handle moving multiple items at once
  const handleMoveMultipleItems = useCallback((itemIds: string[], newParentId: string | undefined) => {
    if (!selectedTaxonomy || itemIds.length === 0) return;

    let updatedTaxonomy = { ...selectedTaxonomy };
    const movedItemNames: string[] = [];
    let newParentName = "root";

    // Get the new parent info once
    if (newParentId) {
      const newParent = selectedTaxonomy.items.find(item => item.id === newParentId);
      if (newParent) {
        newParentName = newParent.name;
      }
    }

    // Move each item
    for (const itemId of itemIds) {
      const itemToMove = updatedTaxonomy.items.find(item => item.id === itemId);
      if (!itemToMove) continue;

      // Don't allow moving to itself or its own descendants
      const descendants = findAllDescendants(itemToMove, updatedTaxonomy);
      if (newParentId && (newParentId === itemId || descendants.some(d => d.id === newParentId))) {
        console.warn(`Cannot move item ${itemToMove.name} to itself or its descendants`);
        continue;
      }

      // Get the new rank
      let newRank: string;
      if (!newParentId) {
        newRank = updatedTaxonomy.ranks[0];
      } else {
        const newParent = updatedTaxonomy.items.find(item => item.id === newParentId);
        if (!newParent) continue;
        
        const parentRankIndex = updatedTaxonomy.ranks.indexOf(newParent.rank);
        if (parentRankIndex === -1 || parentRankIndex >= updatedTaxonomy.ranks.length - 1) {
          console.warn(`Cannot move item ${itemToMove.name} to this parent - no child rank available`);
          continue;
        }
        
        newRank = updatedTaxonomy.ranks[parentRankIndex + 1];
      }

      // Update the item and all its descendants
      const rankDifference = updatedTaxonomy.ranks.indexOf(newRank) - updatedTaxonomy.ranks.indexOf(itemToMove.rank);
      
      updatedTaxonomy = {
        ...updatedTaxonomy,
        items: updatedTaxonomy.items.map(item => {
          if (item.id === itemId) {
            return { ...item, parentId: newParentId, rank: newRank };
          } else if (descendants.some(d => d.id === item.id)) {
            const currentRankIndex = updatedTaxonomy.ranks.indexOf(item.rank);
            const newRankIndex = currentRankIndex + rankDifference;
            
            if (newRankIndex >= 0 && newRankIndex < updatedTaxonomy.ranks.length) {
              return { ...item, rank: updatedTaxonomy.ranks[newRankIndex] };
            }
            return item;
          }
          return item;
        })
      };

      movedItemNames.push(itemToMove.name);
    }

    // Only update if we actually moved items
    if (movedItemNames.length > 0) {
      // Add to history with a description of all moved items
      const description = movedItemNames.length === 1
        ? `Moved \"${movedItemNames[0]}\" to \"${newParentName}\"`
        : `Moved ${movedItemNames.length} items to \"${newParentName}\"`;
      
      addToHistory(updatedTaxonomy, description);
      
      setSelectedTaxonomy(updatedTaxonomy);
      
      setTaxonomies(prev => prev.map(t => 
        t.id === selectedTaxonomy.id ? updatedTaxonomy : t
      ));

      // Select the first moved item to highlight it
      const firstMovedItem = updatedTaxonomy.items.find(item => item.id === itemIds[0]);
      if (firstMovedItem) {
        selectItemAfterEdit(firstMovedItem, updatedTaxonomy);
      }
    }
  }, [selectedTaxonomy, findAllDescendants, addToHistory, selectItemAfterEdit]);

  const handleFilterChange = useCallback((rank: string, filterText: string) => {
    setColumnFilters(prev => ({
      ...prev,
      [rank]: filterText
    }));
  }, []);

  // Undo function
  const handleUndo = useCallback(() => {
    if (historyIndex > 0 && selectedTaxonomy) {
      const previousEntry = history[historyIndex - 1];
      setSelectedTaxonomy(previousEntry.taxonomy);
      setTaxonomies(prev => prev.map(t => 
        t.id === previousEntry.taxonomy.id ? previousEntry.taxonomy : t
      ));
      setHistoryIndex(prev => prev - 1);
      
      // Try to highlight the affected item from the current entry (the one we're undoing)
      const currentEntry = history[historyIndex];
      const itemNameMatch = currentEntry.description.match(/"([^"]+)"/);
      if (itemNameMatch) {
        const itemName = itemNameMatch[1];
        const affectedItem = previousEntry.taxonomy.items.find(item => item.name === itemName);
        if (affectedItem) {
          // Item still exists after undo (e.g., undoing an edit or move)
          selectItemAfterEdit(affectedItem, previousEntry.taxonomy);
        } else {
          // Item doesn't exist (e.g., undoing an add operation)
          // Clear selections
          setSelectedItem(null);
          setSelectedPath([]);
          setHighlightedItems(new Set());
          setMultiSelectedItems(new Set());
          setMultiSelectRank(null);
        }
      } else {
        // Clear selections if we can't parse the description
        setSelectedItem(null);
        setSelectedPath([]);
        setHighlightedItems(new Set());
        setMultiSelectedItems(new Set());
        setMultiSelectRank(null);
      }
    }
  }, [history, historyIndex, selectedTaxonomy, selectItemAfterEdit]);

  // Redo function
  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1 && selectedTaxonomy) {
      const nextEntry = history[historyIndex + 1];
      setSelectedTaxonomy(nextEntry.taxonomy);
      setTaxonomies(prev => prev.map(t => 
        t.id === nextEntry.taxonomy.id ? nextEntry.taxonomy : t
      ));
      setHistoryIndex(prev => prev + 1);
      
      // Try to highlight the affected item from the next entry
      const itemNameMatch = nextEntry.description.match(/"([^"]+)"/);
      if (itemNameMatch) {
        const itemName = itemNameMatch[1];
        const affectedItem = nextEntry.taxonomy.items.find(item => item.name === itemName);
        if (affectedItem) {
          // Item exists after redo
          selectItemAfterEdit(affectedItem, nextEntry.taxonomy);
        } else {
          // Item doesn't exist (e.g., redoing a delete operation)
          // Clear selections
          setSelectedItem(null);
          setSelectedPath([]);
          setHighlightedItems(new Set());
          setMultiSelectedItems(new Set());
          setMultiSelectRank(null);
        }
      } else {
        // Clear selections if we can't parse the description
        setSelectedItem(null);
        setSelectedPath([]);
        setHighlightedItems(new Set());
        setMultiSelectedItems(new Set());
        setMultiSelectRank(null);
      }
    }
  }, [history, historyIndex, selectedTaxonomy, selectItemAfterEdit]);

  // Rollback to specific history point
  const handleRollbackToHistory = useCallback((targetIndex: number) => {
    if (targetIndex >= 0 && targetIndex < history.length && selectedTaxonomy) {
      const targetEntry = history[targetIndex];
      setSelectedTaxonomy(targetEntry.taxonomy);
      setTaxonomies(prev => prev.map(t => 
        t.id === targetEntry.taxonomy.id ? targetEntry.taxonomy : t
      ));
      setHistoryIndex(targetIndex);
      
      // Determine if we're moving forward or backward to find the right item to highlight
      const isMovingForward = targetIndex > historyIndex;
      const entryToCheck = isMovingForward ? targetEntry : history[historyIndex];
      
      // Try to highlight the affected item
      const itemNameMatch = entryToCheck.description.match(/\"([^\"]+)\"/);
      if (itemNameMatch) {
        const itemName = itemNameMatch[1];
        const affectedItem = targetEntry.taxonomy.items.find(item => item.name === itemName);
        if (affectedItem) {
          // Item exists in the target state
          selectItemAfterEdit(affectedItem, targetEntry.taxonomy);
        } else {
          // Item doesn't exist in the target state
          // Clear selections
          setSelectedItem(null);
          setSelectedPath([]);
          setHighlightedItems(new Set());
          setMultiSelectedItems(new Set());
          setMultiSelectRank(null);
        }
      } else {
        // Clear selections if we can't parse the description
        setSelectedItem(null);
        setSelectedPath([]);
        setHighlightedItems(new Set());
        setMultiSelectedItems(new Set());
        setMultiSelectRank(null);
      }
    }
  }, [history, selectedTaxonomy, historyIndex, selectItemAfterEdit]);

  // Handle viewing details panel
  const handleViewDetails = useCallback((item: TaxonomyItem) => {
    setDetailsPanelItem(item);
    setDetailsPanelOpen(true);
  }, []);

  // Handle edit from details panel
  const handleEditFromDetails = useCallback(() => {
    if (detailsPanelItem) {
      // Find the current version of the item in case it was updated
      const currentItem = selectedTaxonomy?.items.find(i => i.id === detailsPanelItem.id);
      if (currentItem) {
        // Close details panel and open the item in edit mode
        setDetailsPanelOpen(false);
        // We need to trigger edit mode on the item
        // For now, we'll select the item and let the user use the edit button
        const depth = findAllAncestors(currentItem, selectedTaxonomy!).length;
        handleSelectItem(currentItem, depth);
      }
    }
  }, [detailsPanelItem, selectedTaxonomy, findAllAncestors, handleSelectItem]);

  // Handle delete from details panel
  const handleDeleteFromDetails = useCallback(() => {
    if (detailsPanelItem) {
      const currentItem = selectedTaxonomy?.items.find(i => i.id === detailsPanelItem.id);
      if (currentItem) {
        handleDeleteItem(currentItem);
        setDetailsPanelOpen(false);
        setDetailsPanelItem(null);
      }
    }
  }, [detailsPanelItem, selectedTaxonomy, handleDeleteItem]);

  return (
    <TooltipProvider>
    <DndProvider backend={HTML5Backend}>
      <div className="h-screen flex flex-col bg-background">
        {/* Top Bar */}
        <TopBar 
          taxonomyName={selectedTaxonomy?.name}
          onTogglePanel={() => setIsPanelOpen(true)}
          history={history}
          historyIndex={historyIndex}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onRollbackToHistory={handleRollbackToHistory}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sliding Panel for Taxonomy Navigation */}
          <Sheet open={isPanelOpen} onOpenChange={setIsPanelOpen}>
            <SheetContent side="left" className="w-96 p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Select Taxonomy</SheetTitle>
                <SheetDescription>Choose a taxonomy to view and edit</SheetDescription>
              </SheetHeader>
              <TaxonomyNavigation
                taxonomies={taxonomies}
                selectedTaxonomy={selectedTaxonomy}
                onSelectTaxonomy={handleSelectTaxonomy}
                onExportTaxonomy={handleExportTaxonomy}
                onImportTaxonomy={() => setImportDialogOpen(true)}
                onDownloadTemplate={handleDownloadTemplate}
              />
            </SheetContent>
          </Sheet>

          {/* Taxonomy Viewer Area */}
          {selectedTaxonomy ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <TaxonomyToolbar
                taxonomy={selectedTaxonomy}
                onSelectItem={handleSelectItem}
                multiSelectedItems={multiSelectedItems}
                multiSelectRank={multiSelectRank}
                selectedItem={selectedItem}
              />
              <div className="flex-1 flex overflow-x-auto bg-muted/30">
                <div className="flex shadow-lg">
                  {getVisibleColumns().map((column, index) => (
                    <TaxonomyColumn
                      key={`${column.rank}`}
                      ref={(ref) => registerColumnRef(column.rank, ref)}
                      taxonomy={selectedTaxonomy}
                      rank={column.rank}
                      itemGroups={column.itemGroups}
                      selectedItem={column.selectedItem}
                      totalItems={column.totalItems}
                      highlightedItems={highlightedItems}
                      primarySelectedItem={selectedItem}
                      filterText={columnFilters[column.rank] || ''}
                      onFilterChange={handleFilterChange}
                      onSelectItem={(item) => handleSelectItem(item, index)}
                      onEditItem={handleEditItem}
                      onDeleteItem={handleDeleteItem}
                      onAddItem={handleAddItem}
                      onMoveItem={handleMoveItem}
                      onMoveMultipleItems={handleMoveMultipleItems}
                      onMultiSelect={handleMultiSelect}
                      onViewDetails={handleViewDetails}
                      multiSelectedItems={multiSelectedItems}
                      isLastColumn={index === getVisibleColumns().length - 1}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <h2 className="text-xl mb-2">Select a Taxonomy</h2>
                <p>Click the button above to choose a taxonomy</p>
              </div>
            </div>
          )}
        </div>

        {selectedTaxonomy && (
          <AddItemDialog
            open={addDialogOpen}
            onOpenChange={setAddDialogOpen}
            taxonomy={selectedTaxonomy}
            parentId={addDialogState.parentId}
            rank={addDialogState.rank}
            onAddItem={handleAddNewItem}
          />
        )}

        <ImportTaxonomyDialog
          open={importDialogOpen}
          onOpenChange={setImportDialogOpen}
          onImportTaxonomy={handleImportTaxonomy}
        />

        {detailsPanelItem && selectedTaxonomy && (
          <DetailsPanel
            isOpen={detailsPanelOpen}
            onClose={() => setDetailsPanelOpen(false)}
            item={detailsPanelItem}
            taxonomy={selectedTaxonomy}
            onEdit={handleEditFromDetails}
            onDelete={handleDeleteFromDetails}
            canDelete={!selectedTaxonomy.ranks || detailsPanelItem.rank !== selectedTaxonomy.ranks[selectedTaxonomy.ranks.length - 1]}
          />
        )}
      </div>
    </DndProvider>
    </TooltipProvider>
  );
}