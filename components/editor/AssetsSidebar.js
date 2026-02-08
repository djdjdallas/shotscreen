"use client";

import { ChevronDown, ChevronRight, ImagePlus } from "lucide-react";
import { useState } from "react";
import DeviceFramePicker from "./DeviceFramePicker";
import TextControls from "./TextControls";
import BackgroundControls from "./BackgroundControls";
import { Button } from "@/components/ui/button";

function SidebarSection({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-800">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold text-neutral-300 hover:bg-neutral-800/50 transition-colors"
      >
        {title}
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 text-neutral-500" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 text-neutral-500" />
        )}
      </button>
      {open && <div className="px-3 pb-3">{children}</div>}
    </div>
  );
}

export default function AssetsSidebar({
  onAddDevice,
  onAddText,
  onAddImage,
  backgroundLayer,
  onUpdateLayer,
}) {
  return (
    <div className="w-[240px] bg-neutral-900 border-r border-neutral-800 flex flex-col overflow-y-auto shrink-0">
      <div className="px-3 py-2.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider border-b border-neutral-800">
        Assets
      </div>

      <SidebarSection title="Device Frames" defaultOpen={true}>
        <DeviceFramePicker onAddDevice={onAddDevice} />
      </SidebarSection>

      <SidebarSection title="Text" defaultOpen={true}>
        <TextControls onAddText={onAddText} />
      </SidebarSection>

      <SidebarSection title="Images" defaultOpen={false}>
        <Button
          variant="outline"
          size="sm"
          className="w-full h-9 text-xs gap-1.5"
          onClick={onAddImage}
        >
          <ImagePlus className="h-3.5 w-3.5" />
          Upload Image
        </Button>
      </SidebarSection>

      <SidebarSection title="Background" defaultOpen={true}>
        <BackgroundControls
          backgroundLayer={backgroundLayer}
          onUpdateLayer={onUpdateLayer}
        />
      </SidebarSection>
    </div>
  );
}
