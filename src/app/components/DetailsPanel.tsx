import { TaxonomyItem, Taxonomy } from "../types/taxonomy";
import { Button } from "./ui/button";
import { X, ChevronRight } from "lucide-react";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { useState } from "react";

interface DetailsPanelProps {
  item: TaxonomyItem;
  taxonomy: Taxonomy;
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  canDelete: boolean;
}

export function DetailsPanel({
  item,
  taxonomy,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  canDelete,
}: DetailsPanelProps) {
  // Edit mode state
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedName, setEditedName] = useState(item.name);
  const [editedDescription, setEditedDescription] = useState(item.description || "");
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [savedViewsDialogOpen, setSavedViewsDialogOpen] = useState(false);

  // Find parent item
  const parentItem = item.parentId
    ? taxonomy.items.find((i) => i.id === item.parentId)
    : null;

  // Generate random usage data for the chart
  const generateUsageData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map(month => ({
      month,
      usage: Math.random() < 0.15 ? 0 : Math.floor(Math.random() * 50) + 5 // 15% chance of 0, otherwise 5-55
    }));
  };

  const usageData = generateUsageData();
  const totalUsages = usageData.filter(d => d.usage > 0).length;

  // SVG sparkline renderer — avoids recharts key collision bugs
  const SparklineChart = ({ data }: { data: { month: string; usage: number }[] }) => {
    const w = 334;
    const h = 33;
    const pad = 4;
    const max = Math.max(...data.map(d => d.usage), 1);
    const xs = data.map((_, i) => pad + (i / (data.length - 1)) * (w - pad * 2));
    const ys = data.map(d => h - pad - (d.usage / max) * (h - pad * 2));
    const linePts = xs.map((x, i) => `${x},${ys[i]}`).join(" ");
    const areaPts = `${xs[0]},${h} ` + xs.map((x, i) => `${x},${ys[i]}`).join(" ") + ` ${xs[xs.length - 1]},${h}`;
    return (
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3192c7" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#3192c7" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <polygon points={areaPts} fill="url(#sparkFill)" />
        <polyline points={linePts} fill="none" stroke="#3192c7" strokeWidth={1.5} strokeLinejoin="round" />
        {data.map((d, i) =>
          d.usage === 0 ? (
            <circle key={i} cx={xs[i]} cy={ys[i]} r={3} fill="#ef4444" />
          ) : null
        )}
      </svg>
    );
  };

  const handleEditClick = () => {
    setIsEditMode(true);
    setEditedName(item.name);
    setEditedDescription(item.description || "");
  };

  const handleSave = () => {
    // Call the onEdit callback with the edited values
    onEdit();
    // Update the item (this will be handled by the parent component)
    item.name = editedName;
    item.description = editedDescription;
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setEditedName(item.name);
    setEditedDescription(item.description || "");
    setIsEditMode(false);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed left-0 top-0 h-full w-[382px] bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="h-[71px] bg-[#f7f7f7] relative border-b border-gray-200">
          <div className="flex items-center gap-3 px-4 pt-6">
            {/* Code badge if it exists */}
            {item.code && (
              <Badge
                variant="outline"
                className="bg-[#cbe3f3] border-0 text-[#3192c7] px-2 h-[25px]"
              >
                <span className="font-mono font-bold text-[15px]">
                  {item.code}
                </span>
              </Badge>
            )}

            {/* Item name */}
            <h2 className="font-bold text-[#3192c7] text-[18px] flex-1 truncate">
              {item.name}
            </h2>

            {/* Close button */}
            <button
              onClick={onClose}
              className="text-[#909090] hover:text-[#444444] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col h-[calc(100%-71px)]">
          {/* Content */}
          <div className="flex flex-col gap-12 p-6 overflow-y-auto flex-1">
            {isEditMode ? (
              <>
                {/* Edit Name Field */}
                <div className="w-full">
                  <label className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1 block">
                    NAME
                  </label>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full border border-[#cccccc] rounded px-3 py-2 text-[13px] text-[#444444] focus:outline-none focus:ring-2 focus:ring-[#3192c7]"
                  />
                </div>

                {/* Edit Description Field */}
                <div className="w-full">
                  <label className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1 block">
                    DESCRIPTION
                  </label>
                  <textarea
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    rows={4}
                    className="w-full border border-[#cccccc] rounded px-3 py-2 text-[13px] text-[#444444] focus:outline-none focus:ring-2 focus:ring-[#3192c7] resize-none"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Code section */}
                {item.code && (
                  <div className="w-full">
                    <p className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1">
                      CODE
                    </p>
                    <p className="text-[#444444] text-[13px] break-words">{item.code}</p>
                  </div>
                )}

                {/* Name section */}
                <div className="w-full">
                  <p className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1">
                    NAME
                  </p>
                  <p className="text-[#444444] text-[13px] break-words">{item.name}</p>
                </div>

                {/* Parent section */}
                {parentItem && (
                  <div className="w-full">
                    <p className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1">
                      PARENT
                    </p>
                    <p className="text-[#444444] text-[13px]">{parentItem.name}</p>
                  </div>
                )}

                {/* Usage section */}
                <div className="w-full">
                  <p className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1">
                    USAGE
                  </p>
                  
                  {/* Sparkline placeholder - you can replace this with actual chart data */}
                  <SparklineChart data={usageData} />

                  <p className="text-[11px] text-neutral-500 mb-4">
                    This node has appeared in {totalUsages} uploads.{" "}
                    <button className="text-[#3192c7] hover:underline">
                      View files
                    </button>
                  </p>

                  {/* Preview data */}
                  <div className="flex gap-6 text-[13px] text-[#444444] mb-6">
                    <div className="flex-1 leading-[1.3]">
                      <p className="mb-0">2015 Actual</p>
                      <p className="mb-0">2015 Budget</p>
                      <p className="mb-0">2014 Final Audit</p>
                      <p className="mb-0">2014 Actual</p>
                      <p>2014 Budget</p>
                    </div>
                    <div className="flex-1 leading-[1.3]">
                      <p className="mb-0">$ 5,675,309</p>
                      <p className="mb-0">$ 5,675,309</p>
                      <p className="mb-0">$ 5,675,309</p>
                      <p className="mb-0">$ 5,675,309</p>
                      <p>$ 5,675,309</p>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setPreviewDialogOpen(true)}
                      className="w-full bg-white border border-[#cccccc] rounded px-[13px] py-[11px] flex items-center justify-between text-[#444444] text-[13px] hover:bg-gray-50 transition-colors"
                    >
                      <span>Preview in a report</span>
                      <ChevronRight className="w-4 h-4 text-[#737373]" />
                    </button>
                    <button
                      onClick={() => setSavedViewsDialogOpen(true)}
                      className="w-full bg-white border border-[#cccccc] rounded px-[13px] py-[11px] flex items-center justify-between text-[#444444] text-[13px] hover:bg-gray-50 transition-colors"
                    >
                      <span>See saved views that feature this node</span>
                      <ChevronRight className="w-4 h-4 text-[#737373]" />
                    </button>
                  </div>
                </div>

                {/* Description section */}
                {item.description && (
                  <div className="w-full">
                    <p className="text-[#909090] text-[11px] font-bold tracking-[0.5px] mb-1">
                      DESCRIPTION
                    </p>
                    <p className="text-[#444444] text-[13px] leading-normal">
                      {item.description}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer with full-width border */}
          <div className="border-t border-gray-200 flex-shrink-0">
            <div className="flex gap-2 p-4">
              {isEditMode ? (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 h-[33px] text-[#3192c7] font-bold border-[#cccccc]"
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-[33px] text-[#3192c7] font-bold border-[#cccccc]"
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 h-[33px] text-[#3192c7] font-bold border-[#cccccc]"
                    onClick={handleEditClick}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-[33px] text-[#3192c7] font-bold border-[#cccccc]"
                    onClick={onClose}
                  >
                    Ignore
                  </Button>
                  {canDelete && (
                    <Button
                      variant="outline"
                      className="flex-1 h-[33px] text-destructive font-bold border-[#cccccc] hover:bg-destructive/10"
                      onClick={onDelete}
                    >
                      Delete
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Preview in a report dialog */}
      <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Preview in a report</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>In the original design, this would open a list of reports that you could then view.</p>
            <p>Reports are the publicly viewable part of the Transparency experience.</p>
            <p>See here for a live example of a Transparency report:</p>
            <a
              href="https://paloalto.opengov.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3192c7] hover:underline"
            >
              paloalto.opengov.com
            </a>
          </div>
        </DialogContent>
      </Dialog>

      {/* Saved views dialog */}
      <Dialog open={savedViewsDialogOpen} onOpenChange={setSavedViewsDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Saved views featuring this node</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>In the original design, this would open a list of Saved Views in a Report.</p>
            <p>Saved Views are part of the Transparency Report experience.</p>
            <p>See here for a live example of a Transparency report:</p>
            <a
              href="https://paloalto.opengov.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3192c7] hover:underline"
            >
              paloalto.opengov.com
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}