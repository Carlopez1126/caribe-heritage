import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

const passwordSchema = z.string().min(6, "Mínimo 6 caracteres").max(72);

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      passwordSchema.parse(password);
      if (password !== confirm) {
        toast.error("Las contraseñas no coinciden");
        return;
      }
      setLoading(true);
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Contraseña actualizada");
      navigate("/", { replace: true });
    } catch (err: unknown) {
      const msg = err instanceof z.ZodError
        ? err.errors[0].message
        : err instanceof Error
        ? err.message
        : "Error";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6">
      <img src={logo} alt="Caribe Heritage" className="h-12 mb-10" />
      <div className="w-full max-w-md">
        <h1 className="text-4xl md:text-5xl font-display italic text-center mb-3">Nueva contraseña</h1>
        <p className="text-center text-muted-foreground mb-10 text-sm">
          {ready ? "Define una contraseña segura para tu cuenta." : "Validando enlace de recuperación..."}
        </p>
        {ready && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Nueva contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                maxLength={72}
                className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-2 text-lg"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Confirmar contraseña
              </label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                minLength={6}
                maxLength={72}
                className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-2 text-lg"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background uppercase tracking-widest text-sm py-4 hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
            >
              {loading ? "Guardando..." : "Actualizar"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
