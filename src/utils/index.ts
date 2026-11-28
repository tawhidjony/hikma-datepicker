import clsx from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  prefix: "dp",
});

export const cn = (...props: (string | undefined | null | boolean)[]): string => {
  return twMerge(clsx(...props));
};
