import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Smartphone, Users, LogOut, Home } from "lucide-react";

function Navigation({ onLogout }) {
  const location = useLocation();

  const menuItems = [
    { name: "Inicio", path: "/", icon: <Home size={20} /> },
    { name: "Dashboard Operador", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Vista Móvil Usuario", path: "/mobile", icon: <Smartphone size={20} /> },
    { name: "Tablero Comunitario", path: "/community", icon: <Users size={20} /> },
  ];

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-slate-800 border-r border-slate-700 text-white flex flex-col shadow-xl z-50">

      {/* LOGO */}
      <div className="p-6 text-center border-b border-slate-700">
        <h1 className="text-2xl font-bold tracking-wider">SIGEL</h1>
        <p className="text-xs text-slate-300">Sistema Integral de Gestión Eléctrica Local</p>
      </div>

      {/* MENÚ */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all 
              ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-700"}
              `}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* BOTÓN DE SALIDA */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 
          text-white py-2 rounded-lg transition"
        >
          <LogOut size={18} />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

export default Navigation;
