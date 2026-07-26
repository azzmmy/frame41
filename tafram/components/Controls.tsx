"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { MAX_ROTATION, MIN_ROTATION } from "@/utils/canvas";

interface ControlsProps {
  rotation: number;
  onRotationChange: (rotation: number) => void;
  onReset: () => void;
}

export function Controls({ rotation, onRotationChange, onReset }: ControlsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mx-auto mt-6 w-full max-w-sm px-4"
    >
      <div className="rounded-2xl border border-gold/15 bg-card px-5 py-5 shadow-card">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-medium text-white">تدوير الصورة</span>
          <span className="tabular-nums text-gold">{Math.round(rotation)}°</span>
        </div>

        <Slider
          value={[rotation]}
          min={MIN_ROTATION}
          max={MAX_ROTATION}
          step={1}
          onValueChange={([value]) => onRotationChange(value)}
          aria-label="تدوير الصورة"
        />

        <Button
          variant="outline"
          size="default"
          onClick={onReset}
          className="mt-5 w-full"
        >
          <RotateCcw className="h-4 w-4" />
          إعادة ضبط
        </Button>
      </div>
    </motion.div>
  );
}
