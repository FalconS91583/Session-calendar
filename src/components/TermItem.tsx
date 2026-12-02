type Props = {
  label: string;
  value?: string;
status?:
  | "passed"
  | "failed";

onLeftClick: () => void;
onRightClick: () => void;
};

export default function TermItem({
  label,
  value,
status,
onLeftClick,
onRightClick,
}: Props) {
  return (
    <div
onClick={onLeftClick}
onContextMenu={(e) => {
  e.preventDefault();
  onRightClick();
}}
      className={`
        flex
        items-center
        justify-between
        gap-4
        rounded-2xl
        border
        border-white/5
        bg-white/[0.03]
        px-5
        py-4
        transition-all
        duration-300
        cursor-pointer
        hover:bg-white/[0.07]
        hover:border-white/10
        hover:translate-x-1

${
  status === "passed"
    ? `
      border-emerald-500/30
      bg-emerald-500/[0.08]
    `
    : status === "failed"
    ? `
      border-red-500/30
      bg-red-500/[0.08]
    `
    : ""
}
      `}
    >

      <div className="flex items-center gap-3">

        <div
          className={`
            w-3
            h-3
            rounded-full
            ${status === 'passed' ? 'bg-emerald-400' : status === 'failed' ? 'bg-red-400' : 'bg-gradient-to-r from-violet-400 to-cyan-400'}
            shadow-[0_0_10px_rgba(255,255,255,0.1)]
          `}
        />

        <span
          className={`
            font-medium
            transition-all

            ${
              status === "passed"
                ? "text-emerald-300/70 line-through"
                : status === "failed"
                ? "text-red-300/70 line-through"
                : "text-zinc-100"
            }
          `}
        >
          {label}
        </span>

      </div>

      <div className="flex items-center">

        <span
          className={`
            text-right
            font-medium
            transition-all

            ${
  status === "passed"
    ? `
      text-emerald-400/60
      line-through
    `
    : status === "failed"
    ? `
      text-red-400/60
      line-through
    `
    : "text-white"
}
          `}
        >
          {value}
        </span>

{status === "passed" && (
  <div className="ml-3 p-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
    <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  </div>
)}

{status === "failed" && (
  <div className="ml-3 p-1 rounded-full bg-red-500/20 border border-red-500/30">
    <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
    </svg>
  </div>
)}

      </div>

    </div>
  );
}