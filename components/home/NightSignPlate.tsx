export function NightSignPlate() {
  return (
    <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0b0d_0%,#111114_46%,#070708_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_68%_38%,rgba(241,237,228,0.14),rgba(10,10,11,0)_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_60%_at_16%_86%,rgba(194,69,45,0.13),rgba(10,10,11,0)_70%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <span className="night-orb absolute left-[58%] top-[8%] h-[34%] w-[24%] rounded-full bg-paper/[0.05] blur-3xl" />
        <span className="night-orb-alt absolute right-[8%] top-[16%] h-[16%] w-[10%] rounded-full bg-paper/[0.18] blur-xl" />
        <span className="night-orb absolute right-[20%] top-[58%] h-[10%] w-[7%] rounded-full bg-paper/[0.22] blur-md" />
        <span className="night-orb-alt absolute left-[46%] top-[64%] h-[9%] w-[6%] rounded-full bg-paper/[0.14] blur-lg" />
        <span className="night-orb absolute right-[30%] top-[34%] h-[6%] w-[4%] rounded-full border border-paper/25 bg-paper/10 blur-[2px]" />
        <span className="night-orb-alt absolute left-[30%] top-[22%] h-[8%] w-[6%] rounded-full bg-shu/25 blur-xl" />
        <span className="night-orb absolute left-[74%] top-[74%] h-[7%] w-[5%] rounded-full bg-paper/[0.12] blur-lg" />
      </div>

      <span
        aria-hidden="true"
        className="jp pointer-events-none absolute -left-[2%] top-1/2 -translate-y-1/2 select-none text-[26vw] leading-none text-paper/[0.05] sm:text-[19vw]"
      >
        夜
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.28em] text-paper/45 sm:inset-x-7 sm:top-6 sm:text-[10px]"
      >
        <span>YORU — 夜</span>
        <span className="hidden sm:inline">Tokyo · 35.6762° N</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[22%] h-px bg-gradient-to-r from-transparent via-paper/12 to-transparent"
      />

      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 sm:left-[63%] sm:top-[47%]">
        <div className="night-glow absolute -inset-10 rounded-full bg-paper/15 blur-3xl" />

        <div className="relative flex -rotate-[1.5deg] items-stretch gap-3 border border-ink/15 bg-gradient-to-b from-paper via-paper to-paper-2 px-4 py-4 text-ink shadow-[0_28px_70px_rgba(0,0,0,0.55),0_0_70px_rgba(241,237,228,0.16)] sm:gap-4 sm:px-5 sm:py-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 border border-ink/12"
          />
          <span className="jp text-[clamp(1.6rem,4.4vw,4rem)] leading-[0.95] tracking-[0.16em] [writing-mode:vertical-rl]">
            夜の灯
          </span>
          <div className="flex flex-col items-center justify-between border-l border-ink/15 pl-2 sm:pl-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-ink/65 [writing-mode:vertical-rl] sm:text-[9px]">
              Yoru no hi
            </span>
            <span className="h-6 w-px bg-ink/20 sm:h-8" />
            <span className="font-mono text-[7px] uppercase tracking-[0.24em] text-ink/45 [writing-mode:vertical-rl] sm:text-[8px]">
              Night lights
            </span>
          </div>
          <span className="absolute -bottom-3 -right-3 inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-shu text-sm leading-none text-paper shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:-bottom-4 sm:-right-4 sm:h-11 sm:w-11 sm:text-lg">
            <span className="jp -translate-y-[1px]">灯</span>
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-1/2 h-[10%] w-[22%] -translate-x-1/2 rounded-full bg-paper/10 blur-2xl sm:left-[63%]"
      />

      <span aria-hidden="true" className="plate-grain" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_45%,rgba(10,10,11,0)_55%,rgba(10,10,11,0.65)_100%)]"
      />
    </div>
  );
}
