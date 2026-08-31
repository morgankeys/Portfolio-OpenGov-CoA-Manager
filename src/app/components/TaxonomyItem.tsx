import { useState, useRef, useEffect } from "react";
import {
  TaxonomyItem as TaxonomyItemType,
  isLeafNode,
} from "../types/taxonomy";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import {
  ChevronRight,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Copy,
  Check,
  MoreHorizontal,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";
import { useDrag, useDrop } from "react-dnd";

interface TaxonomyItemProps {
  item: TaxonomyItemType;
  isPrimarySelected: boolean;
  isHighlighted: boolean;
  isMultiSelected: boolean;
  hasChildren: boolean;
  childrenCount: number;
  taxonomy: any; // We need the full taxonomy to check if item is a leaf
  onSelect: (item: TaxonomyItemType) => void;
  onEdit: (item: TaxonomyItemType) => void;
  onDelete: (item: TaxonomyItemType) => void;
  onAdd: (parentId: string) => void;
  onMultiSelect: (
    item: TaxonomyItemType,
    rank: string,
    event: React.MouseEvent,
    allItemsInColumn: TaxonomyItemType[]
  ) => void;
  onMoveItem?: (itemId: string, newParentId: string | undefined) => void;
  onMoveMultipleItems?: (itemIds: string[], newParentId: string | undefined) => void;
  onViewDetails?: (item: TaxonomyItemType) => void;
  rank: string;
  allItemsInColumn: TaxonomyItemType[];
  multiSelectedItems?: Set<string>;
}

export function TaxonomyItem({
  item,
  isPrimarySelected,
  isHighlighted,
  isMultiSelected,
  hasChildren,
  childrenCount,
  taxonomy,
  onSelect,
  onEdit,
  onDelete,
  onAdd,
  onMultiSelect,
  onMoveItem,
  onMoveMultipleItems,
  onViewDetails,
  rank,
  allItemsInColumn,
  multiSelectedItems,
}: TaxonomyItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState(item);
  const [showDeleteDialog, setShowDeleteDialog] =
    useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [isTitleTruncated, setIsTitleTruncated] = useState(false);
  const [isDescriptionTruncated, setIsDescriptionTruncated] =
    useState(false);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  const isLeaf = isLeafNode(item, taxonomy);
  
  // Check if this item is in the last (rightmost) column
  const isLastRank = taxonomy.ranks && item.rank === taxonomy.ranks[taxonomy.ranks.length - 1];

  // Check if elements are truncated
  useEffect(() => {
    if (titleRef.current) {
      setIsTitleTruncated(
        titleRef.current.scrollWidth > titleRef.current.clientWidth
      );
    }
    if (descriptionRef.current) {
      setIsDescriptionTruncated(
        descriptionRef.current.scrollWidth >
          descriptionRef.current.clientWidth
      );
    }
  }, [item.name, item.description]);

  const handleSave = () => {
    onEdit(editedItem);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedItem(item);
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDelete(item);
    setShowDeleteDialog(false);
  };

  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (item.code) {
      // Fallback approach using a temporary textarea
      const textarea = document.createElement("textarea");
      textarea.value = item.code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand("copy");
        // Show copied feedback
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 1500);
      } catch (err) {
        console.error("Failed to copy code:", err);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  // Determine the visual state classes
  const getCardClasses = () => {
    let classes =
      "cursor-pointer transition-all duration-200 group rounded-none";

    if (isDropTarget) {
      // Drop target visual feedback
      classes += " border-0 bg-blue-100 ring-2 ring-blue-500 ring-inset dark:bg-blue-900/30 dark:ring-blue-600";
    } else if (isMultiSelected) {
      // Multi-selected: same style as primary selected
      classes += " border-0 bg-taxonomy-selected";
    } else if (isPrimarySelected) {
      // Primary selected: solid background color
      classes += " border-0 bg-taxonomy-selected";
    } else if (isHighlighted) {
      // Just highlighted: lighter background for connected nodes - no hover change
      classes += " border-0 bg-taxonomy-highlighted";
    } else {
      // Default state
      classes += " border-0 hover:bg-accent";
    }

    return classes;
  };

  const handleClick = (e: React.MouseEvent) => {
    // Check if any modifier key is pressed
    if (e.metaKey || e.ctrlKey || e.shiftKey) {
      // Multi-select mode
      onMultiSelect(item, rank, e, allItemsInColumn);
    } else {
      // If the item is already multi-selected, don't clear the selection
      // This allows drag and drop to work with multi-selection
      if (!isMultiSelected) {
        // Regular selection
        onSelect(item);
      }
    }
  };

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: "TAXONOMY_ITEM",
      item: () => {
        // If this item is part of a multi-selection, include all multi-selected items
        if (isMultiSelected && multiSelectedItems) {
          return {
            id: item.id,
            parentId: item.parentId,
            rank: rank,
            multiSelectedIds: Array.from(multiSelectedItems),
            isMultiDrag: true,
          };
        }
        // Otherwise, just drag this single item
        return {
          id: item.id,
          parentId: item.parentId,
          rank: rank,
          multiSelectedIds: [item.id],
          isMultiDrag: false,
        };
      },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [item.id, item.parentId, rank, isMultiSelected, multiSelectedItems]
  );

  const [{ canDrop, isOver }, drop] = useDrop({
    accept: "TAXONOMY_ITEM",
    drop: (draggedItem: { 
      id: string; 
      parentId: string | undefined; 
      rank: string;
      multiSelectedIds?: string[];
      isMultiDrag?: boolean;
    }) => {
      // If multiple items are being dragged, use batch move
      if (draggedItem.isMultiDrag && draggedItem.multiSelectedIds && onMoveMultipleItems) {
        // Filter out the drop target itself from the list
        const itemsToMove = draggedItem.multiSelectedIds.filter(id => id !== item.id);
        if (itemsToMove.length > 0) {
          onMoveMultipleItems(itemsToMove, item.id);
        }
      } else if (onMoveItem && draggedItem.id !== item.id) {
        // Single item move - make the dragged item a child of the current item (reparenting)
        onMoveItem(draggedItem.id, item.id);
      }
    },
    canDrop: (draggedItem: { 
      id: string; 
      parentId: string | undefined; 
      rank: string;
      multiSelectedIds?: string[];
      isMultiDrag?: boolean;
    }) => {
      // Cannot drop on itself
      if (draggedItem.id === item.id) return false;
      
      // If multi-drag, check if any of the dragged items is the drop target
      if (draggedItem.isMultiDrag && draggedItem.multiSelectedIds) {
        if (draggedItem.multiSelectedIds.includes(item.id)) return false;
      }
      
      // Get rank indices to check hierarchy
      const ranks = taxonomy.ranks || [];
      const draggedRankIndex = ranks.indexOf(draggedItem.rank);
      const targetRankIndex = ranks.indexOf(item.rank);
      
      // Can only drop on items that are exactly one rank higher (parent rank)
      // draggedRankIndex should be targetRankIndex + 1 (e.g., Species=6 can drop on Genus=5)
      if (draggedRankIndex !== targetRankIndex + 1) return false;
      
      // TODO: Add check to prevent dropping on own descendants
      return true;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  // Combine drag and drop refs
  const combinedRef = (node: HTMLDivElement | null) => {
    drag(node);
    drop(node);
  };

  const isDropTarget = canDrop && isOver;

  if (isEditing) {
    return (
      <Card className="border-0">
        <CardHeader className="pb-2">
          <div className="space-y-2">
            <Input
              value={editedItem.name}
              onChange={(e) =>
                setEditedItem({
                  ...editedItem,
                  name: e.target.value,
                })
              }
              placeholder="Item name"
            />
            <Textarea
              value={editedItem.description || ""}
              onChange={(e) =>
                setEditedItem({
                  ...editedItem,
                  description: e.target.value,
                })
              }
              placeholder="Description (optional)"
              rows={2}
            />
            {/* Show code input for leaf nodes */}
            {isLeaf && (
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">
                  Leaf Node Code
                </label>
                <Input
                  value={editedItem.code || ""}
                  onChange={(e) =>
                    setEditedItem({
                      ...editedItem,
                      code: e.target.value,
                    })
                  }
                  placeholder="Unique lineage code (e.g., HUM001)"
                />
                <p className="text-xs text-muted-foreground">
                  This code uniquely identifies the complete
                  taxonomic lineage.
                </p>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSave}>
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCancel}
            >
              <X className="w-4 h-4 mr-1" />
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div
        ref={combinedRef}
        style={{
          opacity: isDragging ? 0.5 : 1,
          cursor: "move",
        }}
      >
        <Card
          className={getCardClasses()}
          onClick={handleClick}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <CardHeader className="p-[9px] relative">
            <div className="flex items-start justify-between relative w-full overflow-hidden min-w-0">
              <div className="basis-0 grow min-h-px min-w-px shrink-0 w-full overflow-hidden min-w-0">
                <div className="flex flex-col gap-[3.5px] items-start w-full overflow-hidden min-w-0">
                  <div className="flex flex-wrap gap-[7px] items-center w-full">
                    {isTitleTruncated ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <CardTitle
                            className={`text-sm transition-colors truncate ${
                              isPrimarySelected || isMultiSelected
                                ? "text-white dark:text-white"
                                : isHighlighted
                                ? "text-taxonomy-highlighted-text"
                                : ""
                            }`}
                            ref={titleRef}
                          >
                            {item.name}
                          </CardTitle>
                        </TooltipTrigger>
                        <TooltipContent side="top" sideOffset={5}>
                          {item.name}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <CardTitle
                        className={`text-sm transition-colors truncate ${
                          isPrimarySelected || isMultiSelected
                            ? "text-white dark:text-white"
                            : isHighlighted
                            ? "text-taxonomy-highlighted-text"
                            : ""
                        }`}
                        ref={titleRef}
                      >
                        {item.name}
                      </CardTitle>
                    )}

                    {/* Children count badge */}
                    {childrenCount > 0 && (
                      <Badge
                        variant={
                          isPrimarySelected || isMultiSelected
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs h-[19.5px] rounded-[6.75px]"
                      >
                        {childrenCount}
                      </Badge>
                    )}

                    {/* Leaf node code badge */}
                    {isLeaf && item.code && (
                      <Badge
                        variant="outline"
                        className={`text-xs cursor-pointer transition-colors hover:bg-accent h-[19.5px] rounded-[6.75px] ${
                          isPrimarySelected || isMultiSelected
                            ? "border-white text-white dark:border-white dark:text-white"
                            : isHighlighted
                            ? "border-taxonomy-highlighted-text text-taxonomy-highlighted-text"
                            : "border-muted-foreground text-muted-foreground"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyCode(e);
                        }}
                        title="Click to copy code"
                      >
                        <span className="mr-1">#</span>
                        {item.code}
                        {showCopied ? (
                          <Check className="w-3 h-3 ml-1" />
                        ) : (
                          <Copy className="w-3 h-3 ml-1 opacity-60" />
                        )}
                      </Badge>
                    )}
                  </div>
                  {item.description && (
                    isDescriptionTruncated ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <CardDescription
                            className={`text-xs truncate transition-colors w-full overflow-hidden block ${
                              isPrimarySelected || isMultiSelected
                                ? "text-white/80 dark:text-white/80"
                                : isHighlighted
                                ? "text-taxonomy-highlighted-text/70"
                                : ""
                            }`}
                            ref={descriptionRef}
                          >
                            {item.description}
                          </CardDescription>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" sideOffset={5}>
                          <div className="max-w-xs">
                            {item.description}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <CardDescription
                        className={`text-xs truncate transition-colors w-full overflow-hidden block ${
                          isPrimarySelected || isMultiSelected
                            ? "text-white/80 dark:text-white/80"
                            : isHighlighted
                            ? "text-taxonomy-highlighted-text/70"
                            : ""
                        }`}
                        ref={descriptionRef}
                      >
                        {item.description}
                      </CardDescription>
                    )
                  )}
                </div>
              </div>
              <div
                className="absolute opacity-0 group-hover:opacity-100 transition-opacity right-2 top-1/2 -translate-y-1/2 flex items-center"
                style={{ opacity: isHovering ? 1 : 0 }}
              >
                {onViewDetails && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewDetails(item);
                    }}
                    className={`size-[22px] p-0 rounded-md ${isPrimarySelected || isMultiSelected ? '!bg-transparent border-white/40 text-white hover:!bg-white/10 hover:!text-white' : 'border-border text-muted-foreground hover:text-foreground'}`}
                    title="View details"
                  >
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
              {/* {hasChildren && (
                <ChevronRight
                  className={`absolute w-3.5 h-3.5 right-0 top-1/2 -translate-y-1/2 transition-colors ${
                    isPrimarySelected || isHighlighted
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                />
              )} */}
            </div>
          </CardHeader>
        </Card>
      </div>

      <Dialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Item</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{item.name}"?
              This will delete all items that descend from it.
              {isLeaf && item.code && (
                <span className="block mt-2 text-xs text-muted-foreground">
                  This will also remove the lineage code:{" "}
                  {item.code}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}