type Props = {
  lastUpdate: string;
};

export default function Header({
  lastUpdate,
}: Props) {
  return (
    <div className="mb-12">

      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>

          <h1
            className="
              text-6xl
              font-black
              tracking-tight
              text-white
            "
          >
            Magisterskie sesyjne cierpienie
          </h1>

          <p className="text-zinc-300 mt-4 text-xl font-medium">
            Synchronizacja z Google Sheets
          </p>

          <p className="text-zinc-400 text-sm mt-2 tracking-wide">
            Ostatnia aktualizacja:
            {" "}
            {lastUpdate || "..."}
          </p>

        </div>

        <div
          className="
            bg-emerald-500/10
            border
            border-emerald-500/20
            text-emerald-300
            px-4
            py-2
            rounded-2xl
          "
        >
          ● ONLINE
        </div>

      </div>

    </div>
  );
}