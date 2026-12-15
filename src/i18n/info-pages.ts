import type { Language } from "@/i18n/language-context";

export const SQUARE_BOOKING_URL = "https://joancruzbarbershop.square.site";

export interface FaqItem {
  question: string;
  answer: string;
  bookingLabel?: string;
}

export interface FaqContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: FaqItem[];
  ctaHeading: string;
  ctaText: string;
  ctaButton: string;
}

export const faqContent: Record<Language, FaqContent> = {
  en: {
    eyebrow: "Barber FAQ · Seattle",
    heading: "Frequently Asked Questions",
    subtitle: "Appointments, prices, parking, and what to expect at Joan Cruz Barbershop in Pioneer Square.",
    items: [
      {
        question: "Do you take walk-ins, or is it appointment only?",
        answer: "This is a private one-chair studio, by appointment by design — the chair is yours for your appointment, with no waiting room and no rush. Book online in under a minute, Monday–Friday 10am–6pm.",
        bookingLabel: "Book your chair",
      },
      {
        question: "Where do I park near the shop in Pioneer Square?",
        answer: "The studio is at 816 1st Ave, Suite #1, in the Exchange Building in Pioneer Square. There are paid garages and metered street parking nearby, and light rail and bus stops downtown. Give yourself a few extra minutes the first time.",
      },
      {
        question: "How much is a haircut?",
        answer: "December 2026: Haircut / Skin Fade $60, Scissor Cut $70, Haircut & Beard $80, Beard Trim & Sculpting $35. From January 1, 2027: $75 / $80 / $95 / $45. Every service includes consultation, precision cut, shampoo, and styled finish, from a barber with 18 years of experience.",
      },
      {
        question: "How long does a skin fade last?",
        answer: "A skin fade looks sharpest for 1–2 weeks; most clients rebook every 2–3 weeks. A taper or higher fade lasts longer between visits.",
      },
      {
        question: "Taper or skin fade — which one should I get?",
        answer: "A skin fade goes down to bare skin for the sharpest, cleanest look. A taper keeps more length, is more conservative, and grows out softer. Bring a reference photo and Joan will advise what suits your hair and head shape.",
      },
      {
        question: "¿Se habla español?",
        answer: "Sí. Joan is bilingual and built his clientele in Miami; you can book and have your whole appointment in Spanish. Reservar en línea: https://joancruzbarbershop.square.site",
      },
      {
        question: "What should I expect on my first visit?",
        answer: "A consultation first — your hair type, growth pattern, and head shape; a reference photo is welcome. Then a precision cut, shampoo, and styled finish. Arrive a few minutes early.",
      },
      {
        question: "Do you do beard trims and sculpting?",
        answer: "Yes — Beard Trim & Sculpting is $35 in December 2026 / $45 from January 1, 2027, and the Haircut & Beard combo is $80 / $95. Shaped to your face, not a one-size trim.",
      },
      {
        question: "What is a hot towel shave?",
        answer: "A traditional ritual: hot towels, rich lather, and a straight razor for the closest, smoothest shave. Ideal before a wedding or photos. If you have sensitive skin, tell Joan first.",
      },
      {
        question: "How do I book?",
        answer: "Book online in under a minute at https://joancruzbarbershop.square.site, Monday–Friday 10am–6pm. You will get confirmation and reminders. Or call (206) 387-8049. 816 1st Ave, Suite #1, Pioneer Square, Seattle.",
      },
      {
        question: "What is your cancellation policy?",
        answer: "Cancellation Policy\n\nLife happens — I get it. If you need to cancel or reschedule, please do so at least 3 hours before your appointment so I can offer the chair to someone on the waitlist.\n\nThis is a private one-on-one studio: when you book, that time is reserved only for you, and late cancellations or no-shows leave an empty chair I can't fill.\n\nNo deposit required — just respect for each other's time. Repeat late cancellations may require a deposit to book future appointments. Thank you for understanding.\n— Joan",
      },
    ],
    ctaHeading: "Ready to reserve your chair?",
    ctaText: "Book your one-on-one appointment with Joan in Pioneer Square.",
    ctaButton: "Book Appointment",
  },
  es: {
    eyebrow: "Preguntas de barbería · Seattle",
    heading: "Preguntas frecuentes",
    subtitle: "Citas, precios, estacionamiento y todo lo que debes saber antes de visitar Joan Cruz Barbershop en Pioneer Square.",
    items: [
      {
        question: "¿Aceptan clientes sin cita o es solo con cita?",
        answer: "Este es un estudio privado con una sola silla, diseñado para atender solo con cita: la silla es tuya durante tu cita, sin sala de espera ni prisas. Reserva en línea en menos de un minuto, de lunes a viernes, de 10 a. m. a 6 p. m.",
        bookingLabel: "Reserva tu silla",
      },
      {
        question: "¿Dónde puedo estacionar cerca de la barbería en Pioneer Square?",
        answer: "El estudio está en 816 1st Ave, Suite #1, en el edificio Exchange, en Pioneer Square. Hay garajes de pago y estacionamiento medido en la calle cerca, además de paradas de tren ligero y autobús en el centro. Date unos minutos adicionales la primera vez.",
      },
      {
        question: "¿Cuánto cuesta un corte de cabello?",
        answer: "Diciembre de 2026: corte de cabello / degradado $60, corte clásico a tijera $70, corte y barba $80, arreglo y diseño de barba $35. Desde el 1 de enero de 2027: $75 / $80 / $95 / $45. Cada servicio incluye consulta, corte de precisión, lavado y acabado con estilo, realizado por un barbero con 18 años de experiencia.",
      },
      {
        question: "¿Cuánto dura un degradado?",
        answer: "Un degradado luce más definido durante 1 o 2 semanas; la mayoría de los clientes reserva cada 2 o 3 semanas. Un taper o un degradado más alto conserva su forma por más tiempo entre visitas.",
      },
      {
        question: "Taper o degradado: ¿cuál debería elegir?",
        answer: "Un degradado llega hasta la piel para lograr el acabado más definido y limpio. Un taper conserva más longitud, es más conservador y crece de forma más suave. Trae una foto de referencia y Joan te aconsejará qué opción favorece a tu cabello y a la forma de tu cabeza.",
      },
      {
        question: "¿Se habla español?",
        answer: "Sí. Joan es bilingüe y formó su clientela en Miami; puedes reservar y disfrutar de toda tu cita en español. Reservar en línea: https://joancruzbarbershop.square.site",
      },
      {
        question: "¿Qué debo esperar en mi primera visita?",
        answer: "Primero tendremos una consulta sobre tu tipo de cabello, patrón de crecimiento y la forma de tu cabeza; puedes traer una foto de referencia. Después recibirás un corte de precisión, lavado y acabado con estilo. Llega unos minutos antes.",
      },
      {
        question: "¿Ofrecen arreglo y diseño de barba?",
        answer: "Sí. El arreglo y diseño de barba cuesta $35 en diciembre de 2026 y $45 desde el 1 de enero de 2027; el servicio combinado de corte y barba cuesta $80 / $95. La barba se adapta a tu rostro, no es un recorte igual para todos.",
      },
      {
        question: "¿Qué es un afeitado con toalla caliente?",
        answer: "Un ritual tradicional con toallas calientes, espuma abundante y navaja para lograr el afeitado más cerrado y suave. Es ideal antes de una boda o una sesión de fotos. Si tienes la piel sensible, avísale a Joan antes de comenzar.",
      },
      {
        question: "¿Cómo reservo una cita?",
        answer: "Reserva en línea en menos de un minuto en https://joancruzbarbershop.square.site, de lunes a viernes, de 10 a. m. a 6 p. m. Recibirás confirmación y recordatorios. También puedes llamar al (206) 387-8049. 816 1st Ave, Suite #1, Pioneer Square, Seattle.",
      },
      {
        question: "¿Cuál es su política de cancelación?",
        answer: "Política de cancelación\n\nLa vida pasa — lo entiendo. Si necesita cancelar o reprogramar, hágalo al menos 3 horas antes de su cita para que pueda ofrecer el sillón a alguien en la lista de espera.\n\nEste es un estudio privado uno a uno: cuando reserva, ese tiempo está reservado solo para usted, y las cancelaciones tardías o no presentarse dejan un sillón vacío que no puedo llenar.\n\nNo se requiere depósito — solo respeto por el tiempo de cada uno. Las cancelaciones tardías repetidas pueden requerir un depósito para reservar futuras citas. Gracias por su comprensión.\n— Joan",
      },
    ],
    ctaHeading: "¿Listo para reservar tu silla?",
    ctaText: "Reserva tu cita personalizada con Joan en Pioneer Square.",
    ctaButton: "Reservar cita",
  },
};

