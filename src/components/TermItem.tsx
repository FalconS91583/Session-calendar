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
        bg-black/20
        px-5
        py-4
        transition
        cursor-pointer
        hover:bg-black/30

${
  status === "passed"
    ? `
      opacity-50
      border-emerald-500/20
      bg-emerald-500/5
    `
    : status === "failed"
    ? `
      opacity-50
      border-red-500/20
      bg-red-500/5
    `
    : ""
}
      `}
    >

      <div className="flex items-center gap-3">

        <div
          className="
            w-3
            h-3
            rounded-full
            bg-gradient-to-r
            from-violet-400
            to-cyan-400
          "
        />

        <span
          className={`
            font-medium
            text-zinc-100

            ${
              status
                ? "line-through"
                : ""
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

            ${
  status === "passed"
    ? `
      text-emerald-300
      line-through
    `
    : status === "failed"
    ? `
      text-red-300
      line-through
    `
    : "text-white"
}
          `}
        >
          {value}
        </span>

{status === "passed" && (
  <span className="ml-3 text-emerald-400">
    ✓
  </span>
)}

{status === "failed" && (
  <span className="ml-3 text-red-400">
    ✕
  </span>
)}

      </div>

    </div>
  );
}