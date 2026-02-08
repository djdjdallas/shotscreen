"use client";

import { Type } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TextControls({ onAddText }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="w-full h-9 text-xs gap-1.5"
      onClick={onAddText}
    >
      <Type className="h-3.5 w-3.5" />
      Add Text
    </Button>
  );
}