export const barberoContent = {
  eyebrow: "Barbería en español · Seattle",
  title: "Barbero en Seattle",
  intro: "Joan Cruz, barbero maestro con 18 años de experiencia, trayectoria en Miami, ahora en un estudio privado en Pioneer Square, Seattle — una silla, un cliente a la vez, solo con cita.",
  servicesHeading: "Servicios y precios",
  decemberLabel: "Diciembre 2026",
  januaryLabel: "Desde enero de 2027",
  services: [
    { name: "Corte de cabello / Skin Fade", december: "$60", january: "$75" },
    { name: "Corte clásico a tijera", december: "$70", january: "$80" },
    { name: "Corte y barba", december: "$80", january: "$95" },
    { name: "Arreglo y diseño de barba", december: "$35", january: "$45" },
  ],
  servicesNote: "También ofrecemos afeitado con toalla caliente, taper y cortes para niños. Cada servicio incluye consulta, corte de precisión, lavado y acabado con estilo.",
  privateHeading: "¿Por qué un estudio privado?",
  privateText: "Siempre te atiende el mismo barbero, sin esperas ni prisas. Calificación de 5.0 estrellas con 339 reseñas en Google.",
  locationHeading: "Ubicación y horario",
  locationText: "816 1st Ave, Suite #1, Seattle, WA 98104, en Pioneer Square, edificio Exchange. Garajes de pago y transporte público cerca.",
  hoursText: "Lunes a viernes, 10am–6pm, solo con cita.",
  ctaHeading: "Reserva tu silla",
  ctaText: "Reserva en línea en menos de un minuto.",
  ctaButton: "Reservar ahora",
  phoneLabel: "Teléfono",
};
