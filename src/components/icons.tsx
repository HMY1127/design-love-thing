// Extracted inline SVGs from https://pzpgctk7p1ea.site.creght.cn/
import type { SVGProps } from 'react';

/** Header ＋ crosshair icon */
export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="20" width="1" height="41" fill="currentColor" />
      <rect y="20" width="41" height="1" fill="currentColor" />
    </svg>
  );
}

/** Circled down-arrow used in section header labels */
export function CircleArrowDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" strokeWidth="1.5" viewBox="0 0 24 24" fill="none"
      xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 8V16M12 16L15.5 12.5M12 16L8.5 12.5"
        stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
        stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
