import { AlertTriangle, Zap, Gauge, Users } from "lucide-react";
import { alerts, statistics } from "../data/mockData";

function HomePage() {
  const activeAlerts = alerts.filter(a => !a.resolved).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#141a2e]"> {/* Fondo y centrado completo */}
      <div className="w-full max-w-5xl text-white px-6 pt-10 pb-10 mx-auto"> {/* Contenedor máximo y centrado */}
        {/* ENCABEZADO */}
        <div className="mb-10 fade-in text-center">
          <h1 className="text-3xl font-bold text-glow">Bienvenido a SIGEL</h1>
          <p className="text-slate-300 mt-1 max-w-2xl mx-auto">
            Centro de monitoreo eléctrico del corregimiento de Zárate – Magdalena.
          </p>
        </div>
        {/* TARJETAS KPI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Voltaje Promedio */}
          <div className="panel flex items-center gap-4 justify-center">
            <Zap size={40} className="text-yellow-400" />
            <div>
              <p className="text-sm text-slate-300">Voltaje promedio</p>
              <h3 className="text-2xl font-bold">{statistics.averageVoltage} V</h3>
            </div>
          </div>
          {/* Consumo total */}
          <div className="panel flex items-center gap-4 justify-center">
            <Gauge size={40} className="text-blue-400" />
            <div>
              <p className="text-sm text-slate-300">Consumo total (24h)</p>
              <h3 className="text-2xl font-bold">{statistics.totalConsumption} kWh</h3>
            </div>
          </div>
          {/* Usuarios activos */}
          <div className="panel flex items-center gap-4 justify-center">
            <Users size={40} className="text-green-400" />
            <div>
              <p className="text-sm text-slate-300">Usuarios activos</p>
              <h3 className="text-2xl font-bold">{statistics.activeUsers}</h3>
            </div>
          </div>
        </div>

        {/* PANEL PRINCIPAL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ESTADO DE LA RED */}
          <div className="panel lg:col-span-2 fade-in">
            <h2 className="text-xl font-semibold mb-4">Estado general de la red</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="panel text-center">
                <p className="text-sm text-slate-400">Sensores activos</p>
                <h3 className="text-xl font-bold">{statistics.activeSensors}</h3>
              </div>
              <div className="panel text-center">
                <p className="text-sm text-slate-400">Interrupciones</p>
                <h3 className="text-xl font-bold">{statistics.interruptions}</h3>
              </div>
              <div className="panel text-center">
                <p className="text-sm text-slate-400">Energía solar</p>
                <h3 className="text-xl font-bold">{statistics.solarProduction} kW</h3>
              </div>
              <div className="panel text-center">
                <p className="text-sm text-slate-400">Uptime</p>
                <h3 className="text-xl font-bold">{statistics.uptime}%</h3>
              </div>
            </div>
          </div>

          {/* ALERTAS RECIENTES */}
          <div className="panel fade-in">
            <h2 className="text-xl font-semibold mb-4">Alertas recientes</h2>
            <div className="space-y-4">
              {activeAlerts.map(alert => (
                <div
                  key={alert.id}
                  className={`
                    p-4 rounded-lg border-l-4 
                    ${alert.type === "critical" ? "border-red-500 bg-red-900/20" : ""}
                    ${alert.type === "warning" ? "border-yellow-500 bg-yellow-900/20" : ""}
                    ${alert.type === "info" ? "border-blue-500 bg-blue-900/20" : ""}
                    transition-all hover:scale-[1.02]
                  `}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="text-yellow-300" />
                    <div>
                      <p className="font-semibold">{alert.title}</p>
                      <p className="text-sm text-slate-300">{alert.description}</p>
                      <span className="text-xs text-slate-500">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
