import { useState, useRef, useEffect } from "react";
import { TaxonomyItem, Taxonomy } from "../types/taxonomy";
import { Input } from "./ui/input";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface TaxonomyToolbarProps {
  taxonomy: Taxonomy;
  onSelectItem: (item: TaxonomyItem, depth: number) => void;
  multiSelectedItems: Set<string>;
  multiSelectRank: string | null;
  selectedItem: TaxonomyItem | null;
}

// Define the structure for a selection history entry
interface SelectionHistoryEntry {
  item: TaxonomyItem;
  depth: number;
}

export function TaxonomyToolbar({ taxonomy, onSelectItem, multiSelectedItems, multiSelectRank, selectedItem }: TaxonomyToolbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Navigation history - single array with current position
  const [history, setHistory] = useState<SelectionHistoryEntry[]>([]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(-1);
  const isNavigatingRef = useRef(false);

  // Filter items based on search query
  const searchResults = searchQuery.trim()
    ? taxonomy.items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.code && item.code.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  // Get the depth (rank index) for an item
  const getItemDepth = (item: TaxonomyItem): number => {
    return taxonomy.ranks.indexOf(item.rank);
  };

  // Handle clicking on a result
  const handleResultClick = (item: TaxonomyItem) => {
    const depth = getItemDepth(item);
    onSelectItem(item, depth);
    setShowResults(false);
  };

  // Handle clicking outside to close results
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Show results when search query changes and has results
  useEffect(() => {
    if (searchQuery.trim() && searchResults.length > 0) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [searchQuery, searchResults.length]);

  // Track selection changes and update history
  useEffect(() => {
    // Skip if we're currently navigating (to avoid adding to history during back/forward)
    if (isNavigatingRef.current) {
      isNavigatingRef.current = false;
      return;
    }

    // Only track single item selections (not multi-select)
    if (selectedItem) {
      const depth = getItemDepth(selectedItem);
      
      // Check if this is different from the current history position
      const currentEntry = history[currentHistoryIndex];
      if (!currentEntry || currentEntry.item.id !== selectedItem.id) {
        // Remove everything after current position (like browser history)
        const newHistory = history.slice(0, currentHistoryIndex + 1);
        
        // Add new entry
        newHistory.push({ item: selectedItem, depth });
        
        // Update history and position
        setHistory(newHistory);
        setCurrentHistoryIndex(newHistory.length - 1);
      }
    }
  }, [selectedItem]);

  // Handle back navigation
  const handleBack = () => {
    if (currentHistoryIndex <= 0) return;

    isNavigatingRef.current = true;
    
    const newIndex = currentHistoryIndex - 1;
    const entry = history[newIndex];
    
    setCurrentHistoryIndex(newIndex);
    onSelectItem(entry.item, entry.depth);
  };

  // Handle forward navigation
  const handleForward = () => {
    if (currentHistoryIndex >= history.length - 1) return;

    isNavigatingRef.current = true;
    
    const newIndex = currentHistoryIndex + 1;
    const entry = history[newIndex];
    
    setCurrentHistoryIndex(newIndex);
    onSelectItem(entry.item, entry.depth);
  };

  return (
    <div className="border-b border-border bg-card/50 p-4">
      <div className="flex items-center justify-between gap-4">
        {/* Left side: Back/Forward Navigation Buttons + Search grouped together */}
        <div className="flex items-center gap-2 flex-1 max-w-2xl">
          <div className="flex items-center gap-1 shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={handleBack}
              disabled={currentHistoryIndex <= 0}
              className="h-9 w-9 p-0"
              title="Go back to previous selection"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="sr-only">Back</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleForward}
              disabled={currentHistoryIndex >= history.length - 1}
              className="h-9 w-9 p-0"
              title="Go forward to next selection"
            >
              <ChevronRight className="w-4 h-4" />
              <span className="sr-only">Forward</span>
            </Button>
          </div>

          <div className="flex-1" ref={containerRef}>
            <div className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search all items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchQuery.trim() && searchResults.length > 0) {
                      setShowResults(true);
                    }
                  }}
                  className="pl-9 pr-8"
                />
                {searchQuery && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setSearchQuery("");
                      setShowResults(false);
                    }}
                    className="absolute right-0 top-0 h-full px-2 hover:bg-transparent"
                  >
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    <span className="sr-only">Clear search</span>
                  </Button>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full mt-1 w-full bg-popover border border-border rounded-md shadow-lg z-50 max-h-80 overflow-y-auto">
                  <div className="p-2">
                    <div className="text-xs text-muted-foreground px-2 py-1.5 mb-1">
                      {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
                    </div>
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleResultClick(item)}
                        className="w-full text-left px-2 py-2 rounded hover:bg-accent transition-colors flex items-center justify-between gap-2 group"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{item.name}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                            <span>{item.rank}</span>
                            {item.code && (
                              <>
                                <span>•</span>
                                <code className="text-xs bg-muted px-1 rounded">{item.code}</code>
                              </>
                            )}
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs shrink-0">
                          {item.rank}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* No Results Message */}
              {showResults && searchQuery.trim() && searchResults.length === 0 && (
                <div className="absolute top-full mt-1 w-full bg-popover border border-border rounded-md shadow-lg z-50">
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No items found matching "{searchQuery}"
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Selection Status Indicator */}
        <div className="text-sm text-muted-foreground shrink-0">
          {multiSelectedItems.size > 0 
            ? `${multiSelectedItems.size} ${multiSelectedItems.size === 1 ? 'item' : 'items'} selected${multiSelectRank ? ` (${multiSelectRank})` : ''}`
            : selectedItem
              ? `1 item selected (${selectedItem.rank})`
              : "Nothing selected"
          }
        </div>
      </div>
    </div>
  );
}