import cartagena from "@/assets/cartagena.jpg";
import cartagena1 from "@/assets/cartagena1.jpg";
import cartagena2 from "@/assets/cartagena2.jpg";
import cartagena3 from "@/assets/cartagena3.jpg";
import cartagena4 from "@/assets/cartagena4.jpg";
import cartagena5 from "@/assets/cartagena5.jpg";

import santa from "@/assets/santa-marta.jpg";
import santamarta1 from "@/assets/santamarta1.jpg";
import santamarta2 from "@/assets/santamarta2.jpg";
import santamarta3 from "@/assets/santamarta3.jpg";
import santamarta4 from "@/assets/santamarta4.jpg";
import santamarta5 from "@/assets/santamarta5.jpg";

import mompox from "@/assets/mompox.jpg";
import mompox1 from "@/assets/mompox1.jpg";
import mompox2 from "@/assets/mompox2.jpg";
import mompox3 from "@/assets/mompox3.jpg";
import mompox4 from "@/assets/mompox4.jpg";
import mompox5 from "@/assets/mompox5.jpg";


export type Hotel = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  priceModifier: number;
};

export type Destination = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  nights: string;
  basePriceCOP: number;
  gallery: string[];
  hotels: Hotel[];
};

export const destinations: Destination[] = [
  {
    id: "cartagena",
    name: "Cartagena Histórica",
    tagline: "El Eco Amurallado",
    description:
      "Hospedaje en el centro histórico, tour guiado por las murallas y Castillo de San Felipe, pasadía en Isla Barú y traslados internos.",
    nights: "3 Días / 2 Noches",
    basePriceCOP: 1250000,

    gallery: [
      cartagena,
      cartagena1,
      cartagena2,
      cartagena3,
      cartagena4,
      cartagena5,
    ],

    hotels: [
      {
        id: "cart-1",
        name: "Casa San Agustín",
        category: "Boutique 5★ · Centro Histórico",
        description:
          "Casona colonial encalada con piscina en patio de buganvilias.",
        image: cartagena1,
        priceModifier: 1.4,
      },
      {
        id: "cart-2",
        name: "Sofitel Santa Clara",
        category: "Lujo 5★ · Convento del s. XVII",
        description:
          "Antiguo convento con claustros, spa y restaurante 1621.",
        image: cartagena2,
        priceModifier: 1.6,
      },
      {
        id: "cart-3",
        name: "Casa del Arzobispado",
        category: "Boutique 4★ · Plaza Santo Domingo",
        description:
          "Diseño republicano, terraza con vista a la catedral.",
        image: cartagena3,
        priceModifier: 1.0,
      },
      {
        id: "cart-4",
        name: "Hotel Capellán de Getsemaní",
        category: "Charme 3★ · Getsemaní",
        description:
          "Barrio bohemio, arte callejero y vida nocturna a pasos.",
        image: cartagena4,
        priceModifier: 0.85,
      },
    ],
  },
    {
    id: "santa-marta",
    name: "Santa Marta",
    tagline: "De Cumbres al Mar",
    description:
      "Alojamiento cerca a El Rodadero, caminata guiada y entrada al Parque Nacional Natural Tayrona (Cabo San Juan), y visita a la Quinta de San Pedro Alejandrino.",
    nights: "3 Días / 2 Noches",
    basePriceCOP: 1100000,

    gallery: [
      santa,
      santamarta1,
      santamarta2,
      santamarta3,
      santamarta4,
      santamarta5,
    ],

    hotels: [
      {
        id: "sm-1",
        name: "Hotel Casa Verde",
        category: "Boutique 4★ · Centro Histórico",
        description:
          "Patio tropical con piscina, a cuadras del malecón.",
        image: santamarta1,
        priceModifier: 1.0,
      },
      {
        id: "sm-2",
        name: "Tcherassi Hotel & Spa",
        category: "Lujo 5★ · Diseño de autor",
        description:
          "Pared verde viva diseñada por Silvia Tcherassi, spa.",
        image: santamarta2,
        priceModifier: 1.45,
      },
      {
        id: "sm-3",
        name: "Irotama Resort El Rodadero",
        category: "Resort 4★ · Frente al mar",
        description:
          "Playa privada, palmerales y experiencias familiares.",
        image: santamarta3,
        priceModifier: 1.2,
      },
      {
        id: "sm-4",
        name: "Ecohabs Tayrona",
        category: "Eco-lodge · Cañaveral",
        description:
          "Cabañas indígenas en el corazón del parque Tayrona.",
        image: santamarta4,
        priceModifier: 1.3,
      },
    ],
  },

  {
    id: "mompox",
    name: "Mompox Patrimonial",
    tagline: "Joya de la Filigrana",
    description:
      "Estadía en hotel boutique colonial, tour de la filigrana en talleres ancestrales, recorrido nocturno de mitos y leyendas, y paseo en lancha por la ciénaga de Pijiño.",
    nights: "3 Días / 2 Noches",
    basePriceCOP: 950000,

    gallery: [
      mompox,
      mompox1,
      mompox2,
      mompox3,
      mompox4,
      mompox5,
    ],

    hotels: [
      {
        id: "mp-1",
        name: "Bioma Boutique Hotel",
        category: "Boutique 4★ · Albarrada",
        description:
          "Casona republicana con patios verdes y piscina.",
        image: mompox1,
        priceModifier: 1.0,
      },
      {
        id: "mp-2",
        name: "Casa Amarilla",
        category: "Boutique 3★ · Junto al río",
        description:
          "Fachada amarilla colonial frente al río Magdalena.",
        image: mompox2,
        priceModifier: 0.9,
      },
      {
        id: "mp-3",
        name: "Portal de la Marquesa",
        category: "Histórico 4★ · Centro",
        description:
          "Antigua casa señorial restaurada con esmero.",
        image: mompox3,
        priceModifier: 1.1,
      },
      {
        id: "mp-4",
        name: "La Casa del Viajero",
        category: "Posada · Inmersiva",
        description:
          "Hospedaje familiar con cocina momposina típica.",
        image: mompox4,
        priceModifier: 0.8,
      },
    ],
  },
    {
    id: "gran-combo",
    name: "Gran Combo: Corazón del Caribe",
    tagline: "Todo Incluido · 3 ciudades",
    description:
      "Ruta integrada entre Cartagena, Santa Marta y Mompox. Incluye transporte, alojamiento, experiencias culturales, gastronomía y acompañamiento durante todo el recorrido.",
    nights: "8 Días / 7 Noches",
    basePriceCOP: 3100000,

    gallery: [
      cartagena,
      santa,
      mompox,
      cartagena5,
      santamarta5,
    ],

    hotels: [
      {
        id: "gc-1",
        name: "Ruta Esencial",
        category: "Categoría estándar 4★",
        description:
          "Hoteles boutique cuidadosamente seleccionados en cada ciudad.",
        image: cartagena2,
        priceModifier: 1.0,
      },
      {
        id: "gc-2",
        name: "Ruta Premium",
        category: "Categoría lujo 5★",
        description:
          "La mejor selección de hoteles de lujo durante todo el recorrido.",
        image: santamarta2,
        priceModifier: 1.5,
      },
      {
        id: "gc-3",
        name: "Ruta Auténtica",
        category: "Experiencia Cultural",
        description:
          "Hospedajes tradicionales para vivir la cultura del Caribe colombiano.",
        image: mompox2,
        priceModifier: 0.85,
      },
      {
        id: "gc-4",
        name: "Ruta Romántica",
        category: "Parejas · Spa incluido",
        description:
          "Suites exclusivas, cenas románticas y experiencias inolvidables.",
        image: cartagena4,
        priceModifier: 1.65,
      },
    ],
  },
];

export const formatCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n);