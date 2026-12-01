import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/state/store';
import { ThemeScope } from '@/theme/ThemeScope';
import { LandingTemplate } from './templates/LandingTemplate';
import { BlueprintRenderer } from '@/components/blueprints/BlueprintRenderer';
import { BLUEPRINTS } from '@/data/blueprints';
import { ExportPanel } from './ExportPanel';
import { ViewportToggle } from '../mix/ViewportToggle';
import { MotionRoleTuner } from '@/components/motion/MotionRoleTuner';
import { CreatorSignature } from '../CreatorSignature';
import { ArrowLeft, Download, Wand2 } from 'lucide-react';

export const PrototypeStage: React.FC = () => {
  const {
    theme,
    setStage,
    viewport,
    blueprintId,
    setBlueprint,
    motionProfile,
    motionReplayKey,
  } = useStore();
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [showMotionTuner, setShowMotionTuner] = useState(true);

  const viewportWidth = 
    viewport === 'mobile' 
      ? 'min(385px, 100%)' 
      : viewport === 'tablet' 
      ? 'min(780px, 100%)' 
      : '100%';

  const currentBlueprint = BLUEPRINTS.find(b => b.id === blueprintId);

  return (
    <div className="w-full min-h-screen bg-[#07080c] relative flex flex-col justify-between overflow-x-hidden">
      {/* Floating Mini-Toolbar at Top */}
      <header className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3 bg-black/80 backdrop-blur-xl border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left: Back to Edit & Mode status */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <button
            onClick={() => setStage('mix')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Edit Theme</span>
          </button>

          <div className="text-xs text-white/50 font-mono hidden lg:block">
            {blueprintId ? (
              <span>Blueprint: <strong className="text-white">{currentBlueprint?.name}</strong></span>
            ) : (
              <span>Template: <strong className="text-white">Generic Specimen</strong></span>
            )}
          </div>

          {/* Export Button for mobile */}
          <button
            onClick={() => setIsExportOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-bold shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>

        {/* Center: Blueprint & Template Switcher Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto py-1 scrollbar-none px-1">
          {BLUEPRINTS.map(bp => {
            const isSelected = blueprintId === bp.id;
            return (
              <button
                key={bp.id}
                onClick={() => setBlueprint(bp.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-white text-black shadow-sm font-bold'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                }`}
                title={bp.tagline}
              >
                <span>{bp.name}</span>
              </button>
            );
          })}

          <button
            onClick={() => setBlueprint(null)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              blueprintId === null
                ? 'bg-white text-black shadow-sm font-bold'
                : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <span>Generic Specimen</span>
          </button>
        </div>

        {/* Right: Viewport Toggle, Motion Tuner Toggle & Export Panel Button */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowMotionTuner((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
              showMotionTuner
                ? 'bg-white/16 border-white/30 text-white'
                : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10'
            }`}
            title="Choose which animations apply to cards, buttons, entrances, background & transitions"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Motion Roles</span>
          </button>

          <ViewportToggle />

          <button
            onClick={() => setIsExportOpen(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Spec</span>
          </button>
        </div>
      </header>

      {/* Collapsible Motion & Color Tuning Bar inside Prototype */}
      <AnimatePresence initial={false}>
        {showMotionTuner && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-7xl mx-auto px-3 sm:px-6 pt-4 overflow-hidden"
          >
            <MotionRoleTuner compact showQuickColors />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Full-Screen Layout with Shared-Element Transition */}
      <main className="w-full flex-1 flex justify-center items-start py-6 px-2 sm:px-6">
        <motion.div
          layoutId="preview"
          animate={{ width: viewportWidth }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto rounded-[28px] overflow-hidden border border-white/15 shadow-2xl bg-black"
        >
          <ThemeScope theme={theme} className="w-full min-h-[85vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${blueprintId ?? 'landing'}-${motionReplayKey}`}
                initial={
                  motionProfile.transition === 'none'
                    ? false
                    : motionProfile.transition === 'circle-reveal'
                    ? { clipPath: 'circle(0% at 50% 0%)', opacity: 0.6 }
                    : motionProfile.transition === 'curtain-split'
                    ? { clipPath: 'inset(0 50% 0 50%)', opacity: 0.7 }
                    : motionProfile.transition === 'view-morph'
                    ? { opacity: 0, scale: 0.96, filter: 'blur(8px)' }
                    : motionProfile.transition === 'slide-fade'
                    ? { opacity: 0, x: 24 }
                    : { opacity: 0, scale: 0.985 }
                }
                animate={{ clipPath: 'circle(150% at 50% 0%)', opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                exit={
                  motionProfile.transition === 'none'
                    ? undefined
                    : motionProfile.transition === 'slide-fade'
                    ? { opacity: 0, x: -24 }
                    : motionProfile.transition === 'curtain-split'
                    ? { clipPath: 'inset(0 50% 0 50%)', opacity: 0 }
                    : { opacity: 0 }
                }
                transition={
                  motionProfile.transition === 'spring-morph'
                    ? { type: 'spring', stiffness: 260, damping: 24 }
                    : { duration: 0.36, ease: [0.16, 1, 0.3, 1] }
                }
              >
                {blueprintId ? (
                  <BlueprintRenderer blueprintId={blueprintId} />
                ) : (
                  <LandingTemplate />
                )}
              </motion.div>
            </AnimatePresence>
          </ThemeScope>
        </motion.div>
      </main>

      {/* Subtle Creator Watermark */}
      <CreatorSignature variant="watermark" />

      {/* Export Dialog */}
      <ExportPanel
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        theme={theme}
      />
    </div>
  );
};
