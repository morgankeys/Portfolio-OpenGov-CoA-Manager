import { forwardRef, useImperativeHandle, useRef } from "react";
import { TaxonomyItem as TaxonomyItemType, Taxonomy } from "../types/taxonomy";
import { TaxonomyItem } from "./TaxonomyItem";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Plus, X } from "lucide-react";
import { Badge } from "./ui/badge";
import { useDrop } from 'react-dnd';

interface ItemGroup {
  parentItem?: TaxonomyItemType;
  items: TaxonomyItemType[];
}

interface TaxonomyColumnProps {
  taxonomy: Taxonomy;
  rank: string;
  itemGroups: ItemGroup[];
  selectedItem?: TaxonomyItemType;
  totalItems: number;
  highlightedItems: Set<string>;
  primarySelectedItem: TaxonomyItemType | null;
  filterText: string;
  onFilterChange: (rank: string, filterText: string) => void;
  onSelectItem: (item: TaxonomyItemType) => void;
  onEditItem: (item: TaxonomyItemType) => void;
  onDeleteItem: (item: TaxonomyItemType) => void;
  onAddItem: (parentId?: string) => void;
  onMoveItem: (itemId: string, newParentId: string | undefined) => void;
  onMoveMultipleItems: (itemIds: string[], newParentId: string | undefined) => void;
  onMultiSelect: (item: TaxonomyItemType, rank: string, event: React.MouseEvent, allItemsInColumn: TaxonomyItemType[]) => void;
  onViewDetails?: (item: TaxonomyItemType) => void;
  multiSelectedItems: Set<string>;
  isLastColumn?: boolean;
}

export interface TaxonomyColumnRef {
  scrollToItem: (itemId: string) => void;
}

interface DropZoneProps {
  parentId: string | undefined;
  onDrop: (itemId: string, newParentId: string | undefined) => void;
  onDropMultiple: (itemIds: string[], newParentId: string | undefined) => void;
  children: React.ReactNode;
  rank: string; // Add rank to check if drop is valid
}

function DropZone({ parentId, onDrop, onDropMultiple, children, rank }: DropZoneProps) {
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: 'TAXONOMY_ITEM',
    drop: (item: { 
      id: string; 
      parentId?: string; 
      rank: string;
      multiSelectedIds?: string[];
      isMultiDrag?: boolean;
    }) => {
      // Only drop if moving within the same rank
      if (item.rank === rank) {
        if (item.isMultiDrag && item.multiSelectedIds) {
          // Move all multi-selected items in a single batch
          onDropMultiple(item.multiSelectedIds, parentId);
        } else if (item.parentId !== parentId) {
          // Single item move
          onDrop(item.id, parentId);
        }
      }
    },
    canDrop: (item: { 
      id: string; 
      parentId?: string; 
      rank: string;
      multiSelectedIds?: string[];
      isMultiDrag?: boolean;
    }) => {
      // Can only drop within the same rank (column)
      if (item.rank !== rank) return false;
      
      // For multi-drag, at least one item must be moving to a different parent
      if (item.isMultiDrag && item.multiSelectedIds) {
        return true; // Allow the drop, handleMoveMultipleItems will validate
      }
      
      // For single item, only if moving to a different parent
      return item.parentId !== parentId;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop()
    })
  });

  const isActive = isOver && canDrop;

  return (
    <div 
      ref={drop}
      className={`transition-colors ${
        isActive ? 'bg-primary/10 ring-2 ring-primary ring-inset rounded-lg' : ''
      }`}
    >
      {children}
    </div>
  );
}

