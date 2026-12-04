/**
 * Todo el contenido de la landing vive aquí.
 * Edita textos, fechas y links en este archivo sin tocar los componentes.
 * Lo marcado con TODO falta confirmarlo o reemplazarlo.
 */
import type { IconName } from "@/components/icons";

export const site = {
  name: "Young & Rich",
  /** Dominio público. Se usa para las URLs absolutas de la portada (WhatsApp, redes). */
  url: "https://young-rich.edenstudio.dev",
  price: "$97",
  capacity: 50,
  startLabel: "4 de enero",
  // TODO: confirmar año y zona horaria (se asume El Salvador, UTC-6).
  startISO: "2027-01-04T19:45:00-06:00",
  days: "Lunes y jueves",
  time: "7:45 pm",
  links: {
    // TODO: reemplazar por el link real de pago.
    checkout: "#",
    // TODO: reemplazar por el link de WhatsApp (https://wa.me/<número>).
    whatsapp: "#",
  },
};

export const topics = [
  "Acciones",
  "Criptomonedas",
  "Trading",
  "Negocios desde 0",
  "Mentalidad",
  "Pagos cripto",
];

export type ClassItem = {
  n: string;
  // TODO: fechas calculadas a partir del 4 de enero (lunes y jueves, una clase por sesión). Confirmar.
  date: string;
  dateTime: string;
  title: string;
  tag: string;
  icon: IconName;
};

export const classes: ClassItem[] = [
  { n: "01", date: "Lun 04 Ene", dateTime: "2027-01-04", title: "Cómo tener la mentalidad correcta para invertir", tag: "Mentalidad", icon: "bookOpen" },
  { n: "02", date: "Jue 07 Ene", dateTime: "2027-01-07", title: "Antes de invertir, crea fuentes de ingresos", tag: "Emprendimiento", icon: "briefcase" },
  { n: "03", date: "Lun 11 Ene", dateTime: "2027-01-11", title: "Cómo invertir en acciones desde 0", tag: "Acciones · Bolsa", icon: "trend" },
  { n: "04", date: "Jue 14 Ene", dateTime: "2027-01-14", title: "Cómo invertir en criptomonedas", tag: "Criptomonedas", icon: "hexagon" },
  { n: "05", date: "Lun 18 Ene", dateTime: "2027-01-18", title: "Cómo hacer trading desde 0", tag: "Trading", icon: "candles" },
  { n: "06", date: "Jue 21 Ene", dateTime: "2027-01-21", title: "Cómo pagar con criptomonedas y usar tarjetas cripto", tag: "Pagos cripto", icon: "card" },
];

export type Social = {
  network: string;
  handle: string;
  href: string;
};

export type Mentor = {
  name: string;
  role: string;
  /** Ruta en /public, p. ej. "/mentors/javier-portillo.webp". */
  photo: string;
  chips: string[];
  socials: Social[];
  bio: string[];
};

export const mentors: Mentor[] = [
  {
    name: "Javier Portillo",
    role: "Trader · Inversionista · Emprendedor",
    photo: "/mentors/javier-portillo.webp",
    chips: ["21 años", "Fundador · JP MENTORY"],
    socials: [
      { network: "TikTok", handle: "@javierportilloo7", href: "https://www.tiktok.com/@javierportilloo7" },
    ],
    bio: [
      "A mis 21 años he construido mi camino en el mundo de las inversiones, las criptomonedas y los diferentes mercados bursátiles, impulsado por mi pasión por las finanzas y el emprendimiento.",
      "Soy fundador de JP MENTORY, donde comparto mis conocimientos y experiencias en trading e inversiones para ayudar a más personas a desarrollar su educación financiera.",
    ],
  },
  {
    name: "David Barrientos",
    role: "Emprendedor · Inversionista · Creador de contenido",
    photo: "/mentors/david-barrientos.webp",
    chips: ["20 años", "Fundador · TNX y Vitara"],
    socials: [
      { network: "TikTok", handle: "@davusiness", href: "https://www.tiktok.com/@davusiness" },
    ],
    bio: [
      "Soy emprendedor, inversionista y creador de contenido salvadoreño. Tengo 20 años y fundé marcas como TNX El Salvador y Vitara. Empecé estos negocios con apenas $70.",
      "Comparto cómo logré el éxito financiero a temprana edad y sin privilegios, con dos ingredientes que marcaron mi camino: educación financiera y mucha pasión.",
    ],
  },
];

