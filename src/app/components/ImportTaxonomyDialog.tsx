import { useState, useRef } from "react";
import { Taxonomy } from "../types/taxonomy";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Upload, FileText, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface ImportTaxonomyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImportTaxonomy: (taxonomy: Taxonomy) => void;
}

export function ImportTaxonomyDialog({
  open,
  onOpenChange,
  onImportTaxonomy
}: ImportTaxonomyDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [taxonomyName, setTaxonomyName] = useState("");
  const [parsedData, setParsedData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'file' | 'name'>('file');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    setError(null);
    setSelectedFile(file);
    
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Basic validation of taxonomy structure
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid JSON structure');
      }
      
      if (!data.ranks || !Array.isArray(data.ranks) || data.ranks.length === 0) {
        throw new Error('Taxonomy must have a "ranks" array with at least one rank');
      }
      
      if (!data.items || !Array.isArray(data.items)) {
        throw new Error('Taxonomy must have an "items" array');
      }
      
      // Validate items structure
      for (const item of data.items) {
        if (!item.id || !item.name || !item.rank) {
          throw new Error('Each item must have id, name, and rank properties');
        }
        
        if (!data.ranks.includes(item.rank)) {
          throw new Error(`Item "${item.name}" has rank "${item.rank}" which is not in the ranks array`);
        }
      }
      
      setParsedData(data);
      setTaxonomyName(data.name || '');
      setStep('name');
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse JSON file');
      setSelectedFile(null);
      setParsedData(null);
    }
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleImport = () => {
    if (!parsedData || !taxonomyName.trim()) return;
    
    const newTaxonomy: Taxonomy = {
      ...parsedData,
      id: `imported-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: taxonomyName.trim(),
      description: parsedData.description || `Imported from ${selectedFile?.name || 'file'}`
    };
    
    onImportTaxonomy(newTaxonomy);
    handleClose();
  };

  const handleClose = () => {
    setSelectedFile(null);
    setTaxonomyName("");
    setParsedData(null);
    setError(null);
    setStep('file');
    onOpenChange(false);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBack = () => {
    setStep('file');
    setError(null);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === 'file' ? 'Import Taxonomy' : 'Name Your Taxonomy'}
          </DialogTitle>
          <DialogDescription>
            {step === 'file' 
              ? 'Upload a JSON file containing taxonomy data'
              : 'Enter a name for the imported taxonomy'
            }
          </DialogDescription>
        </DialogHeader>
        
        {step === 'file' && (
          <div className="space-y-4">
            <div 
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Click to select a JSON file
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or drag and drop
              </p>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileInputChange}
              className="hidden"
            />
            
            {selectedFile && !error && (
              <div className="flex items-center gap-2 p-3 bg-accent rounded-lg">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{selectedFile.name}</span>
              </div>
            )}
            
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
            </div>
          </div>
        )}
        
        {step === 'name' && parsedData && (
          <div className="space-y-4">
            <div className="bg-accent rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{selectedFile?.name}</span>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>{parsedData.ranks?.length || 0} ranks: {parsedData.ranks?.join(', ')}</div>
                <div>{parsedData.items?.length || 0} items</div>
              </div>
            </div>
            
            <div>
              <Label htmlFor="taxonomyName">Taxonomy Name</Label>
              <Input
                id="taxonomyName"
                value={taxonomyName}
                onChange={(e) => setTaxonomyName(e.target.value)}
                placeholder="Enter a name for this taxonomy"
              />
            </div>
            
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button 
                onClick={handleImport} 
                disabled={!taxonomyName.trim()}
              >
                Import Taxonomy
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}