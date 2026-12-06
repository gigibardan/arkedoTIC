import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, HelpCircle, Sparkles } from 'lucide-react';

export interface RichTooltipProps {
  title: string;
  syntax?: string;
  description: string;
  example?: string;
  pitfall?: string;
  badge?: string;
  exampleLabel?: string;
  preferredSide?: 'top' | 'bottom';
  children?: React.ReactNode;
  triggerClassName?: string;
  ariaLabel?: string;
  inlineIconOnly?: boolean;
}

export const RichTooltip: React.FC<RichTooltipProps> = ({
  title,
  syntax,
  description,
  example,
  pitfall,
  badge,
  exampleLabel = 'Exemplu',
  preferredSide = 'top',
  children,
  triggerClassName = '',
  ariaLabel,
  inlineIconOnly = false,
}) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placement: 'top' | 'bottom';
    arrowOffset: number;
  }>({
    top: 0,
    left: 0,
    placement: preferredSide === 'bottom' ? 'bottom' : 'top',
    arrowOffset: 0,
  });

  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const tooltipId = useId();

  const clearCloseTimer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current || typeof window === 'undefined') return;
    const rect = triggerRef.current.getBoundingClientRect();
    const popWidth = Math.min(340, window.innerWidth - 24);
    const estHeight = popoverRef.current?.offsetHeight || 190;

    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    let placement: 'top' | 'bottom' = preferredSide === 'bottom' ? 'bottom' : 'top';
    if (preferredSide === 'top' && spaceAbove < estHeight + 16 && spaceBelow > spaceAbove) {
      placement = 'bottom';
    } else if (preferredSide === 'bottom' && spaceBelow < estHeight + 16 && spaceAbove > spaceBelow) {
      placement = 'top';
    }

    const triggerCenterX = rect.left + rect.width / 2;
    const clampedLeft = Math.max(
      12 + popWidth / 2,
      Math.min(window.innerWidth - 12 - popWidth / 2, triggerCenterX)
    );
    const arrowOffset = Math.max(-popWidth / 2 + 18, Math.min(popWidth / 2 - 18, triggerCenterX - clampedLeft));

    const top =
      placement === 'top'
        ? Math.max(12, rect.top - 10)
        : Math.min(window.innerHeight - 12, rect.bottom + 10);

    setCoords({
      top,
      left: clampedLeft,
      placement,
      arrowOffset,
    });
  }, [preferredSide]);

  const scheduleOpen = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 110);
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    const handleScrollOrResize = () => updatePosition();
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open, updatePosition]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const popoverNode =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            id={tooltipId}
            role="tooltip"
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              transform:
                coords.placement === 'top'
                  ? 'translate(-50%, -100%)'
                  : 'translate(-50%, 0%)',
              width: 'min(340px, calc(100vw - 24px))',
              zIndex: 9999,
            }}
            className="rounded-xl bg-slate-950/98 backdrop-blur-md border border-slate-700 shadow-2xl p-3.5 text-left text-xs text-slate-200 pointer-events-auto transition-opacity duration-150"
          >
            <span
              aria-hidden="true"
              style={{
                left: `calc(50% + ${coords.arrowOffset}px)`,
              }}
              className={`absolute w-2.5 h-2.5 bg-slate-950 border-slate-700 rotate-45 -translate-x-1/2 ${
                coords.placement === 'top'
                  ? '-bottom-[6px] border-r border-b'
                  : '-top-[6px] border-l border-t'
              }`}
            />

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="font-bold text-white text-[13px] leading-snug">{title}</div>
                {badge && (
                  <span className="text-[10px] font-mono font-semibold text-cyan-300 shrink-0">
                    {badge}
                  </span>
                )}
              </div>

              {syntax && (
                <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 font-mono text-[11px] text-emerald-300 overflow-x-auto whitespace-nowrap">
                  {syntax}
                </div>
              )}

              <p className="text-[12px] text-slate-300 leading-relaxed">{description}</p>

              {example && (
                <div className="rounded-lg bg-slate-900/80 border border-slate-800/90 px-2.5 py-1.5 space-y-0.5">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-sky-300">
                    <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{exampleLabel}</span>
                  </div>
                  <code className="block font-mono text-[11px] text-slate-100 break-all">
                    {example}
                  </code>
                </div>
              )}

              {pitfall && (
                <div className="rounded-lg bg-amber-950/45 border border-amber-500/35 px-2.5 py-1.5 flex items-start gap-1.5 text-[11px] text-amber-100">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pitfall}</span>
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <span
        ref={triggerRef}
        onMouseEnter={scheduleOpen}
        onMouseLeave={scheduleClose}
        onFocus={scheduleOpen}
        onBlur={scheduleClose}
        className={`inline-flex items-center gap-1 align-middle ${triggerClassName}`}
      >
        {children}
        <button
          type="button"
          aria-label={ariaLabel || title}
          aria-describedby={open ? tooltipId : undefined}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          className={`inline-flex items-center justify-center rounded-full text-slate-400 hover:text-cyan-300 focus-visible:text-cyan-300 transition-colors cursor-pointer ${
            inlineIconOnly ? 'w-5 h-5' : 'w-4 h-4'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </span>
      {popoverNode}
    </>
  );
};
