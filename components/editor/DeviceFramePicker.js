"use client";

import { DEVICE_FRAMES } from "@/lib/constants";
import { Smartphone, Tablet } from "lucide-react";

export default function DeviceFramePicker({ onAddDevice }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {DEVICE_FRAMES.map((frame) => {
        const isTablet = frame.id.includes("ipad");
        return (
          <button
            key={frame.id}
            onClick={() => onAddDevice(frame)}
            className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 hover:border-neutral-600 transition-colors cursor-pointer"
          >
            {isTablet ? (
              <Tablet className="h-8 w-8 text-neutral-400" />
            ) : (
              <Smartphone className="h-8 w-8 text-neutral-400" />
            )}
            <span className="text-[10px] text-neutral-400 text-center leading-tight">
              {frame.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
