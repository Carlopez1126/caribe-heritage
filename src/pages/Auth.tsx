import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

const emailSchema = z.string().trim().email("Correo inválido").max(255);
const passwordSchema = z.string().min(6, "Mínimo 6 caracteres").max(72);
const nameSchema = z.string().trim().min(2, "Nombre demasiado corto").max(80);

type Mode = "login" | "signup" | "forgot";

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/", { replace: true });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "forgot") {
        emailSchema.parse(email);
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("Te enviamos un correo para restablecer tu contraseña");
        setMode("login");
      } else if (mode === "signup") {
        nameSchema.parse(fullName);
        emailSchema.parse(email);
        passwordSchema.parse(password);
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        toast.success("Cuenta creada. Revisa tu correo para confirmar.");
      } else {
        emailSchema.parse(email);
        passwordSchema.parse(password);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (remember) {
          localStorage.setItem("ch_remember_email", email);
        } else {
          localStorage.removeItem("ch_remember_email");
        }
        toast.success("Bienvenido de vuelta");
      }
    } catch (err: unknown) {
      const msg = err instanceof z.ZodError
        ? err.errors[0].message
        : err instanceof Error
        ? err.message
        : "Algo salió mal";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
  setLoading(true);

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin,
    },
  });

  if (error) {
    toast.error(error.message);
    setLoading(false);
  }
};

  useEffect(() => {
    const saved = localStorage.getItem("ch_remember_email");
    if (saved) setEmail(saved);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <nav className="flex items-center justify-between px-6 md:px-10 py-5">
        <Link to="/">
          <img src={logo} alt="Caribe Heritage" className="h-10" />
        </Link>
        <Link to="/" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground">
          ← Volver
        </Link>
      </nav>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <h1 className="text-5xl md:text-6xl font-display italic leading-none mb-3">
              {mode === "login" && "Ingresa"}
              {mode === "signup" && "Únete"}
              {mode === "forgot" && "Recupera"}
            </h1>
            <p className="text-muted-foreground text-sm tracking-wide">
              {mode === "login" && "Reanuda tu odisea por el Caribe."}
              {mode === "signup" && "Crea tu cuenta con correo y contraseña."}
              {mode === "forgot" && "Te enviaremos un enlace seguro."}
            </p>
          </div>

          {mode !== "forgot" && (
            <div className="grid grid-cols-2 gap-0 mb-8 border border-foreground/15 rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`py-3 text-xs uppercase tracking-widest transition-colors ${
                  mode === "login"
                    ? "bg-foreground text-background"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Ingresar
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`py-3 text-xs uppercase tracking-widest transition-colors ${
                  mode === "signup"
                    ? "bg-foreground text-background"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Registrarse con correo
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "signup" && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Nombre completo
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  maxLength={80}
                  className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-2 text-lg"
                  placeholder="Gabriel García"
                />
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={255}
                className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-2 text-lg"
                placeholder="tu@correo.com"
              />
            </div>

            {mode !== "forgot" && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  maxLength={72}
                  className="w-full bg-transparent border-b border-foreground/20 focus:border-accent outline-none py-2 text-lg"
                  placeholder="••••••••"
                />
              </div>
            )}

            {mode === "login" && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-accent"
                  />
                  Recordarme
                </label>
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-accent hover:underline"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background uppercase tracking-widest text-sm py-4 hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
            >
              {loading
                ? "Procesando..."
                : mode === "login"
                ? "Ingresar"
                : mode === "signup"
                ? "Crear cuenta"
                : "Enviar enlace"}
            </button>
          </form>

          {mode !== "forgot" && (
            <>
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-foreground/10" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">o</span>
                <div className="flex-1 h-px bg-foreground/10" />
              </div>

              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full border border-foreground/20 hover:border-foreground/50 transition-colors py-4 flex items-center justify-center gap-3 text-sm uppercase tracking-widest disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"/>
                </svg>
                Continuar con Google
              </button>
            </>
          )}

          <div className="mt-8 text-center text-sm text-muted-foreground">
            {mode === "login" && (
              <>
                ¿Aún no tienes cuenta?{" "}
                <button onClick={() => setMode("signup")} className="text-accent hover:underline">
                  Crea una
                </button>
              </>
            )}
            {mode === "signup" && (
              <>
                ¿Ya tienes cuenta?{" "}
                <button onClick={() => setMode("login")} className="text-accent hover:underline">
                  Ingresa
                </button>
              </>
            )}
            {mode === "forgot" && (
              <button onClick={() => setMode("login")} className="text-accent hover:underline">
                ← Volver a ingresar
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
