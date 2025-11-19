import { useState, useEffect } from "react";
import { Smartphone, Zap, Gauge, Bell } from "lucide-react";
import { sensors } from "../data/mockData";

function MobileView() {
  const [live, setLive] = useState(sensors);

  useEffect(() => {
    const interval = setInterval(() => {
      setLive(prev =>
        prev.map(s => ({
          ...s,
          voltage: +(s.voltage + (Math.random() * 2 - 1)).toFixed(1),
          current: +(s.current + (Math.random() * 3 - 1.5)).toFixed(1),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-white px-6 lg:ml-72 pt-20 pb-10">

      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Smartphone size={26} />
        Vista Móvil del Usuario
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        {live.slice(0, 6).map(s => (
          <div key={s.id} className="panel hover:scale-[1.03] transition">
            <h3 className="font-semibold text-lg mb-1">{s.name}</h3>

            <div className="flex justify-between items-center mt-4">
              <p className="text-sm text-slate-300 flex items-center gap-2">
                <Zap className="text-yellow-400" size={18}/>
                {s.voltage} V
              </p>

              <p className="text-sm text-slate-300 flex items-center gap-2">
                <Gauge className="text-blue-400" size={18}/>
                {s.current} A
              </p>
            </div>

            <div className="flex justify-end mt-4 text-slate-400 text-xs">
              Último: {new Date().toLocaleTimeString()}
            </div>
          </div>
        ))}

      </div>

      <div className="mt-10 panel">
        <h2 className="text-xl font-semibold flex items-center gap-3 mb-3">
          <Bell size={22} />
          Notificaciones recientes
        </h2>

        <p className="text-slate-400">No hay notificaciones nuevas.</p>
      </div>

    </div>
  );
}

export default MobileView;
