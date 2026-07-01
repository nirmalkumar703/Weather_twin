export default function GlassCard({
    title,
    children,
  }) {
    return (
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl mb-6">
        <h3 className="mb-4 text-cyan-400 font-semibold">
          {title}
        </h3>
  
        {children}
      </div>
    );
  }