"use client";

import { Undo2, Redo2, Download, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXPORT_DIMENSIONS } from "@/lib/constants";

export default function Toolbar({
  selectedDimension,
  onDimensionChange,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExport,
}) {
  return (
    <div className="h-12 border-b bg-white flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2">
        <a href="/" className="text-sm font-bold tracking-tight mr-4">
          Screen<span className="text-primary">Craft</span>
        </a>
        <div className="w-px h-6 bg-border" />
        <div className="flex items-center gap-1 ml-2">
          <Monitor className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedDimension} onValueChange={onDimensionChange}>
            <SelectTrigger className="w-[180px] h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(EXPORT_DIMENSIONS).map(([key, dim]) => (
                <SelectItem key={key} value={key} className="text-xs">
                  {dim.label} ({dim.width}x{dim.height})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border mx-1" />
        <Button size="sm" className="h-8 gap-1.5" onClick={onExport}>
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </div>
    </div>
  );
}
