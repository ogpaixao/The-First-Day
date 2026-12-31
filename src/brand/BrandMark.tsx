import type { SVGProps } from "react";

/** Marca vetorial independente: pode ser usada no app, splash screen e materiais. */
export default function BrandMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Marca Os Estagiários"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="1" y="1" width="46" height="46" rx="15" fill="currentColor" />
      <path d="M14 34V14.5C14 12.57 15.57 11 17.5 11H30" stroke="#B9F5D7" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M22 34V22.5C22 20.57 23.57 19 25.5 19H34" stroke="#B9F5D7" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M30 34V29.5C30 27.57 31.57 26 33.5 26H35" stroke="#F6C779" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="35" cy="13" r="2.3" fill="#F6C779" />
    </svg>
  );
}
