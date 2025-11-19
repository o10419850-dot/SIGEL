import { useState, useEffect } from "react";
import { Zap, ThermometerSun, Activity, AlertTriangle, MapPin } from "lucide-react";
import MapView from "../components/MapView";
import { sensors, alerts } from "../data/mockData";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement
} from "chart.js";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement
);

function Dashboard() {
  const [liveSensors, setLiveSensors] = useState(sensors);
  const [liveAlerts, setLiveAlerts] = useState(alerts);

  // Sensores actualizando cada 5 s
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveSensors(prev =>
        prev.map(s => ({
          ...s,
          voltage: +(s.voltage + (Math.random() * 2 - 1)).toFixed(1),
          current: +(s.current + (Math.random() * 3 - 1.5)).toFixed(1),
          temperature: +(s.temperature + (Math.random() * 0.8 - 0.4)).toFixed(1),
          lastUpdate: new Date().toISOString()
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Alertas cada 10 s
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveAlerts(prev => {
        if (Math.random() < 0.3) {
          return [
            {
              id: prev.length + 1,
              type: ["warning", "critical", "info"][Math.floor(Math.random() * 3)],
              title: "Alerta automática",
              description: "Evento generado por el simulador IoT.",
              location: "Sistema",
              timestamp: new Date().toISOString(),
              resolved: false
            },
            ...prev
          ];
        }
        return prev;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const voltageData = {
    labels: liveSensors.slice(0, 8).map(s => s.name),
    datasets: [
      {
        label: "Voltaje (V)",
        data: liveSensors.slice(0, 8).map(s => s.voltage),
        borderWidth: 2,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.15)",
      }
    ]
  };

  const currentData = {
    labels: liveSensors.slice(0, 8).map(s => s.name),
    datasets: [
      {
        label: "Corriente (A)",
        data: liveSensors.slice(0, 8).map(s => s.current),
        backgroundColor: "rgba(99,102,241,0.6)"
      }
    ]
  };

  const recentAlerts = liveAlerts.filter(a => !a.resolved).slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#141a2e] px-4">
      {/* TÍTULO */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-blue-300 text-glow mb-2">
          Panel del Operador
        </h1>
        <p className="text-slate-400 mt-1">
          Monitoreo en tiempo real de la red eléctrica.
        </p>
      </header>

      {/* CARDS KPI */}
      <section className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 mx-auto">
        <KpiCard
          icon={<Zap size={40} className="text-yellow-300" />}
          title="Voltaje promedio"
          value={`${(
            liveSensors.reduce((a, s) => a + s.voltage, 0) / liveSensors.length
          ).toFixed(1)} V`}
          gradient="from-yellow-500/20 to-yellow-700/20"
        />
        <KpiCard
          icon={<Activity size={40} className="text-green-300" />}
          title="Corriente promedio"
          value={`${(
            liveSensors.reduce((a, s) => a + s.current, 0) / liveSensors.length
          ).toFixed(1)} A`}
          gradient="from-green-500/20 to-green-700/20"
        />
        <KpiCard
          icon={<ThermometerSun size={40} className="text-red-300" />}
          title="Temperatura promedio"
          value={`${(
            liveSensors.reduce((a, s) => a + s.temperature, 0) / liveSensors.length
          ).toFixed(1)} °C`}
          gradient="from-red-500/20 to-red-700/20"
        />
      </section>

      {/* MAPA + ALERTAS */}
      <section className="w-full max-w-5xl grid grid-cols-1 xl:grid-cols-3 gap-8 mx-auto">
        {/* MAPA */}
        <div className="panel xl:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-blue-300">
            <MapPin size={22} />
            Mapa de Sensores
          </h2>
          {/* Contenedor con alto fijo y overflow */}
          <div style={{ height: "400px", borderRadius: "16px", overflow: "hidden" }} className="border border-slate-700 mb-4 w-full">
            <MapView sensors={liveSensors} />
          </div>
        </div>
        {/* ALERTAS */}
        <div className="panel">
          <h2 className="text-xl font-semibold mb-4 text-red-300 flex items-center gap-2">
            <AlertTriangle size={22} />
            Alertas Activas
          </h2>
          <div className="space-y-4">
            {recentAlerts.length === 0 && (
              <p className="text-slate-500">No hay alertas activas.</p>
            )}
            {recentAlerts.map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </section>

      {/* GRÁFICAS */}
      <section className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 mx-auto">
        <div className="panel">
          <h2 className="text-xl font-semibold mb-4 text-blue-200">
            Voltaje por Sensor
          </h2>
          <Line data={voltageData} />
        </div>
        <div className="panel">
          <h2 className="text-xl font-semibold mb-4 text-blue-200">
            Corriente por Sensor
          </h2>
          <Bar data={currentData} />
        </div>
      </section>
    </div>
  );
}

/* COMPONENTES REUTILIZABLES */

function KpiCard({ icon, title, value, gradient }) {
  return (
    <div
      className={`
        bg-gradient-to-br ${gradient}
        p-6 rounded-2xl border border-slate-800 shadow-lg flex items-center gap-4
        card-hover transition-all
      `}
    >
      <div className="p-3 bg-slate-800/60 rounded-xl shadow-inner">{icon}</div>
      <div>
        <p className="text-sm text-slate-300">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
    </div>
  );
}

function AlertCard({ alert }) {
  return (
    <div
      className={`
        p-4 rounded-xl border-l-4 shadow
        ${
          alert.type === "critical"
            ? "border-red-500 bg-red-900/20"
            : alert.type === "warning"
            ? "border-yellow-500 bg-yellow-900/20"
            : "border-blue-500 bg-blue-900/20"
        }
      `}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle size={20} className="text-yellow-300" />
        <div>
          <p className="font-semibold">{alert.title}</p>
          <p className="text-sm text-slate-300">{alert.description}</p>
          <span className="text-xs text-slate-500">
            {new Date(alert.timestamp).toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
