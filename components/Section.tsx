import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";

export const buttonStyles = {
  primary:
    "press inline-flex min-h-12 items-center justify-center rounded-full text-center bg-volt px-4 font-medium sm:px-6 text-white transition-colors hover:bg-volt-deep",
  secondary:
    "press inline-flex min-h-12 items-center justify-center rounded-full text-center border border-[#4a4e5a] px-4 font-medium sm:px-6 text-white transition-colors hover:border-white hover:bg-white/5",
  light:
    "press inline-flex min-h-12 items-center justify-center rounded-full text-center bg-white px-4 font-medium sm:px-6 text-black transition-colors hover:bg-[#dfe6ff]",
};

export function Heading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="text-[clamp(2.4rem,10vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
    >
      {children}
    </h2>
  );
}
