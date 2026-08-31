import { Taxonomy } from "../types/taxonomy";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Download, Upload, ChevronDown, FileDown } from "lucide-react";
import { Separator } from "./ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

interface TaxonomyNavigationProps {
  taxonomies: Taxonomy[];
  selectedTaxonomy?: Taxonomy;
  onSelectTaxonomy: (taxonomy: Taxonomy) => void;
  onExportTaxonomy: (taxonomy: Taxonomy) => void;
  onImportTaxonomy: () => void;
  onDownloadTemplate: () => void;
}

export function TaxonomyNavigation({ 
  taxonomies, 
  selectedTaxonomy, 
  onSelectTaxonomy,
  onExportTaxonomy,
  onImportTaxonomy,
  onDownloadTemplate
}: TaxonomyNavigationProps) {
  return (
    <div className="h-full flex flex-col bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b border-border p-4 pb-3">
        <div className="flex items-center justify-between mb-3 pr-10">
          <h2 className="font-semibold">Taxonomies</h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="h-8"
              >
                <Upload className="w-3 h-3 mr-1" />
                Import
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onImportTaxonomy}>
                <Upload className="w-4 h-4 mr-2" />
                Import Taxonomy
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDownloadTemplate}>
                <FileDown className="w-4 h-4 mr-2" />
                Download Template
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="text-sm text-muted-foreground">
          Select a taxonomy to explore its hierarchical structure
        </p>
        {selectedTaxonomy && (
          <>
            <Separator className="my-3" />
            <div className="text-xs text-muted-foreground">
              <div className="font-medium mb-1">Currently viewing:</div>
              <div className="text-primary">{selectedTaxonomy.name}</div>
              <div className="mt-1">
                {selectedTaxonomy.items.length} items across {selectedTaxonomy.ranks.length} ranks
              </div>
            </div>
          </>
        )}
      </div>
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 pt-3">
        <div className="space-y-3">
          {taxonomies.map((taxonomy) => (
            <Card 
              key={taxonomy.id} 
              className={`cursor-pointer transition-colors hover:bg-accent group ${
                selectedTaxonomy?.id === taxonomy.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onSelectTaxonomy(taxonomy)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base">{taxonomy.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {taxonomy.description}
                    </CardDescription>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExportTaxonomy(taxonomy);
                    }}
                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2"
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1 mb-2">
                  {taxonomy.ranks.slice(0, 3).map((rank) => (
                    <span 
                      key={rank}
                      className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                    >
                      {rank}
                    </span>
                  ))}
                  {taxonomy.ranks.length > 3 && (
                    <span className="text-xs text-muted-foreground px-2 py-1">
                      +{taxonomy.ranks.length - 3} more
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {taxonomy.items.length} total items
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}