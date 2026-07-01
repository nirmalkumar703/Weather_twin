export default function StatusBadge() {
    return (
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5">
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <span className="text-xs">
          Live Telemetry Active
        </span>
      </div>
    );
  }