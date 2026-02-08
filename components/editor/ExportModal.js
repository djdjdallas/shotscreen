"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXPORT_DIMENSIONS } from "@/lib/constants";
import { Download, Copy } from "lucide-react";
import { useState, useEffect } from "react";

export default function ExportModal({
  open,
  onOpenChange,
  selectedDimension,
  onDimensionChange,
  onExport,
  onDuplicate,
  stageRef,
}) {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (open && stageRef?.current) {
      try {
        const url = stageRef.current.toDataURL({ pixelRatio: 0.3 });
        setPreview(url);
      } catch {
        setPreview(null);
      }
    }
  }, [open, stageRef]);

  const dim = EXPORT_DIMENSIONS[selectedDimension];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Export Screenshot</DialogTitle>
          <DialogDescription>
            Download your screenshot as a PNG at the correct dimensions.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {preview && (
            <div className="bg-neutral-100 rounded-lg p-4 flex items-center justify-center">
              <img
                src={preview}
                alt="Preview"
                className="max-h-[200px] rounded shadow-sm"
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              Export Size
            </label>
            <Select value={selectedDimension} onValueChange={onDimensionChange}>
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(EXPORT_DIMENSIONS).map(([key, d]) => (
                  <SelectItem key={key} value={key}>
                    {d.label} ({d.width}x{d.height})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {dim && (
            <div className="text-xs text-muted-foreground bg-muted rounded-md px-3 py-2">
              Output: {dim.width} x {dim.height}px PNG
            </div>
          )}

          <div className="flex gap-2">
            <Button className="flex-1 gap-1.5" onClick={onExport}>
              <Download className="h-4 w-4" />
              Download PNG
            </Button>
            <Button variant="outline" className="gap-1.5" onClick={onDuplicate}>
              <Copy className="h-4 w-4" />
              Duplicate
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
