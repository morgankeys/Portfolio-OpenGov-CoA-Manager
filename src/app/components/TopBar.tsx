import { Button } from "./ui/button";
import { ChevronDown, Undo2, Redo2, History, Info } from "lucide-react";
import { HistoryEntry } from "../App";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { useState } from "react";

interface TopBarProps {
  taxonomyName?: string;
  onTogglePanel: () => void;
  history: HistoryEntry[];
  historyIndex: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onRollbackToHistory: (index: number) => void;
}

export function TopBar({
  taxonomyName,
  onTogglePanel,
  history,
  historyIndex,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onRollbackToHistory,
}: TopBarProps) {
  const [rollbackConfirmOpen, setRollbackConfirmOpen] = useState(false);
  const [selectedHistoryIndex, setSelectedHistoryIndex] = useState<number | null>(null);
  const [aboutDialogOpen, setAboutDialogOpen] = useState(false);

  const handleHistoryClick = (index: number) => {
    if (index === historyIndex) {
      // Clicking on current state, do nothing
      return;
    }
    setSelectedHistoryIndex(index);
    setRollbackConfirmOpen(true);
  };

  const handleConfirmRollback = () => {
    if (selectedHistoryIndex !== null) {
      onRollbackToHistory(selectedHistoryIndex);
    }
    setRollbackConfirmOpen(false);
    setSelectedHistoryIndex(null);
  };

  const getActionsToUndo = () => {
    if (selectedHistoryIndex === null) return 0;
    return historyIndex - selectedHistoryIndex;
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <>
      <div className="border-b border-border bg-card px-6 py-3 flex items-center justify-between gap-2">
        {/* Left side - Taxonomy selector */}
        <div className="flex-1">
          <Button
            variant="ghost"
            onClick={onTogglePanel}
            className="hover:bg-accent -ml-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {taxonomyName || "Select a Taxonomy"}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </div>
          </Button>
        </div>

        {/* Center - About button */}
        <div className="flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAboutDialogOpen(true)}
          >
            <Info className="w-4 h-4 mr-1.5" />
            About this prototype
          </Button>
        </div>

        {/* Right side - History Controls */}
        <div className="flex-1 flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                title="History"
                disabled={history.length === 0}
              >
                <History className="w-4 h-4" />
                <span className="ml-1.5">Edits</span>
                <ChevronDown className="w-4 h-4 ml-1.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="px-2 py-1.5 text-sm font-semibold">Edit History</div>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                {history.length === 0 ? (
                  <div className="px-2 py-4 text-sm text-muted-foreground text-center">
                    No edit history yet
                  </div>
                ) : (
                  [...history].reverse().map((entry, reversedIndex) => {
                    const index = history.length - 1 - reversedIndex;
                    return (
                      <DropdownMenuItem
                        key={index}
                        onClick={() => handleHistoryClick(index)}
                        className={index === historyIndex ? "bg-accent" : ""}
                      >
                        <div className="flex flex-col gap-0.5 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm truncate">{entry.description}</span>
                            {index === historyIndex && (
                              <span className="text-xs text-muted-foreground shrink-0">Current</span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {formatTimestamp(entry.timestamp)}
                          </span>
                        </div>
                      </DropdownMenuItem>
                    );
                  })
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Rollback Confirmation Dialog */}
      <AlertDialog open={rollbackConfirmOpen} onOpenChange={setRollbackConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Rollback to this point?</AlertDialogTitle>
            <AlertDialogDescription>
              This will undo {getActionsToUndo()} {getActionsToUndo() === 1 ? 'action' : 'actions'}. 
              You can redo these actions afterwards if needed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmRollback}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* About Dialog */}
      <Dialog open={aboutDialogOpen} onOpenChange={setAboutDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>About this prototype</DialogTitle>
            <DialogDescription>
              AI-generated prototype built with Figma Make.
            </DialogDescription>
          </DialogHeader>
          
          {/* Video embed */}
          <div className="w-full aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/bjMD3RPVS18"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded"
            ></iframe>
          </div>

          <div className="space-y-4 py-4">
            <p className="text-sm">
              This prototype is mainly a learning exercise to explore working with Figma Make, but it&apos;s also useful to highlight the complex and unique interactions of the Chart of Accounts Manager.
            </p>
            <div className="text-sm">
              Please note:
            </div>
            <ul className="space-y-2 text-sm list-disc pl-6">
              <li>
                This is not a 1-to-1 reproduction of the Chart of Account Manager. Instead of focusing on actual financial charts, the concept has been genrealized to work with taxonomies instead. But much of the core functionality for viewing and editing taxonomies directly reflects the original tool.
              </li>
              <li>
                This is relatively unstyled, using the default shadcn/ui library. This was to reduce complexity and allow me to focus more on interaction as oppose to reproducing OpenGov&apos;s old stylguide.
              </li>
              <li>
                While Figma Make has done an impressive job of capturing complex interactions and edits, there are still bugs.
              </li>
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}