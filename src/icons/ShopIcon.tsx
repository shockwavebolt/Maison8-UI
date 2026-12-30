import type { SVGProps } from "react";

export function ShopIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <g clip-path="url(#clip0_1000_1569)">
        <path d="M9.939 0L9 4.971V6.069C9 7.135 8.067 8 7 8C5.933 8 5 7.135 5 6.068V4.971L7.996 0H9.939ZM6.887 0L4 4.971V6.069C4 7.135 3.067 8 2 8C0.933 8 0 7.135 0 6.068V4.971L4.874 0H6.887ZM24 6.068C24 7.135 23.067 8 22 8C20.933 8 20 7.067 20 6V4.902L17.113 0H19.127L24 4.971V6.068ZM14 4.9V5.998C14 7.064 13.067 8 12 8C10.933 8 10 7.067 10 6V4.902L11.047 0H12.952L14 4.9ZM16.004 0L18.997 5.002V6.1C18.998 7.167 18.067 8 17 8C15.933 8 15 7.067 15 6V4.902L14.061 0L16.004 0ZM21 12V22H3V12H21ZM23 10H1V24H23V10ZM17.75 18H6.25L4 21H20L17.75 18Z" />
      </g>
      <defs>
        <clipPath id="clip0_1000_1569">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
