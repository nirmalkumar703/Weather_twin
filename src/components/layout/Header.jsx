import SearchBar from "../common/SearchBar";
import StatusBadge from "../common/StatusBadge";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between px-8 py-4 border-b border-white/10 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <h1 className="font-bold text-cyan-400 text-xl">
          ClimateTwin AI
        </h1>

        <StatusBadge />
      </div>

      <SearchBar />
    </header>
  );
}