export type IncludeItem = {
  title: string;
  text: string;
  icon: IconName;
};

export const includes: IncludeItem[] = [
  { title: "Grupo privado de WhatsApp", text: "Acceso a un grupo privado donde recibirás toda la información del programa.", icon: "chat" },
  { title: "Grabaciones para siempre", text: "Acceso a todas las grabaciones de las clases de manera permanente.", icon: "play" },
  { title: "Material de apoyo", text: "Material de apoyo para todo el programa.", icon: "file" },
  { title: "Soporte directo", text: "Soporte directo con Javier y David durante el programa.", icon: "headset" },
  { title: "Libros recomendados", text: "Los libros que han ayudado a Javier y David en su camino.", icon: "book" },
];

export const benefits = [
  { label: "20 % de descuento", title: "Tienda TNX de David" },
  { label: "Descuento", title: "Cursos privados de JP MENTORY" },
];

export type Partner = {
  name: string;
  /** Texto que se muestra en el recuadro mientras no haya logo. */
  wordmark: string;
  /** Ruta en /public, p. ej. "/partners/xtb.svg". Si existe, reemplaza al texto. */
  logo?: string;
  tag: string;
  description: string;
  cta: string;
  href: string;
  /** Enlace de referido: se marca con rel="sponsored". */
  sponsored?: boolean;
};

export const partners: Partner[] = [
  {
    name: "XTB",
    wordmark: "xtb",
    logo: "/partners/xtb.png",
    tag: "Broker",
    description:
      "Broker de trading e inversión online. Una plataforma de acciones recomendada por Javier Portillo.",
    cta: "Crear cuenta",
    // TODO: confirmar que este es el enlace de referido correcto para Young & Rich.
    href: "https://geolink.xtb.com/6284I",
    sponsored: true,
  },
  {
    name: "ÉDÉN Studio",
    wordmark: "EDÉN",
    logo: "/partners/eden-lockup.png",
    tag: "Dev",
    description: "Desarrollo de software e identidad digital.",
    cta: "Conocer más",
    href: "https://edenstudio.dev/",
  },
];

export const eden = {
  name: "ÉDÉN Studio",
  href: "https://edenstudio.dev/",
  email: "info@edenstudio.dev",
  /** Logo de los créditos (16:9, para fondo claro) e ícono de la insignia, en public/partners/. */
  logo: "/partners/eden-footer.png",
  icon: "/partners/eden-icon.png",
};

/** Datos del ticket del hero; también los usa la portada para redes (app/opengraph-image.tsx). */
export const ticketFacts = [
  { label: "Inicio", value: "04 Ene" },
  { label: "Horario", value: "7:45 PM" },
  { label: "Días", value: "Lun · Jue" },
  { label: "Sesiones", value: "06" },
];

export const ticketChecklist = [
  "6 clases en vivo · lunes y jueves",
  "Grupo privado de WhatsApp",
  "Grabaciones con acceso permanente",
  "Material de apoyo",
  "Soporte directo con Javier y David",
  "Libros recomendados",
  "20 % de descuento en la tienda TNX",
  "Descuento en cursos privados de JP MENTORY",
];

export const faqs = [
  {
    q: "¿Necesito experiencia previa?",
    a: "No. Las clases empiezan desde 0: acciones, negocios, trading y criptomonedas explicados desde cero.",
  },
  {
    q: "¿Cuándo empiezan las clases?",
    a: "El 4 de enero. Las sesiones son los lunes y jueves a las 7:45 pm.",
  },
  {
    q: "¿Qué pasa si no puedo asistir a una clase en vivo?",
    a: "Tendrás acceso permanente a todas las grabaciones de las clases, así que puedes verlas cuando quieras.",
  },
  {
    q: "¿Cómo recibo la información del programa?",
    a: "A través de un grupo privado de WhatsApp, donde recibirás toda la información.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "El ticket cuesta $97.",
  },
  {
    q: "¿Tendré soporte durante el programa?",
    a: "Sí. Tienes soporte directo con Javier y David, además de material de apoyo para todo el programa.",
  },
];
