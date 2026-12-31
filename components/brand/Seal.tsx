import { cn } from "@/lib/utils";

export function Seal({
  className,
  children = "夜",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "jp inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-shu text-[19px] leading-none text-paper shadow-[inset_0_0_0_1.5px_var(--shu),inset_0_0_0_2.5px_color-mix(in_oklab,var(--paper)_55%,transparent)]",
        className
      )}
    >
      {children}
    </span>
  );
}
