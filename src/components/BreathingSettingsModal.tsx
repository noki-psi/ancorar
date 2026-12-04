import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Clock, Wind, Check } from 'lucide-react';
import { BreathingSettings, DEFAULT_BREATHING_SETTINGS, formatPatternDisplay, formatDurationLong } from '../lib/settings';
import { useI18n } from '../lib/i18n';

interface BreathingSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: BreathingSettings;
  onSave: (settings: BreathingSettings) => void;
}

const PRESET_SECONDS = [30, 60, 90, 120, 180, 300, 600];

export const BreathingSettingsModal: React.FC<BreathingSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const { t } = useI18n();
  const [current, setCurrent] = useState<BreathingSettings>(settings);

  React.useEffect(() => {
    if (isOpen) {
      setCurrent(settings);
    }
  }, [isOpen, settings]);

  if (!isOpen) return null;

  const cycleLength = current.inhaleDuration + current.holdDuration + current.exhaleDuration + (current.holdPostExhaleDuration || 0);
  const cycleCount = Math.floor(current.totalDurationSeconds / (cycleLength || 1));

  const formatPresetLabel = (secs: number) => {
    if (secs < 60) return `${secs} ${t.secShort}`;
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    if (secs === 120) return `2 ${t.minShort} (${t.defaultTag})`;
    if (s === 0) return `${m} ${t.minShort}`;
    return `${m}m ${s}s`;
  };

  const handleReset = () => {
    setCurrent(DEFAULT_BREATHING_SETTINGS);
  };

  const handleConfirm = () => {
    onSave(current);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ y: '100%', opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative w-full max-w-md bg-white dark:bg-[#121920] border-t sm:border border-stone-200 dark:border-stone-800 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl z-10 max-h-[92vh] overflow-y-auto space-y-5 text-stone-900 dark:text-stone-100"
        >
          {/* Header (clean without redundant subtitle) */}
          <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
            <h3 className="text-lg font-bold tracking-tight">
              {t.customizeSession}
            </h3>
            <button
              onClick={onClose}
              aria-label={t.closeMenu}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 1. Total Session Duration */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
                <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>{t.totalDurationLabel}</span>
              </div>
              <span className="text-xs font-semibold bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 px-2.5 py-0.5 rounded-full">
                {formatDurationLong(current.totalDurationSeconds, {
                  minShort: t.minShort,
                  secShort: t.secShort,
                  minLongSingular: t.minLongSingular,
                  minLongPlural: t.minLongPlural,
                  secondsUnit: t.secondsUnit,
                  andWord: t.andWord,
                })}
              </span>
            </div>

            {/* Granular Minutes & Seconds Steppers */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* Minutes Stepper */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-stone-400 block font-medium">{t.minutesLabel}</span>
                  <span className="text-base font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {Math.floor(current.totalDurationSeconds / 60)} {t.minShort}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={Math.floor(current.totalDurationSeconds / 60) <= 0 && (current.totalDurationSeconds % 60) <= 15}
                    onClick={() => {
                      const curMin = Math.floor(current.totalDurationSeconds / 60);
                      const curSec = current.totalDurationSeconds % 60;
                      const nextMin = Math.max(0, curMin - 1);
                      const nextTotal = Math.max(15, nextMin * 60 + curSec);
                      setCurrent({ ...current, totalDurationSeconds: nextTotal });
                    }}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 disabled:opacity-30 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    disabled={Math.floor(current.totalDurationSeconds / 60) >= 60}
                    onClick={() => {
                      const curMin = Math.floor(current.totalDurationSeconds / 60);
                      const curSec = current.totalDurationSeconds % 60;
                      const nextMin = Math.min(60, curMin + 1);
                      const nextTotal = Math.min(3600, nextMin * 60 + (nextMin === 60 ? 0 : curSec));
                      setCurrent({ ...current, totalDurationSeconds: nextTotal });
                    }}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 disabled:opacity-30 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Seconds Stepper */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-stone-400 block font-medium">{t.secondsLabel}</span>
                  <span className="text-base font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {current.totalDurationSeconds % 60} {t.secShort}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={current.totalDurationSeconds <= 15}
                    onClick={() => {
                      const curMin = Math.floor(current.totalDurationSeconds / 60);
                      let curSec = current.totalDurationSeconds % 60;
                      curSec = curSec - 15;
                      let nextTotal = curMin * 60 + curSec;
                      if (curSec < 0) {
                        if (curMin > 0) {
                          nextTotal = (curMin - 1) * 60 + 45;
                        } else {
                          nextTotal = 15;
                        }
                      }
                      setCurrent({ ...current, totalDurationSeconds: Math.max(15, nextTotal) });
                    }}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 disabled:opacity-30 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    disabled={current.totalDurationSeconds >= 3600}
                    onClick={() => {
                      const curMin = Math.floor(current.totalDurationSeconds / 60);
                      let curSec = current.totalDurationSeconds % 60;
                      curSec = curSec + 15;
                      let nextTotal = curMin * 60 + curSec;
                      if (curSec >= 60) {
                        nextTotal = (curMin + 1) * 60 + (curSec - 60);
                      }
                      setCurrent({ ...current, totalDurationSeconds: Math.min(3600, nextTotal) });
                    }}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 disabled:opacity-30 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Quick preset pills */}
            <div className="space-y-1.5">
              <span className="text-xs text-stone-500 font-medium block">{t.quickShortcuts}</span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_SECONDS.map((seconds) => {
                  const isSelected = current.totalDurationSeconds === seconds;
                  const label = formatPresetLabel(seconds);
                  return (
                    <button
                      key={seconds}
                      type="button"
                      onClick={() => setCurrent({ ...current, totalDurationSeconds: seconds })}
                      className={`py-1 px-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                        isSelected
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-600 dark:text-emerald-300 shadow-xs'
                          : 'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Breathing phases rhythm */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
                <Wind className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>{t.stagesRhythmSeconds}</span>
              </div>
              <span className="text-xs font-mono bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-700">
                {formatPatternDisplay(current)}
              </span>
            </div>

            <div className="space-y-2">
              {/* Inhale */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 block">{t.inhaleFull}</span>
                  <span className="text-[11px] text-stone-400">{t.inhaleSub}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, inhaleDuration: Math.max(2, current.inhaleDuration - 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {current.inhaleDuration}s
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, inhaleDuration: Math.min(8, current.inhaleDuration + 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Hold (Pre-Exhale) */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 block">{t.holdFullTitle}</span>
                  <span className="text-[11px] text-stone-400">{t.holdFullSub}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, holdDuration: Math.max(0, current.holdDuration - 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {current.holdDuration}s
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, holdDuration: Math.min(6, current.holdDuration + 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Exhale */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 block">{t.exhaleFull}</span>
                  <span className="text-[11px] text-stone-400">{t.exhaleSub}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, exhaleDuration: Math.max(3, current.exhaleDuration - 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {current.exhaleDuration}s
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, exhaleDuration: Math.min(12, current.exhaleDuration + 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Hold Post-Exhale */}
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 block">{t.postHoldTitle}</span>
                    {current.holdPostExhaleDuration === 0 && (
                      <span className="text-[10px] uppercase font-bold text-stone-400 bg-stone-200 dark:bg-stone-800 px-1.5 py-0.5 rounded">
                        {t.optionalTag}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-stone-400">
                    {current.holdPostExhaleDuration === 0 ? t.disabledPattern : t.holdPostSub}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, holdPostExhaleDuration: Math.max(0, (current.holdPostExhaleDuration || 0) - 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-stone-800 dark:text-stone-100 tabular-nums">
                    {current.holdPostExhaleDuration || 0}s
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrent({ ...current, holdPostExhaleDuration: Math.min(6, (current.holdPostExhaleDuration || 0) + 1) })}
                    className="w-7 h-7 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Cycle summary info */}
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200/60 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-1">
              <div className="flex items-center justify-between">
                <span>{t.cycleDuration}</span>
                <span className="font-semibold text-stone-900 dark:text-stone-100">{cycleLength} {t.secondsUnit}</span>
              </div>
              <div className="flex items-center justify-between text-stone-400">
                <span>{t.expectedCycles}</span>
                <span className="font-medium text-stone-700 dark:text-stone-300">{cycleCount} {t.cyclesUnit}</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleConfirm}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
            >
              <Check className="w-4 h-4" />
              <span>{t.saveSettings}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="w-full py-2 px-4 rounded-xl text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors flex items-center justify-center gap-1.5 font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.restoreDefault}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
