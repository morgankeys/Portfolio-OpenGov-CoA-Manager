import { useState, useEffect } from "react";
import { TaxonomyItem, Taxonomy, getLineagePath } from "../types/taxonomy";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";

interface AddItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taxonomy: Taxonomy;
  parentId?: string;
  rank: string;
  onAddItem: (item: TaxonomyItem) => void;
}

export function AddItemDialog({
  open,
  onOpenChange,
  taxonomy,
  parentId,
  rank,
  onAddItem
}: AddItemDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [isLeafNode, setIsLeafNode] = useState(false);

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (open) {
      setName("");
      setDescription("");
      setCode("");
      // Check if this will be the last rank (deepest level)
      const isLastRank = taxonomy.ranks.indexOf(rank) === taxonomy.ranks.length - 1;
      setIsLeafNode(isLastRank);
    }
  }, [open, rank, taxonomy.ranks]);

  const handleSubmit = () => {
    if (!name.trim()) return;

    const newItem: TaxonomyItem = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      rank,
      parentId,
      description: description.trim() || undefined,
      code: (isLeafNode && code.trim()) ? code.trim() : undefined
    };

    onAddItem(newItem);
    setName("");
    setDescription("");
    setCode("");
    setIsLeafNode(false);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setName("");
    setDescription("");
    setCode("");
    setIsLeafNode(false);
    onOpenChange(false);
  };

  // Get parent lineage for display
  const getParentLineage = () => {
    if (!parentId) return [];
    return getLineagePath(parentId, taxonomy);
  };

  const parentLineage = getParentLineage();
  const isLastRank = taxonomy.ranks.indexOf(rank) === taxonomy.ranks.length - 1;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New {rank}</DialogTitle>
          <DialogDescription>
            Create a new item in the {rank} taxonomic rank.
          </DialogDescription>
        </DialogHeader>

        {/* Lineage display - separate from DialogDescription */}
        {parentLineage.length > 0 && (
          <div className="bg-muted p-3 rounded-md -mt-2">
            <span className="text-xs text-muted-foreground">Current lineage:</span>
            <div className="flex gap-1 mt-1 flex-wrap">
              {parentLineage.map((item, index) => (
                <div key={item.id} className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">
                    {item.name}
                  </Badge>
                  {index < parentLineage.length - 1 && (
                    <span className="text-xs text-muted-foreground">→</span>
                  )}
                </div>
              ))}
              <span className="text-xs text-muted-foreground">→</span>
              <Badge variant="secondary" className="text-xs">
                New {rank}
              </Badge>
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={`Enter ${rank.toLowerCase()} name`}
            />
          </div>
          
          <div>
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter a description for this item"
              rows={2}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isLeafNode"
                checked={isLeafNode}
                onCheckedChange={(checked) => setIsLeafNode(checked as boolean)}
                disabled={isLastRank} // Can't uncheck if it's the last rank
              />
              <Label htmlFor="isLeafNode" className="text-sm">
                This is a leaf node (end of lineage)
              </Label>
            </div>
            
            {isLastRank && (
              <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
                <strong>Note:</strong> This is the deepest rank ({rank}). Items added here are automatically leaf nodes.
              </div>
            )}
          </div>

          {isLeafNode && (
            <div>
              <Label htmlFor="code">Lineage Code (optional)</Label>
              <Input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter unique code (e.g., HUM001, LIO001)"
              />
              <div className="text-xs text-muted-foreground mt-1">
                This code should uniquely identify the complete taxonomic lineage ending with this item.
              </div>
            </div>
          )}
        </div>
        
        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!name.trim()}>
            Add {rank}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}