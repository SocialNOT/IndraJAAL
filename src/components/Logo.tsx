import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
      className={cn("fill-current", props.className)}
    >
      <path d="M228 128a100 100 0 1 1-145.41-89.15a12 12 0 0 1 13.9-3.23l12.78 6.39a12 12 0 0 1 6.3 12.35A52 52 0 1 0 128 76a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12 100.11 100.11 0 0 1-20 60Z" />
    </svg>
  );
}
