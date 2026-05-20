type Props = {
  value: string;
  onChange: (
    value: string
  ) => void;
};

export default function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <div
      className="
        sticky
        top-4
        z-20
        mb-10
      "
    >
      <div
        className="
          group
          backdrop-blur-2xl
          bg-white/[0.04]
          border
          border-white/10
          rounded-3xl
          p-3
          shadow-2xl
          transition-all
          duration-300
          hover:bg-slate-700/20
          focus-within:border-cyan-400/40
        "
      >
        <input
          type="text"
          placeholder="Szukaj przedmiotu..."
          value={value}
          onChange={(e) =>
            onChange(
              e.target.value
            )
          }
          className="
            w-full
            bg-transparent
            px-4
            py-4
            text-lg
            text-white
            outline-none
            placeholder:text-zinc-500
          "
        />
      </div>
    </div>
  );
}