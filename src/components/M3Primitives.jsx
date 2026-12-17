import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

/**
 * Internal hook to spawn GPU-composited Material 3 ink ripples on pointer down.
 * Automatically skips animation when user prefers reduced motion.
 */
function useM3Ripple() {
  const [ripples, setRipples] = useState([]);
  const shouldReduceMotion = useReducedMotion();
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const triggerRipple = useCallback(
    (event) => {
      if (shouldReduceMotion) return;
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.2;

      const isKeyboardOrCenter = !event.clientX && !event.clientY;
      const x = isKeyboardOrCenter ? rect.width / 2 : event.clientX - rect.left;
      const y = isKeyboardOrCenter ? rect.height / 2 : event.clientY - rect.top;

      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);

      const timer = setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 560);
      timersRef.current.push(timer);
    },
    [shouldReduceMotion]
  );

  return { ripples, triggerRipple };
}

const BUTTON_VARIANTS = {
  filled:
    'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-sm hover:shadow-md',
  tonal:
    'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]',
  outlined:
    'bg-transparent text-[var(--md-sys-color-primary)] border border-[var(--md-sys-color-outline)]',
  text: 'bg-transparent text-[var(--md-sys-color-primary)]',
};

const BUTTON_SIZES = {
  sm: 'min-h-[40px] px-4 py-2 text-xs gap-1.5',
  md: 'min-h-[44px] px-6 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-7 py-3 text-sm sm:text-base gap-2.5',
};

/**
 * Material 3 Expressive Pill Button with State Layer & Ink Ripple.
 */
export const M3Button = ({
  children,
  variant = 'filled',
  size = 'md',
  href,
  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  const { ripples, triggerRipple } = useM3Ripple();
  const baseClasses = `m3-state-layer inline-flex items-center justify-center rounded-full font-semibold tracking-[0.01em] select-none cursor-pointer transition-all duration-200 active:scale-[0.98] ${
    BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.filled
  } ${BUTTON_SIZES[size] || BUTTON_SIZES.md} ${className}`;

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="m3-ripple-circle"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onPointerDown={triggerRipple}
        onClick={onClick}
        className={baseClasses}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onPointerDown={triggerRipple}
      onClick={onClick}
      className={baseClasses}
      {...props}
    >
      {content}
    </button>
  );
};

/**
 * Material 3 Icon Button (44-48px accessible hit target) with State Layer & Ink Ripple.
 */
export const M3IconButton = ({
  children,
  href,
  variant = 'tonal',
  className = '',
  onClick,
  ariaLabel,
  title,
  ...props
}) => {
  const { ripples, triggerRipple } = useM3Ripple();
  const styles =
    variant === 'outlined'
      ? 'border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
      : 'bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)]';

  const classes = `m3-state-layer inline-flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-transform duration-200 active:scale-95 ${styles} ${className}`;

  const inner = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="m3-ripple-circle"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
      <span className="relative z-10 flex items-center justify-center">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        title={title}
        onPointerDown={triggerRipple}
        onClick={onClick}
        className={classes}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={title}
      onPointerDown={triggerRipple}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {inner}
    </button>
  );
};

/**
 * Material 3 Connected Segmented Button Group with shared layoutId indicator & checkmarks.
 */
export const M3SegmentedControl = ({
  options,
  value,
  onChange,
  layoutId = 'm3Segment',
  ariaLabel = 'View options',
}) => {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap sm:flex-nowrap items-center p-1 rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] gap-1 max-w-full"
    >
      {options.map((opt) => {
        const isSelected = value === opt.id;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={isSelected}
            onClick={() => onChange(opt.id)}
            className={`relative min-h-[40px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
              isSelected
                ? 'text-[var(--md-sys-color-on-secondary-container)]'
                : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
            }`}
          >
            {isSelected && (
              <Motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)] shadow-xs"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {isSelected && <CheckRoundedIcon sx={{ fontSize: 16 }} />}
              <span>{opt.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

/**
 * Material 3 Filter Chip with checkmark reveal on selection.
 */
export const M3FilterChip = ({ label, selected, onClick }) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`m3-state-layer min-h-[36px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all duration-200 ${
        selected
          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border border-transparent shadow-xs'
          : 'bg-transparent text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)] hover:border-[var(--md-sys-color-outline)] hover:text-[var(--md-sys-color-on-surface)]'
      }`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {selected && <CheckRoundedIcon sx={{ fontSize: 16 }} />}
        <span>{label}</span>
      </span>
    </button>
  );
};

/**
 * Material 3 Expressive Linear Progress Indicator (with track gap & trailing stop dot).
 * Uses GPU-composited scaleX instead of layout-triggering width animations.
 */
export const M3LinearProgress = ({ value, delay = 0, tone = 'primary' }) => {
  const clamped = Math.max(0, Math.min(100, value));
  const activeBg =
    tone === 'tertiary'
      ? 'bg-[var(--md-sys-color-tertiary)]'
      : 'bg-[var(--md-sys-color-primary)]';
  const trackBg =
    tone === 'tertiary'
      ? 'bg-[var(--md-sys-color-tertiary-container)]'
      : 'bg-[var(--md-sys-color-primary-container)]';

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className="relative flex items-center gap-1.5 w-full h-2.5"
    >
      {/* Active indicator segment */}
      <div className="relative h-full flex-1 flex items-center overflow-hidden rounded-full">
        <div
          className="h-full flex items-center"
          style={{ width: `${clamped}%` }}
        >
          <Motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.85,
              delay,
              ease: [0.05, 0.7, 0.1, 1],
            }}
            style={{ transformOrigin: 'left center' }}
            className={`w-full h-full rounded-full ${activeBg}`}
          />
        </div>

        {/* M3 4px gap + inactive track + trailing stop indicator */}
        {clamped < 100 && (
          <div className={`relative h-full flex-1 ml-1.5 rounded-full ${trackBg} flex items-center justify-end pr-0.5`}>
            <span className={`w-1 h-1 rounded-full ${activeBg}`} />
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Consistent Material 3 Section Header with tonal badge pill.
 */
export const M3SectionHeader = ({ eyebrow, title, subtitle, icon: Icon }) => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.05, 0.7, 0.1, 1] }}
        className="flex flex-col items-center"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]">
          {Icon && <Icon sx={{ fontSize: 14 }} />}
          <span>{eyebrow}</span>
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[var(--md-sys-color-on-surface)] mt-4 tracking-tight leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[var(--md-sys-color-on-surface-variant)] mt-3.5 text-sm sm:text-base max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </Motion.div>
    </div>
  );
};
