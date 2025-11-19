import { useState } from "react";
import { Lock, User } from "lucide-react";

function LoginPage({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.trim() !== "" && pass.trim() !== "") onLogin();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-1000 text-white px-6">
      <div className="panel w-full max-w-md text-center fade-in">
        {/* Título centrado y con espacio */}
        <h1 className="text-3xl font-extrabold mb-2 text-glow text-center">SIGEL</h1>
        {/* Subtítulo más separado */}
        <p className="text-lg text-slate-400 mb-8 text-center">Acceso al sistema</p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
            <User size={20} className="text-blue-400" />
            <input
              className="bg-transparent flex-1 outline-none text-white"
              type="text"
              placeholder="Usuario"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
            <Lock size={20} className="text-blue-400" />
            <input
              className="bg-transparent flex-1 outline-none text-white"
              type="password"
              placeholder="Contraseña"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>
          {/* Botón más amplio y separado */}
          <button
            className="w-full py-4 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold shadow-lg text-lg mt-2 mb-2"
            type="submit"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
