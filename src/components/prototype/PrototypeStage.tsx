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
      ? 'min(412px, 100%)' 
      : viewport === 'tablet' 
      ? 'min(780px, 100%)' 
      : '100%';

  const currentBlueprint = BLUEPRINTS.find(b => b.id === blueprintId);

  return (
    <div className="w-full min-h-screen bg-[var(--color-canvas)] relative flex flex-col justify-between overflow-x-hidden">
      {/* Focus Preview Toolbar */}
      <header className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3 bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <button
            onClick={() => setStage('mix')}
            className="min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/70 border border-[var(--color-border)] text-[var(--color-ink)] text-xs font-medium cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </button>

          <div className="text-xs text-[var(--color-ink-secondary)] font-mono hidden lg:block">
            {blueprintId ? (
              <span>Blueprint: <strong className="text-[var(--color-ink)]">{currentBlueprint?.name}</strong></span>
            ) : (
              <span>Template: <strong className="text-[var(--color-ink)]">Generic Specimen</strong></span>
            )}
          </div>

          <button
            onClick={() => setIsExportOpen(true)}
            className="md:hidden min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[var(--color-accent)] text-white text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>

        {/* Blueprint Switcher Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto py-1 scrollbar-none px-1">
          {BLUEPRINTS.map(bp => {
            const isSelected = blueprintId === bp.id;
            return (
              <button
                key={bp.id}
                onClick={() => setBlueprint(bp.id)}
                className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[var(--color-ink)] text-[var(--color-canvas)] font-semibold'
                    : 'bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
                title={bp.tagline}
              >
                <span>{bp.name}</span>
              </button>
            );
          })}

          <button
            onClick={() => setBlueprint(null)}
            className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              blueprintId === null
                ? 'bg-[var(--color-ink)] text-[var(--color-canvas)] font-semibold'
                : 'bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
            }`}
          >
            <span>Generic Specimen</span>
          </button>
        </div>

        {/* Right: Viewport Toggle, Motion Tuner Toggle & Export */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowMotionTuner((v) => !v)}
            className={`min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-medium border cursor-pointer transition-colors ${
              showMotionTuner
                ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/30 text-[var(--color-accent-ink)]'
                : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
            }`}
            title="Choose which animations apply to cards, buttons, entrances, background & transitions"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Motion Roles</span>
          </button>

          <ViewportToggle />

          <button
            onClick={() => setIsExportOpen(true)}
            className="min-h-[40px] flex items-center gap-1.5 px-4 py-1.5 rounded-[10px] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-xs font-semibold transition-colors cursor-pointer"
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
          data-preview-viewport={viewport}
          animate={{ width: viewportWidth }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            boxShadow: viewport === 'mobile' ? 'var(--color-shadow-float)' : undefined,
          }}
          className={`mx-auto max-w-full overflow-hidden bg-[var(--color-surface)] ${
            viewport === 'mobile'
              ? 'rounded-[28px] border-2 border-[var(--color-border-strong)]'
              : 'rounded-[16px] border border-[var(--color-border-strong)]'
          }`}
        >
          {viewport === 'mobile' && (
            <div
              aria-hidden="true"
              className="px-5 py-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between text-[11px] font-mono text-[var(--color-ink-muted)] select-none"
            >
              <span>9:41</span>
              <span className="w-16 h-1.5 rounded-full bg-[var(--color-border-strong)]" />
              <span>Mobile 412px</span>
            </div>
          )}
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
