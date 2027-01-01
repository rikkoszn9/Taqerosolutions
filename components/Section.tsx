import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";

export const buttonStyles = {
  primary:
    "inline-flex min-h-12 items-center justify-center rounded-lg text-center bg-volt px-4 font-medium sm:px-6 text-white transition-colors hover:bg-volt-deep",
  secondary:
    "inline-flex min-h-12 items-center justify-center rounded-lg text-center border border-[#4a4e5a] px-4 font-medium sm:px-6 text-white transition-colors hover:border-white hover:bg-white/5",
  light:
    "inline-flex min-h-12 items-center justify-center rounded-lg text-center bg-white px-4 font-medium sm:px-6 text-black transition-colors hover:bg-[#dfe6ff]",
};

export function Heading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.75rem]"
    >
      {children}
    </h2>
  );
}