export const TaxonomyColumn = forwardRef<TaxonomyColumnRef, TaxonomyColumnProps>(({
  taxonomy,
  rank,
  itemGroups,
  selectedItem,
  totalItems,
  highlightedItems,
  primarySelectedItem,
  filterText,
  onFilterChange,
  onSelectItem,
  onEditItem,
  onDeleteItem,
  onAddItem,
  onMoveItem,
  onMoveMultipleItems,
  onMultiSelect,
  onViewDetails,
  multiSelectedItems,
  isLastColumn
}, ref) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const getChildrenCount = (itemId: string) => {
    return taxonomy.items.filter(item => item.parentId === itemId).length;
  };

  const isFirstRank = taxonomy.ranks[0] === rank;

  // Filter items based on filterText
  const filteredItemGroups = itemGroups.map(group => ({
    ...group,
    items: group.items.filter(item => 
      !filterText || item.name.toLowerCase().includes(filterText.toLowerCase())
    )
  })).filter(group => group.items.length > 0); // Remove empty groups

  // Count filtered items
  const filteredItemCount = filteredItemGroups.reduce((count, group) => count + group.items.length, 0);
  const isFiltering = filterText.trim().length > 0;

  // Get all items in this column in display order for shift-selection
  const allItemsInColumn = filteredItemGroups.flatMap(group => group.items);

  useImperativeHandle(ref, () => ({
    scrollToItem: (itemId: string) => {
      if (!scrollContainerRef.current) return;
      
      // Find the element with the matching item ID
      const itemElement = scrollContainerRef.current.querySelector(`[data-item-id=\"${itemId}\"]`) as HTMLElement;
      
      if (itemElement) {
        const container = scrollContainerRef.current;
        const containerRect = container.getBoundingClientRect();
        const itemRect = itemElement.getBoundingClientRect();
        
        // Get the sticky header element to account for its height
        const stickyHeader = container.querySelector('.sticky') as HTMLElement;
        const headerHeight = stickyHeader ? stickyHeader.offsetHeight : 80; // default to ~80px if not found
        
        // Calculate positions relative to the scrollable container
        const currentScroll = container.scrollTop;
        const itemTopRelativeToContainer = itemRect.top - containerRect.top + currentScroll;
        
        // Calculate the visible area (accounting for sticky header)
        const visibleTop = currentScroll + headerHeight;
        const visibleBottom = currentScroll + containerRect.height;
        const itemBottom = itemTopRelativeToContainer + itemRect.height;
        
        // Check if item is already fully visible
        const isItemVisible = itemTopRelativeToContainer >= visibleTop && itemBottom <= visibleBottom;
        
        if (!isItemVisible) {
          // Position the item below the sticky header with some padding
          const targetScroll = itemTopRelativeToContainer - headerHeight - 16; // 16px padding
          
          // Smooth scroll to the target position
          container.scrollTo({
            top: Math.max(0, targetScroll),
            behavior: 'smooth'
          });
        }
      }
    }
  }), []);

  return (
    <div className={`flex-shrink-0 border-r border-border bg-background overflow-y-auto ${isLastColumn ? 'w-[350px]' : 'w-[220px]'}`} ref={scrollContainerRef}>
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border/50 p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-medium">{rank}</h3>
            <Badge 
              variant={isFiltering ? "default" : "outline"} 
              className="text-xs"
            >
              {isFiltering ? filteredItemCount : totalItems}
            </Badge>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onAddItem(undefined)}
            className="h-7 w-7 p-0"
          >
            <Plus className="w-3 h-3" />
            <span className="sr-only">Add</span>
          </Button>
        </div>
        
        <div className="mt-2">
          <div className="relative">
            <Input
              type="text"
              placeholder="Filter items..."
              value={filterText}
              onChange={(e) => onFilterChange(rank, e.target.value)}
              className="w-full pr-8"
            />
            {filterText && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onFilterChange(rank, '')}
                className="absolute right-0 top-0 h-full px-2 hover:bg-transparent"
              >
                <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                <span className="sr-only">Clear filter</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="pb-4">
        {totalItems === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p className="text-sm">No items in this rank</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddItem(undefined)}
              className="mt-2"
            >
              <Plus className="w-3 h-3 mr-1" />
              Add First Item
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItemGroups.map((group, groupIndex) => (
              <DropZone 
                key={group.parentItem?.id || 'root'} 
                parentId={group.parentItem?.id}
                onDrop={onMoveItem}
                onDropMultiple={onMoveMultipleItems}
                rank={rank}
              >
                <div>
                  {/* Show parent subheading for non-first ranks and when there's a parent */}
                  {!isFirstRank && group.parentItem && (
                    <div className={`mb-2 ${groupIndex > 0 ? 'pt-2' : ''}`}>
                      <div className="flex items-center gap-2 px-[9px]">
                        <div className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                          highlightedItems.has(group.parentItem.id) 
                            ? 'text-taxonomy-highlighted-text' 
                            : 'text-muted-foreground'
                        }`}>
                          {group.parentItem.name}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onAddItem(group.parentItem?.id)}
                          className="h-5 w-5 p-0 text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {/* Items in this group */}
                  <div className="flex flex-col">
                    {group.items.map((item) => (
                      <div key={item.id} data-item-id={item.id}>
                        <TaxonomyItem
                          item={item}
                          isPrimarySelected={primarySelectedItem?.id === item.id}
                          isHighlighted={highlightedItems.has(item.id)}
                          isMultiSelected={multiSelectedItems.has(item.id)}
                          hasChildren={getChildrenCount(item.id) > 0}
                          childrenCount={getChildrenCount(item.id)}
                          taxonomy={taxonomy}
                          onSelect={onSelectItem}
                          onEdit={onEditItem}
                          onDelete={onDeleteItem}
                          onAdd={onAddItem}
                          onMultiSelect={onMultiSelect}
                          onMoveItem={onMoveItem}
                          onMoveMultipleItems={onMoveMultipleItems}
                          rank={rank}
                          allItemsInColumn={allItemsInColumn}
                          multiSelectedItems={multiSelectedItems}
                          onViewDetails={onViewDetails}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </DropZone>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

TaxonomyColumn.displayName = "TaxonomyColumn";