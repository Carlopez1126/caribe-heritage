import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CreditCard, Lock, CheckCircle2, ArrowLeft, Calendar, Users, MapPin, Hotel as HotelIcon } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import { formatCOP } from "@/data/destinations";
import emailjs from "@emailjs/browser";

const formatCard = (v: string) =>
  v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

type CheckoutState = {
  destinationName?: string;
  hotelName?: string;
  hotelCategory?: string;
  nights?: string;
  totalCOP?: number;
};

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as CheckoutState | null) ?? {};

  const destinationName = state.destinationName ?? "Cartagena Histórica";
  const hotelName = state.hotelName ?? "Casa del Arzobispado";
  const hotelCategory = state.hotelCategory ?? "Boutique · Centro";
  const nights = state.nights ?? "3 Días / 2 Noches";
  const subtotal = state.totalCOP ?? 1250000;
  const taxes = Math.round(subtotal * 0.05);
  const services = Math.round(subtotal * 0.03);
  const total = subtotal + taxes + services;

  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    card: "",
    expiry: "",
    cvv: "",
  });

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (
    form.card.replace(/\s/g, "").length < 16 ||
    form.expiry.length < 5 ||
    form.cvv.length < 3
  ) {
    toast.error("Completa todos los datos de la tarjeta");
    return;
  }

  setProcessing(true);

  try {
    await emailjs.send(
      "service_a2vujca",
      "template_9g0e9at",
      {
        nombre: form.name,
        email: form.email,
        destino: destinationName,
        hotel: hotelName,
        total: formatCOP(total),
      },
      "dfPoI5gCx4QkVVc-a"
    );

    setSuccess(true);
    toast.success("¡Reserva confirmada! Revisa tu correo.");

  } catch (error: any) {
  console.error("ERROR EMAILJS:", error);

  if (error.text) {
    console.error("DETALLE:", error.text);
  }

  toast.error("No fue posible enviar el correo.");
}

  setProcessing(false);
};
  return (
    <div className="min-h-screen bg-background">
      <nav className="flex justify-between items-center px-6 md:px-10 py-5 border-b border-border">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver
        </button>
        <img src={logo} alt="Caribe Heritage" className="h-8" />
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="w-3 h-3" /> Pago seguro
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-5 gap-12">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 space-y-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-3">Simulación</p>
            <h1 className="text-4xl md:text-5xl font-display italic">Finalizar tu reserva</h1>
            <p className="text-muted-foreground mt-3 text-sm">
              Esta es una pasarela de demostración. No se procesará ningún cobro real.
            </p>
          </div>

          <div className="space-y-5">
            <h2 className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Datos del viajero</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                required
                placeholder="Nombre completo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-transparent border-b border-border py-3 outline-none focus:border-accent transition-colors"
              />
              <input
                required
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-transparent border-b border-border py-3 outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-xs uppercase tracking-widest font-bold text-muted-foreground flex items-center gap-2">
              <CreditCard className="w-4 h-4" /> Datos de tarjeta
            </h2>
            <input
              required
              placeholder="1234 5678 9012 3456"
              value={form.card}
              onChange={(e) => setForm({ ...form, card: formatCard(e.target.value) })}
              className="w-full bg-transparent border-b border-border py-3 outline-none focus:border-accent transition-colors tracking-widest"
            />
            <div className="grid grid-cols-2 gap-5">
              <input
                required
                placeholder="MM/AA"
                value={form.expiry}
                onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })}
                className="bg-transparent border-b border-border py-3 outline-none focus:border-accent transition-colors"
              />
              <input
                required
                placeholder="CVV"
                maxLength={4}
                value={form.cvv}
                onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "") })}
                className="bg-transparent border-b border-border py-3 outline-none focus:border-accent transition-colors"
              />
            </div>
            <p className="text-[10px] text-muted-foreground italic">
              Usa cualquier número, p. ej. 4242 4242 4242 4242.
            </p>
          </div>

          <button
            type="submit"
            disabled={processing}
            className="w-full px-10 py-5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-60 disabled:cursor-wait"
          >
            {processing ? "Procesando pago..." : `Pagar ${formatCOP(total)}`}
          </button>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="bg-primary text-primary-foreground p-8 md:p-10 sticky top-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-2">Tu odisea</p>
            <h3 className="text-3xl font-display italic mb-8">{destinationName}</h3>

            <div className="space-y-4 text-sm border-y border-primary-foreground/10 py-6">
              <div className="flex items-center gap-3">
                <HotelIcon className="w-4 h-4 text-accent" />
                <div>
                  <div>{hotelName}</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">{hotelCategory}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{nights}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-accent" />
                <span>2 adultos</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Costa Caribe, Colombia</span>
              </div>
            </div>

            <div className="space-y-3 py-6 text-sm">
              <div className="flex justify-between"><span className="opacity-70">Paquete base</span><span>{formatCOP(subtotal)}</span></div>
              <div className="flex justify-between"><span className="opacity-70">Servicios curados</span><span>{formatCOP(services)}</span></div>
              <div className="flex justify-between"><span className="opacity-70">Impuestos</span><span>{formatCOP(taxes)}</span></div>
            </div>

            <div className="flex justify-between items-baseline border-t border-primary-foreground/10 pt-6">
              <span className="text-xs uppercase tracking-widest">Total</span>
              <span className="text-3xl font-display">{formatCOP(total)}</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
};

export default Checkout;
