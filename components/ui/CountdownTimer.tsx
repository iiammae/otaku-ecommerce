import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';

interface CountdownTimerProps {
  targetDate: Date;
  className?: string;
}

/** 
 * Displays a ticking countdown timer (Days, Hours, Mins, Secs)
 */
export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, className }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const blockClass = "flex flex-col items-center justify-center glass-panel w-16 h-16 md:w-20 md:h-20 shrink-0";
  const numClass = "font-mono text-xl md:text-3xl font-bold text-primary drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]";
  const labelClass = "text-[10px] md:text-xs font-body text-muted uppercase tracking-wider mt-1";

  return (
    <div className={`flex gap-3 ${className || ''}`}>
      <div className={blockClass}>
        <span className={numClass}>{days.toString().padStart(2, '0')}</span>
        <span className={labelClass}>Days</span>
      </div>
      <div className={blockClass}>
        <span className={numClass}>{hours.toString().padStart(2, '0')}</span>
        <span className={labelClass}>Hrs</span>
      </div>
      <div className={blockClass}>
        <span className={numClass}>{minutes.toString().padStart(2, '0')}</span>
        <span className={labelClass}>Mins</span>
      </div>
      <div className={blockClass}>
        <span className={numClass}>{seconds.toString().padStart(2, '0')}</span>
        <span className={labelClass}>Secs</span>
      </div>
    </div>
  );
};
