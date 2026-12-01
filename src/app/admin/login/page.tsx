"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "No se pudo iniciar sesión.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Error de conexión. Intentá nuevamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col justify-between p-5 sm:p-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5C5852] hover:text-[#1A1918] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Volver al sitio
        </Link>
      </div>

      <div className="mx-auto w-full max-w-md bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-8 sm:p-10">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C6D46] mb-3">
          <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
          Acceso privado
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1918]">
          HOTEL 3 REYES
        </h1>
        <p className="mt-2 text-sm text-[#5C5852]">
          Ingresá la contraseña de administración para gestionar habitaciones,
          tarifas, galería y datos de contacto.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs uppercase tracking-[0.15em] text-[#5C5852] mb-2"
            >
              Contraseña
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full min-h-[44px] px-3.5 bg-white border border-[#E2DDD5] rounded-sm text-sm text-[#1A1918] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>

          {error && (
            <p className="text-xs text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5] px-3 py-2 rounded-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[46px] bg-[#1B2A41] hover:bg-[#142033] disabled:opacity-60 text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors cursor-pointer"
          >
            {loading ? "Verificando..." : "Ingresar al panel"}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-[#78736A]">
        Configurá <code className="text-[#1A1918]">ADMIN_PASSWORD</code> en tus
        variables de entorno de Vercel para producción.
      </p>
    </div>
  );
}
