export default function KPICard({
    title,
    location,
    value,
  }) {
    return (
      <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 h-40 flex flex-col justify-between">
        
        <p className="text-xs text-slate-400 uppercase tracking-wider">
          {title}
        </p>
  
        <div>
          <h3 className="text-4xl font-semibold text-white mb-2">
            {value}
          </h3>
  
          <p className="text-lg text-slate-300">
            {location}
          </p>
        </div>
  
      </div>
    );
  }