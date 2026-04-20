import React from 'react';

interface FranchiseTokenProps {
  name: string;
  themeColor?: string;
  className?: string;
}

/** 
 * Small pill token for franchise names (e.g. filter tags)
 */
export const FranchiseToken: React.FC<FranchiseTokenProps> = ({ name, themeColor = 'var(--clr-primary)', className }) => {
  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-mono border ${className || ''}`}
      style={{ 
        borderColor: `color-mix(in srgb, ${themeColor} 20%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${themeColor} 10%, transparent)`,
        color: themeColor 
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
      {name}
    </span>
  );
};
