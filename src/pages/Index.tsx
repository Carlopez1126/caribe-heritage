import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Calendar, Users, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero/hero-bg.jpg";
import hero1 from "@/assets/hero/hero1.jpg";
import hero2 from "@/assets/hero/hero2.jpg";
import hero3 from "@/assets/hero/hero3.jpg";
import hero4 from "@/assets/hero/hero4.jpg";
import hero5 from "@/assets/hero/hero5.jpg";
import cartagena from "@/assets/cartagena.jpg";
import santaMarta from "@/assets/santa-marta.jpg";
import mompox from "@/assets/mompox.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};
const heroImages = [
  heroBg,
  hero1,
  hero2,
  hero3,
  hero4,
  hero5,
];

const Index = () => {
  const [session, setSession] = useState<any>(null);
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => {
  const interval = setInterval(() => {
    setCurrentHero((prev) => (prev + 1) % heroImages.length);
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Sesión cerrada");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-10 py-5 mix-blend-difference">
        <img src={logo} alt="Caribe Heritage" className="h-10 brightness-0 invert" />
        <div className="hidden md:flex gap-10 text-sm font-medium tracking-widest uppercase text-white/90">
          <a href="/destinos" className="hover:text-accent transition-colors">Destinos</a>
          <a href="#experiencias" className="hover:text-accent transition-colors">Experiencias</a>
          <a href="/destinos" className="hover:text-accent transition-colors">Reservar</a>
        </div>
        {session ? (
          <button
            onClick={handleLogout}
            className="text-sm font-bold border-b border-white/40 pb-1 text-white uppercase tracking-widest cursor-pointer hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        ) : (
          <a href="/auth" className="text-sm font-bold border-b border-white/40 pb-1 text-white uppercase tracking-widest cursor-pointer hover:border-accent hover:text-accent transition-colors">
            Ingresar
          </a>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary">
          <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-gradient-to-br from-secondary via-primary to-destructive/20" />
          <img
            src={heroImages[currentHero]}
            className="w-full h-full object-cover scale-110 blur-[2px] opacity-60"
            alt="Caribe Colombiano"
            width={1920}
            height={1080}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-end gap-8">
            <motion.div
              initial="hidden"
              animate="visible"
              className="flex-1"
            >
              <motion.h1
                custom={0}
                variants={fadeUp}
                className="text-[12vw] md:text-[10vw] font-display italic leading-[0.85] tracking-tighter text-primary-foreground drop-shadow-2xl"
              >
                Realismo
                <br />
                <span className="not-italic font-black">Mágico</span>
              </motion.h1>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="visible"
              className="max-w-xs mb-8"
            >
              <motion.p
                custom={2}
                variants={fadeUp}
                className="text-primary-foreground/80 text-lg leading-relaxed font-light italic mb-6"
              >
                Una odisea sensorial bajo el sopor de la tarde, donde la historia respira en la piedra colonial, la finura de la filigrana y el secreto de tres ciudades eternas.
              </motion.p>
              <motion.a
                custom={3}
                variants={fadeUp}
                href="/destinos"
                className="inline-block px-8 py-4 bg-accent text-accent-foreground text-sm font-bold uppercase tracking-widest hover:bg-destructive hover:text-destructive-foreground transition-all duration-500 transform hover:-translate-y-1"
              >
                Reserva tu Pasaje
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Floating bloom overlay */}
        <div className="absolute -bottom-24 -right-24 w-1/2 aspect-square bg-destructive/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-primary-foreground/50 text-xs uppercase tracking-widest">Descubre</span>
          <ArrowDown className="text-accent animate-bounce w-5 h-5" />
        </motion.div>
      </section>

      {/* Destinations Section */}
      <section id="destinos" className="py-24 md:py-32 px-6 md:px-10 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-6xl font-display text-foreground max-w-md"
            >
              El <span className="italic font-light"> alma viva del Caribe colonial </span>
              
            </motion.h2>
            <p className="text-muted-foreground font-medium tracking-widest uppercase text-xs">
              Turismo Patrimonial Curado
            </p>
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-8">
            {/* Cartagena */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="col-span-12 md:col-span-7 group"
            >
              <div className="relative overflow-hidden aspect-video bg-secondary cursor-pointer">
                <img
                  src={cartagena}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  loading="lazy"
                  width={1200}
                  height={1500}
                  alt="Cartagena de Indias"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                  <p className="text-primary-foreground text-xs uppercase tracking-widest mb-2">
                    El Eco Amurallado
                  </p>
                  <h3 className="text-3xl md:text-4xl text-primary-foreground font-display italic">
                    Cartagena de Indias
                  </h3>
                </div>
              </div>
              <p className="mt-6 text-sm text-muted-foreground max-w-sm leading-relaxed">
                Hay lugares marcados por la gracia divina, donde las calles se recorren con el presentimiento de haber vuelto a nacer. Descubre el secreto mejor guardado del norte: un territorio de herencia colonial suspendido entre la inmensidad del mar Caribe y el espejismo de un río indomable. Un viaje que no es un destino, sino un estado del alma.
              </p>
            </motion.div>

            {/* Santa Marta */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="col-span-12 md:col-span-5 md:pt-20 group"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-accent cursor-pointer">
                <img
                  src={santaMarta}
                  className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700"
                  loading="lazy"
                  width={900}
                  height={1200}
                  alt="Santa Marta"
                />
                <div className="absolute top-8 left-8 text-primary-foreground">
                  <h3 className="text-3xl font-display">Santa Marta</h3>
                  <p className="text-xs uppercase tracking-widest mt-1">
                    De Cumbres al Mar
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Mompox */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-12 md:col-start-4 md:col-span-4 -mt-8 md:-mt-16 group z-20"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-accent cursor-pointer">
                <img
                  src={mompox}
                  className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  alt="Mompox"
                />
                <div className="absolute top-8 left-8 text-primary-foreground">
                  <h3 className="text-3xl font-display">Mompox</h3>
                  <p className="text-xs uppercase tracking-widest mt-1">
                    Joya de la Filigrana
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Quote */}
      <section className="bg-primary py-32 md:py-40 text-center px-6 md:px-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <p className="text-[20rem] md:text-[30rem] font-bold tracking-tighter text-primary-foreground whitespace-nowrap -translate-x-1/4 font-display">
            MACONDO
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <p className="text-destructive uppercase tracking-[0.4em] text-xs font-bold mb-8">
            Nuestra Filosofía
          </p>
          <blockquote className="text-3xl md:text-5xl lg:text-6xl font-display italic text-primary-foreground leading-tight">
            "Caminar por el Caribe es encallar en un espejismo eterno, un territorio donde la intensidad de la luz y el rigor de los siglos son tan desmesurados que la fantasía termina por convertirse en la única realidad posible."
          </blockquote>
          <div className="mt-12 h-px w-24 bg-accent mx-auto" />
        </motion.div>
      </section>

      {/* Booking Section */}
      <section id="reservar" className="bg-background py-20 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h4 className="text-7xl md:text-8xl font-display font-black tracking-tighter opacity-10 mb-8">
              HERITAGE
            </h4>
            <div className="space-y-4">
              <p className="text-2xl font-medium">Comienza Tu Narrativa</p>
              <p className="text-muted-foreground max-w-sm">
                Creamos experiencias privadas enfocadas en el patrimonio para
                quienes buscan el alma de la costa sobre la superficie del mar.
              </p>
            </div>

            {/* Quick booking form */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <MapPin className="w-4 h-4 text-accent" />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground block">Destino</span>
                  <span className="text-sm font-medium">Cartagena</span>
                </div>
              </div>
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <Calendar className="w-4 h-4 text-accent" />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground block">Fecha</span>
                  <span className="text-sm font-medium">Elige fecha</span>
                </div>
              </div>
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <Users className="w-4 h-4 text-accent" />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground block">Viajeros</span>
                  <span className="text-sm font-medium">2 adultos</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-end items-start md:items-end"
          >
            <div className="flex flex-col gap-6 w-full max-w-md">
              <input
                type="text"
                placeholder="¿A dónde quieres desaparecer?"
                className="bg-transparent border-b border-border py-4 focus:border-accent outline-none transition-colors italic text-lg placeholder:text-muted-foreground/50"
              />
              <a href="/destinos" className="w-fit px-12 py-5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors">
                Consultar Ahora
              </a>
            </div>
            <div className="mt-16 flex gap-8 text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
              <span className="cursor-pointer hover:text-foreground transition-colors">Instagram</span>
              <span className="cursor-pointer hover:text-foreground transition-colors">WhatsApp</span>
              <span className="cursor-pointer hover:text-foreground transition-colors">Contacto</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <img src={logo} alt="Caribe Heritage" className="h-8 opacity-60" />
          <p className="text-xs text-muted-foreground">
            © 2026 Caribe Heritage. Todos los derechos reservados. Turismo patrimonial del Caribe colombiano.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
