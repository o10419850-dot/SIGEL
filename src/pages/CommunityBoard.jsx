import { Users, Sun, Gauge, Zap } from "lucide-react";
import { statistics } from "../data/mockData";

function CommunityBoard() {
  return (
    <div className="text-white px-6 lg:ml-72 pt-20 pb-10">

      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Users size={32} />
        Tablero Comunitario
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">

        <div className="panel text-center">
          <Zap size={40} className="mx-auto text-yellow-400 mb-2"/>
          <p className="text-sm text-slate-400">Voltaje Promedio</p>
          <h3 className="text-2xl font-bold">{statistics.averageVoltage} V</h3>
        </div>

        <div className="panel text-center">
          <Gauge size={40} className="mx-auto text-blue-400 mb-2"/>
          <p className="text-sm text-slate-400">Consumo Total</p>
          <h3 className="text-2xl font-bold">{statistics.totalConsumption} kWh</h3>
        </div>

        <div className="panel text-center">
          <Sun size={40} className="mx-auto text-orange-400 mb-2"/>
          <p className="text-sm text-slate-400">Energía Solar</p>
          <h3 className="text-2xl font-bold">{statistics.solarProduction} kW</h3>
        </div>

      </div>

      <div className="panel">
        <h2 className="text-xl font-semibold mb-4">Información comunitaria</h2>
        <p className="text-slate-300 leading-relaxed">
          Este tablero permite a todos los habitantes del corregimiento de Zárate
          visualizar el estado general del sistema eléctrico local. La energía
          solar está en crecimiento y el consumo se mantiene estable.
        </p>
      </div>

    </div>
  );
}

export default CommunityBoard;
