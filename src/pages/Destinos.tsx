import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MapPin, Moon, Sparkles } from "lucide-react";
import logo from "@/assets/logo.png";
import { destinations, formatCOP, type Hotel } from "@/data/destinations";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Destinos = () => {
  const navigate = useNavigate();
  const [destId, setDestId] = useState(destinations[0].id);
  const [hotelId, setHotelId] = useState<string>(destinations[0].hotels[0].id);
  const [photoIdx, setPhotoIdx] = useState(0);

  const destination = useMemo(
    () => destinations.find((d) => d.id === destId)!,
    [destId]
  );
  const hotel: Hotel = useMemo(
    () => destination.hotels.find((h) => h.id === hotelId) ?? destination.hotels[0],
    [destination, hotelId]
  );

  const total = Math.round(destination.basePriceCOP * hotel.priceModifier);

  const switchDest = (id: string) => {
    const d = destinations.find((x) => x.id === id)!;
    setDestId(id);
    setHotelId(d.hotels[0].id);
    setPhotoIdx(0);
  };

  const reservar = () => {
    navigate("/checkout", {
      state: {
        destinationId: destination.id,
        destinationName: destination.name,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelCategory: hotel.category,
        nights: destination.nights,
        totalCOP: total,
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-5 border-b border-border sticky top-0 z-40 bg-background/85 backdrop-blur">
        <Link to="/" className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4" /> Inicio
        </Link>
        <img src={logo} alt="Caribe Heritage" className="h-8" />
        <Link to="/auth" className="text-xs uppercase tracking-widest hover:text-accent transition-colors">
          Ingresar
        </Link>
      </nav>

      {/* Header */}
      <header className="px-6 md:px-10 pt-14 pb-10 max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.4em] text-accent font-bold mb-3">
          <Sparkles className="inline w-3 h-3 mr-2" /> Diseña tu viaje
        </p>
        <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95]">
          Elige tu <span className="not-italic font-black">ciudad</span> y tu
          <br /> <span className="text-accent">hotel</span> favorito.
        </h1>
      </header>

      {/* City tabs */}
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex gap-2 md:gap-3 flex-wrap border-b border-border pb-4">
          {destinations.map((d) => {
            const active = d.id === destId;
            return (
              <button
                key={d.id}
                onClick={() => switchDest(d.id)}
                className={`px-5 py-3 text-xs uppercase tracking-widest font-bold transition-all rounded-full border ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {d.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        <motion.section
          key={destination.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45 }}
          className="px-6 md:px-10 py-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10"
        >
          {/* Gallery + info */}
          <div className="lg:col-span-3 space-y-6">
            <Carousel
  opts={{
    loop: true,
    align: "start",
  }}
  className="w-full"
>
  <CarouselContent>
    {destination.gallery.map((img, index) => (
      <CarouselItem key={index}>
        <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-xl">
          <img
            src={img}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-yellow-400 uppercase text-xs tracking-[0.3em]">
              {destination.tagline}
            </p>

            <h2 className="text-4xl text-white font-bold">
              {destination.name}
            </h2>
          </div>
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>

  <CarouselPrevious />
  <CarouselNext />
</Carousel>
              
            <div className="grid grid-cols-5 gap-2 md:gap-3">
              {destination.gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setPhotoIdx(i)}
                  className={`relative aspect-square overflow-hidden border-2 transition-all ${
                    i === photoIdx ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {destination.description}
            </p>
            <div className="flex flex-wrap gap-6 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-2"><Moon className="w-3.5 h-3.5 text-accent" /> {destination.nights}</span>
              <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-accent" /> Costa Caribe, Colombia</span>
            </div>
          </div>

          {/* Hotels + reserve */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-muted-foreground">
                Elige tu hotel
              </h3>
              <span className="text-[10px] uppercase tracking-widest text-accent">
                {destination.hotels.length} opciones
              </span>
            </div>

            <div className="space-y-3">
              {destination.hotels.map((h) => {
                const selected = h.id === hotelId;
                const price = Math.round(destination.basePriceCOP * h.priceModifier);
                return (
                  <motion.button
  key={h.id}
  type="button"
  onClick={() => setHotelId(h.id)}
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className={`w-full rounded-2xl overflow-hidden border bg-white shadow-md transition-all ${
    selected
      ? "border-blue-600 ring-2 ring-blue-300"
      : "border-gray-200 hover:shadow-xl"
  }`}
>
  <div className="flex">
    <img
      src={h.image}
      alt={h.name}
      className="w-40 h-40 object-cover"
    />

    <div className="flex-1 p-4 text-left">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold">{h.name}</h3>

          <p className="text-sm text-gray-500 mt-1">
            {h.category}
          </p>
        </div>

        {selected && (
          <div className="bg-green-600 text-white rounded-full p-2">
            <Check className="w-5 h-5" />
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm mt-3">
        {h.description}
      </p>

      <div className="flex justify-between items-end mt-5">
        <div>
          <p className="text-xs text-gray-500">
            Precio por paquete
          </p>

          <h2 className="text-2xl font-bold text-blue-700">
            {formatCOP(price)}
          </h2>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold"
        >
          Seleccionar
        </button>
      </div>
    </div>
  </div>
</motion.button>
                );
              })}
            </div>

            <div className="bg-primary text-primary-foreground p-6 md:p-7 mt-4">
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Total estimado</span>
                <span className="text-[10px] uppercase tracking-widest opacity-70">2 personas</span>
              </div>
              <div className="text-3xl font-display mb-1">{formatCOP(total)}</div>
              <p className="text-xs opacity-70 mb-5">
                {destination.nights} · {hotel.name}
              </p>
              <button
                onClick={reservar}
                className="w-full px-6 py-4 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest hover:bg-destructive hover:text-destructive-foreground transition-all flex items-center justify-center gap-2 group"
              >
                Reservar ahora
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
};

export default Destinos;
