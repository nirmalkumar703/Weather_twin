// import { Link } from "react-router-dom";

// export default function Sidebar() {
//   return (
//     <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-64px)] bg-slate-950 border-r border-white/10 p-6">
//       <h2 className="text-cyan-400 font-bold text-xl mb-8">
//         Control Center
//       </h2>

//       <div className="space-y-3">
//         <Link to="/dashboard/temp_c">
//           <button className="w-full text-left p-3 rounded-lg bg-cyan-500/20 text-cyan-400">
//             Temperature
//           </button>
//         </Link>

//         <Link to="/dashboard/precip_mm">
//           <button className="w-full text-left p-3 rounded-lg hover:bg-white/5">
//             Rainfall
//           </button>
//         </Link>

//         <Link to="/dashboard/wind_kph">
//           <button className="w-full text-left p-3 rounded-lg hover:bg-white/5">
//             Wind
//           </button>
//         </Link>
//       </div>
//     </aside>
//   );
// }


import { Link, useParams } from "react-router-dom";

export default function Sidebar() {
  const { layer } = useParams();

  const activeClass =
    "w-full text-left p-3 rounded-lg bg-cyan-500/20 text-cyan-400";

  const normalClass =
    "w-full text-left p-3 rounded-lg hover:bg-white/5";

  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-64px)] bg-slate-950 border-r border-white/10 p-6">
      <h2 className="text-cyan-400 font-bold text-xl mb-8">
        Control Center
      </h2>

      <div className="space-y-3">
        <Link to="/dashboard/temp_c">
          <button
            className={layer === "temp_c" ? activeClass : normalClass}
          >
            Temperature
          </button>
        </Link>

        <Link to="/dashboard/precip_mm">
          <button
            className={layer === "precip_mm" ? activeClass : normalClass}
          >
            Rainfall
          </button>
        </Link>

        <Link to="/dashboard/wind_kph">
          <button
            className={layer === "wind_kph" ? activeClass : normalClass}
          >
            Wind
          </button>
        </Link>
      </div>
    </aside>
  );
}