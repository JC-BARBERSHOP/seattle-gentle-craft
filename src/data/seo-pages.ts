import type { Language } from "@/i18n/language";

export type SeoPageSlug = "best-barber" | "mens-haircut" | "fade-haircut" | "beard-trim" | "near-me";

interface SeoSection {
  heading: string;
  paragraphs: string[];
}

interface SeoPageContent {
  title: string;
  subtitle: string;
  sections: SeoSection[];
}

export const seoPages: Record<SeoPageSlug, Record<Language, SeoPageContent>> = {
  "best-barber": {
    en: {
      title: "Best Barber in Seattle",
      subtitle: "Discover why Joan Cruz Barbershop is recognized as one of the best barber experiences in Seattle, Washington.",
      sections: [
        {
          heading: "What Makes a Great Barber in Seattle?",
          paragraphs: [
            "Finding the best barber in Seattle requires more than a quick search. It demands a professional who combines technical mastery with an understanding of personal style. At Joan Cruz Barbershop, we believe that every haircut is a reflection of the individual — a statement of precision, confidence, and attention to detail that sets the standard for men's grooming in Seattle, Washington.",
            "Joan Cruz brings over 15 years of professional barbering experience to Seattle. Having honed his craft in Miami's competitive grooming scene, Joan developed a reputation for consistency, precision, and a client-first approach that earned him a loyal following among professionals, entrepreneurs, and executives who demand excellence.",
          ],
        },
        {
          heading: "A Premium Barbershop Experience in Seattle",
          paragraphs: [
            "The best barber in Seattle isn't defined solely by the quality of the cut — though that's where it starts. It's about the entire experience: a clean, modern environment designed for comfort and focus. Premium products selected for their quality and results. A consultation process that ensures every client walks out with exactly the look they envisioned.",
            "At Joan Cruz Barbershop, the experience begins the moment you walk through the door. Our Seattle location is designed to feel like a private grooming studio — no crowded waiting areas, no rushed appointments. Every service is delivered with the time, care, and precision that our clients have come to expect.",
          ],
        },
        {
          heading: "Services That Set the Standard",
          paragraphs: [
            "From precision skin fades and classic tapers to expert beard shaping and luxury hot towel shaves, every service at Joan Cruz Barbershop reflects a commitment to craft. Our Seattle barbershop offers a full range of men's grooming services designed for the modern professional who values quality and consistency.",
            "Whether you're preparing for an important business meeting, a special occasion, or simply maintaining your standard, Joan delivers results that speak for themselves. Each cut is tailored to your hair type, face shape, and personal style — ensuring you leave looking and feeling your best.",
          ],
        },
        {
          heading: "Serving All of Seattle",
          paragraphs: [
            "Joan Cruz Barbershop proudly serves clients from across the Seattle metropolitan area, including Downtown Seattle, Capitol Hill, West Seattle, and surrounding neighborhoods. We're committed to making premium men's grooming accessible to professionals throughout the region who refuse to compromise on quality.",
            "Book your appointment today and discover why discerning men across Seattle choose Joan Cruz Barbershop for their grooming needs. Experience the elevated standard in men's haircuts and grooming that has defined our approach since 2020.",
          ],
        },
      ],
    },
    es: {
      title: "El mejor barbero de Seattle",
      subtitle: "Descubre por qué Joan Cruz Barbershop es reconocida como una de las mejores experiencias de barbería en Seattle, Washington.",
      sections: [
        {
          heading: "¿Qué distingue a un gran barbero en Seattle?",
          paragraphs: [
            "Encontrar al mejor barbero de Seattle requiere más que una búsqueda rápida. Exige un profesional que combine el dominio técnico con una comprensión del estilo personal. En Joan Cruz Barbershop, creemos que cada corte de cabello refleja a la persona: una expresión de precisión, confianza y atención al detalle que marca el estándar del cuidado masculino en Seattle, Washington.",
            "Joan Cruz aporta más de 15 años de experiencia profesional a Seattle. Tras perfeccionar su oficio en el competitivo sector de Miami, Joan se ganó una reputación de consistencia, precisión y atención centrada en el cliente, creando una clientela fiel de profesionales, emprendedores y ejecutivos que exigen la excelencia.",
          ],
        },
        {
          heading: "Una experiencia de barbería premium en Seattle",
          paragraphs: [
            "El mejor barbero de Seattle no se define únicamente por la calidad del corte, aunque ahí es donde comienza. Se trata de toda la experiencia: un entorno limpio y moderno diseñado para tu comodidad y concentración; productos premium seleccionados por su calidad y resultados; y una consulta que garantiza que cada cliente salga con exactamente el look que imaginó.",
            "En Joan Cruz Barbershop, la experiencia comienza desde el momento en que cruzas la puerta. Nuestro local de Seattle está diseñado para sentirse como un estudio privado de cuidado personal, sin salas de espera abarrotadas ni citas apresuradas. Cada servicio se realiza con el tiempo, la dedicación y la precisión que nuestros clientes esperan.",
          ],
        },
        {
          heading: "Servicios que marcan el estándar",
          paragraphs: [
            "Desde degradados de precisión y cortes clásicos hasta el perfilado experto de barba y el afeitado con toalla caliente de lujo, cada servicio de Joan Cruz Barbershop refleja un compromiso con el oficio. Nuestra barbería de Seattle ofrece una gama completa de servicios de cuidado masculino diseñados para el profesional moderno que valora la calidad y la consistencia.",
            "Ya sea que te prepares para una reunión de negocios importante, una ocasión especial o simplemente quieras mantener tu estándar, Joan ofrece resultados que hablan por sí mismos. Cada corte se adapta a tu tipo de cabello, la forma de tu rostro y tu estilo personal para que te veas y te sientas de la mejor manera.",
          ],
        },
        {
          heading: "Al servicio de todo Seattle",
          paragraphs: [
            "Joan Cruz Barbershop atiende con orgullo a clientes de toda el área metropolitana de Seattle, incluidos el centro de Seattle, Capitol Hill, West Seattle y los vecindarios cercanos. Nos comprometemos a hacer que el cuidado masculino premium sea accesible para los profesionales de toda la región que no aceptan concesiones en materia de calidad.",
            "Reserva tu cita hoy y descubre por qué hombres exigentes de todo Seattle eligen Joan Cruz Barbershop para su cuidado personal. Experimenta el estándar superior en cortes de cabello y cuidado masculino que ha definido nuestro enfoque desde 2020.",
          ],
        },
      ],
    },
  },
  "mens-haircut": {
    en: {
      title: "Men's Haircut Seattle",
      subtitle: "Premium men's haircuts crafted with precision and care at Joan Cruz Barbershop in Seattle, Washington.",
      sections: [
        {
          heading: "Premium Men's Haircuts in Seattle",
          paragraphs: [
            "A great men's haircut in Seattle starts with understanding. At Joan Cruz Barbershop, every appointment begins with a thorough consultation — discussing your lifestyle, preferences, hair type, and the look you want to achieve. This personalized approach ensures that every cut is tailored specifically to you, not pulled from a catalog of generic styles.",
            "Joan Cruz has spent over 15 years perfecting his approach to men's haircuts. From classic gentleman's cuts and textured crops to modern disconnected styles, his technical range allows him to execute virtually any look with precision and consistency. Whether you prefer something clean and conservative or bold and contemporary, the result is always sharp, polished, and uniquely yours.",
          ],
        },
        {
          heading: "The Process Behind Every Cut",
          paragraphs: [
            "Quality men's haircuts require more than skilled hands — they require a process. At Joan Cruz Barbershop in Seattle, every haircut follows a refined workflow: consultation, shampoo, precision cutting, detail work, and a styled finish. This systematic approach guarantees consistent results and ensures that no detail is overlooked.",
            "We use premium tools and products throughout the process. From professional-grade clippers and shears to high-quality styling products, every element of your haircut experience reflects our commitment to excellence. The difference is in the details — clean necklines, precise edges, seamless blending, and a finish that holds throughout the day.",
          ],
        },
        {
          heading: "Styles We Specialize In",
          paragraphs: [
            "Our Seattle barbershop specializes in a wide range of men's hairstyles designed for the modern professional. Classic tapers that never go out of style. Textured crops that add dimension and movement. Pompadours that make a statement. Side parts that exude sophistication. Every style is executed with the same level of precision and attention to detail.",
            "We also understand that great hair doesn't end when you leave the chair. Joan provides personalized styling advice and product recommendations to help you maintain your look between appointments. This commitment to ongoing care is what separates a good haircut from a great one.",
          ],
        },
        {
          heading: "Why Seattle Professionals Choose Us",
          paragraphs: [
            "Seattle's professionals, entrepreneurs, and executives choose Joan Cruz Barbershop because they understand the value of a premium grooming experience. In a city that values innovation, creativity, and personal presentation, having a barber who delivers consistent, high-quality results is essential.",
            "Our centrally located Seattle barbershop makes it convenient for clients from Downtown Seattle, Capitol Hill, West Seattle, and surrounding areas to access world-class men's haircuts without compromise. Book your appointment today and experience the difference that precision and dedication make.",
          ],
        },
      ],
    },
    es: {
      title: "Corte de cabello para hombre en Seattle",
      subtitle: "Cortes de cabello premium para hombre realizados con precisión y dedicación en Joan Cruz Barbershop, Seattle, Washington.",
      sections: [
        {
          heading: "Cortes de cabello premium para hombre en Seattle",
          paragraphs: [
            "Un gran corte de cabello para hombre en Seattle comienza por escucharte. En Joan Cruz Barbershop, cada cita empieza con una consulta detallada sobre tu estilo de vida, tus preferencias, tu tipo de cabello y el look que deseas. Este enfoque personalizado garantiza que cada corte se adapte específicamente a ti, en lugar de salir de un catálogo de estilos genéricos.",
            "Joan Cruz ha dedicado más de 15 años a perfeccionar su enfoque del corte masculino. Desde cortes clásicos de caballero y estilos texturizados hasta looks modernos desconectados, su dominio técnico le permite realizar prácticamente cualquier estilo con precisión y consistencia. Ya prefieras algo limpio y conservador o atrevido y contemporáneo, el resultado siempre es definido, pulido y exclusivamente tuyo.",
          ],
        },
        {
          heading: "El proceso detrás de cada corte",
          paragraphs: [
            "Los cortes de cabello de calidad requieren más que manos expertas: requieren un proceso. En Joan Cruz Barbershop en Seattle, cada corte sigue un flujo de trabajo refinado: consulta, lavado, corte de precisión, trabajo de detalle y peinado final. Este enfoque sistemático garantiza resultados consistentes y que ningún detalle pase desapercibido.",
            "Utilizamos herramientas y productos premium durante todo el proceso. Desde máquinas y tijeras de calidad profesional hasta productos de peinado de primera calidad, cada elemento de tu experiencia refleja nuestro compromiso con la excelencia. La diferencia está en los detalles: contornos limpios, líneas precisas, transiciones impecables y un acabado que se mantiene durante todo el día.",
          ],
        },
        {
          heading: "Estilos en los que nos especializamos",
          paragraphs: [
            "Nuestra barbería de Seattle se especializa en una amplia variedad de estilos masculinos diseñados para el profesional moderno: cortes clásicos que nunca pasan de moda, estilos texturizados que aportan dimensión y movimiento, copetes que no pasan desapercibidos y rayas laterales que reflejan sofisticación. Cada estilo se realiza con el mismo nivel de precisión y atención al detalle.",
            "También entendemos que un gran cabello no termina cuando dejas la silla. Joan ofrece consejos de peinado personalizados y recomendaciones de productos para ayudarte a mantener tu look entre citas. Este compromiso con el cuidado continuo es lo que separa un buen corte de cabello de uno excelente.",
          ],
        },
        {
          heading: "Por qué nos eligen los profesionales de Seattle",
          paragraphs: [
            "Los profesionales, emprendedores y ejecutivos de Seattle eligen Joan Cruz Barbershop porque comprenden el valor de una experiencia de cuidado personal premium. En una ciudad que valora la innovación, la creatividad y la presentación personal, contar con un barbero que ofrezca resultados consistentes y de alta calidad es esencial.",
            "La ubicación céntrica de nuestra barbería permite a clientes del centro de Seattle, Capitol Hill, West Seattle y áreas cercanas disfrutar de cortes de cabello para hombre de primer nivel sin concesiones. Reserva tu cita hoy y descubre la diferencia que marcan la precisión y la dedicación.",
          ],
        },
      ],
    },
  },
  "fade-haircut": {
    en: {
      title: "Fade Haircut Seattle",
      subtitle: "Expert skin fades, low fades, mid fades, and high fades delivered with surgical precision at Joan Cruz Barbershop.",
      sections: [
        {
          heading: "Expert Fade Haircuts in Seattle",
          paragraphs: [
            "The fade haircut is one of the most requested services in modern men's grooming — and for good reason. A well-executed fade creates a clean, sharp silhouette that works with virtually any style on top. But the difference between a good fade and a great one comes down to technique, precision, and the barber behind the clippers. At Joan Cruz Barbershop in Seattle, fade haircuts are a signature service refined over 15 years of dedicated practice.",
            "Joan Cruz specializes in every variation of the fade: skin fades that blend seamlessly from bare skin, low fades that maintain a conservative profile, mid fades that offer a balanced transition, and high fades that create dramatic contrast. Each fade is customized to complement your face shape, hair texture, and personal style.",
          ],
        },
        {
          heading: "The Art of the Skin Fade",
          paragraphs: [
            "A skin fade requires exceptional skill and patience. The transition from bare skin to full length must be completely seamless — no lines, no patches, no inconsistencies. Joan approaches every skin fade with the precision of a craftsman, using multiple clipper guards and freehand techniques to create a gradient that looks effortless but demands years of experience to execute.",
            "Our Seattle barbershop has become a destination for men who want fade haircuts that meet the highest standards. Whether you're pairing your fade with a textured crop, a slick back, or a classic pompadour, the foundation needs to be flawless. That's what we deliver, every time, without exception.",
          ],
        },
        {
          heading: "Choosing the Right Fade Style",
          paragraphs: [
            "Not every fade is created equal, and the right choice depends on several factors. During your consultation at our Seattle location, Joan will assess your hair type, growth patterns, head shape, and lifestyle to recommend the fade style that works best for you. A low skin fade might be perfect for a corporate professional who wants a clean look without being too bold. A high fade with a hard part might suit someone looking for a more contemporary, statement-making style.",
            "This consultative approach is what distinguishes Joan Cruz Barbershop from other barbershops in Seattle. We don't apply the same fade to every client — we tailor the technique to deliver a result that enhances your individual features and fits your life.",
          ],
        },
        {
          heading: "Maintenance and Upkeep",
          paragraphs: [
            "A great fade haircut looks its best within the first two weeks. To maintain that sharp, fresh appearance, we recommend scheduling regular appointments every two to three weeks. Joan Cruz Barbershop makes this easy with convenient online booking and a consistent schedule that ensures your barber knows your style and preferences inside and out.",
            "Visit Joan Cruz Barbershop in Seattle for fade haircuts that set the standard. Serving Downtown Seattle, Capitol Hill, West Seattle, and all surrounding neighborhoods with precision, professionalism, and an unwavering commitment to quality.",
          ],
        },
      ],
    },
    es: {
      title: "Corte con degradado en Seattle",
      subtitle: "Degradados al ras, bajos, medios y altos realizados con precisión en Joan Cruz Barbershop.",
      sections: [
        {
          heading: "Cortes con degradado profesionales en Seattle",
          paragraphs: [
            "El corte con degradado es uno de los servicios más solicitados en el cuidado masculino moderno, y con razón. Un degradado bien ejecutado crea una silueta limpia y definida que funciona con prácticamente cualquier estilo en la parte superior. Pero la diferencia entre un buen degradado y uno excelente depende de la técnica, la precisión y el barbero detrás de la máquina. En Joan Cruz Barbershop en Seattle, los cortes con degradado son un servicio insignia perfeccionado durante 15 años de práctica dedicada.",
            "Joan Cruz se especializa en todas las variantes del degradado: degradados al ras con transiciones impecables desde la piel, degradados bajos que mantienen un perfil conservador, degradados medios que ofrecen una transición equilibrada y degradados altos que crean un contraste marcado. Cada degradado se personaliza para complementar la forma de tu rostro, la textura de tu cabello y tu estilo personal.",
          ],
        },
        {
          heading: "El arte del degradado al ras",
          paragraphs: [
            "Un degradado al ras requiere una habilidad y una paciencia excepcionales. La transición desde la piel hasta el largo del cabello debe ser completamente uniforme, sin líneas, parches ni inconsistencias. Joan aborda cada degradado al ras con la precisión de un artesano, utilizando varios peines de máquina y técnicas a mano alzada para crear una transición que parece natural, pero que exige años de experiencia.",
            "Nuestra barbería de Seattle se ha convertido en un destino para hombres que buscan cortes con degradado de la más alta calidad. Ya combines tu degradado con un corte texturizado, un estilo hacia atrás o un copete clásico, la base debe ser impecable. Eso es lo que ofrecemos, siempre, sin excepción.",
          ],
        },
        {
          heading: "Cómo elegir el degradado adecuado",
          paragraphs: [
            "No todos los degradados son iguales, y la elección adecuada depende de varios factores. Durante tu consulta en nuestro local de Seattle, Joan evaluará tu tipo de cabello, patrón de crecimiento, forma de la cabeza y estilo de vida para recomendarte el degradado que mejor funcione para ti. Un degradado bajo al ras puede ser perfecto para un profesional corporativo que busca un look limpio sin ser demasiado atrevido. Un degradado alto con una raya marcada puede ser ideal para quien desea un estilo más contemporáneo y con personalidad.",
            "Este enfoque basado en la consulta es lo que distingue a Joan Cruz Barbershop de otras barberías de Seattle. No aplicamos el mismo degradado a cada cliente: adaptamos la técnica para lograr un resultado que realce tus rasgos y se adapte a tu vida.",
          ],
        },
        {
          heading: "Mantenimiento y cuidado",
          paragraphs: [
            "Un gran corte con degradado luce mejor durante las primeras dos semanas. Para mantener esa apariencia definida y fresca, recomendamos programar citas regulares cada dos o tres semanas. Joan Cruz Barbershop lo hace fácil con una reserva en línea conveniente y un horario constante que permite a tu barbero conocer a fondo tu estilo y tus preferencias.",
            "Visita Joan Cruz Barbershop en Seattle para disfrutar de cortes con degradado que marcan el estándar. Atendemos el centro de Seattle, Capitol Hill, West Seattle y todos los vecindarios cercanos con precisión, profesionalismo y un compromiso inquebrantable con la calidad.",
          ],
        },
      ],
    },
  },
  "beard-trim": {
    en: {
      title: "Beard Trim Seattle",
      subtitle: "Professional beard trimming, shaping, and grooming services at Joan Cruz Barbershop in Seattle, Washington.",
      sections: [
        {
          heading: "Professional Beard Trimming in Seattle",
          paragraphs: [
            "A well-groomed beard is a defining feature of the modern professional man. It communicates discipline, attention to detail, and personal pride. At Joan Cruz Barbershop in Seattle, beard trimming is approached with the same level of precision and care as every haircut we deliver. Whether you're maintaining a close-cropped corporate beard or sculpting a fuller, more textured style, Joan brings the expertise and tools necessary to achieve a flawless result.",
            "With over 15 years of experience in men's grooming, Joan has developed a refined approach to beard work that accounts for growth patterns, face shape, and personal style. This isn't a quick trim with generic clippers — it's a thoughtful process designed to enhance your features and deliver a beard that looks intentional, polished, and distinctly you.",
          ],
        },
        {
          heading: "Our Beard Grooming Process",
          paragraphs: [
            "Every beard service at our Seattle barbershop begins with an assessment of your beard's current state and your desired outcome. Joan examines the density, texture, and growth direction of your facial hair before selecting the appropriate tools and techniques. Precision trimmers define the overall shape, while detail work with a straight razor creates clean, sharp lines along the cheek line, jawline, and neckline.",
            "The service includes a hot towel application to open the pores and soften the hair, making the trimming process more comfortable and precise. After shaping, a premium beard oil or balm is applied to condition the hair and skin, leaving your beard looking healthy, feeling soft, and smelling exceptional. This complete approach is what separates a professional beard trim from a basic cleanup.",
          ],
        },
        {
          heading: "Beard Styles for Every Professional",
          paragraphs: [
            "Seattle's diverse professional landscape calls for beard styles that range from conservative to creative. At Joan Cruz Barbershop, we cater to all preferences: clean corporate beards with defined lines for the boardroom, fuller natural styles for creative professionals, and everything in between. Joan's technical versatility means he can execute any beard style with confidence and precision.",
            "For clients who combine a beard trim with a haircut, our Hair and Beard Combo service ensures that both elements work together harmoniously. The transition from beard to sideburns, the balance between hair length and beard density — these details matter, and they're the details that Joan Cruz pays meticulous attention to.",
          ],
        },
        {
          heading: "Your Beard, Elevated",
          paragraphs: [
            "Joan Cruz Barbershop serves beard grooming clients from across the Seattle area, including Downtown Seattle, Capitol Hill, West Seattle, and neighboring communities. Our commitment to quality, consistency, and a premium client experience has made us a trusted choice for men who take their grooming seriously.",
            "Don't settle for an average beard trim. Book your appointment at Joan Cruz Barbershop in Seattle and experience professional beard grooming that matches the standard you set for everything else in your life.",
          ],
        },
      ],
    },
    es: {
      title: "Arreglo de barba en Seattle",
      subtitle: "Servicios profesionales de arreglo, perfilado y cuidado de barba en Joan Cruz Barbershop, Seattle, Washington.",
      sections: [
        {
          heading: "Arreglo profesional de barba en Seattle",
          paragraphs: [
            "Una barba bien cuidada es un rasgo distintivo del hombre profesional moderno. Comunica disciplina, atención al detalle y orgullo personal. En Joan Cruz Barbershop en Seattle, el arreglo de barba recibe el mismo nivel de precisión y dedicación que cada corte de cabello. Ya sea que mantengas una barba corta de estilo corporativo o quieras esculpir un estilo más poblado y texturizado, Joan cuenta con la experiencia y las herramientas necesarias para lograr un resultado impecable.",
            "Con más de 15 años de experiencia en el cuidado masculino, Joan ha desarrollado un enfoque refinado que tiene en cuenta el patrón de crecimiento, la forma del rostro y el estilo personal. No se trata de un recorte rápido con una máquina genérica, sino de un proceso cuidadoso diseñado para realzar tus rasgos y lograr una barba intencional, pulida y con tu propia identidad.",
          ],
        },
        {
          heading: "Nuestro proceso de cuidado de barba",
          paragraphs: [
            "Cada servicio de barba en nuestra barbería de Seattle comienza con una evaluación de su estado actual y del resultado que deseas. Joan examina la densidad, la textura y la dirección de crecimiento del vello facial antes de seleccionar las herramientas y técnicas adecuadas. Las máquinas de precisión definen la forma general, mientras que el trabajo de detalle con navaja crea líneas limpias y definidas en las mejillas, la mandíbula y el cuello.",
            "El servicio incluye una toalla caliente para abrir los poros y suavizar el vello, haciendo que el arreglo sea más cómodo y preciso. Después del perfilado, se aplica un aceite o bálsamo premium para acondicionar el vello y la piel, dejando tu barba con un aspecto saludable, suave al tacto y un aroma excepcional. Este enfoque completo es lo que distingue un arreglo profesional de barba de un simple retoque.",
          ],
        },
        {
          heading: "Estilos de barba para cada profesional",
          paragraphs: [
            "El diverso entorno profesional de Seattle requiere estilos de barba que abarcan desde lo conservador hasta lo creativo. En Joan Cruz Barbershop atendemos todas las preferencias: barbas corporativas limpias con líneas definidas, estilos naturales más poblados para profesionales creativos y todo lo intermedio. La versatilidad técnica de Joan le permite realizar cualquier estilo de barba con confianza y precisión.",
            "Para los clientes que combinan un arreglo de barba con un corte de cabello, nuestro servicio de corte y barba garantiza que ambos elementos funcionen en armonía. La transición de la barba a las patillas y el equilibrio entre el largo del cabello y la densidad de la barba son detalles importantes a los que Joan Cruz presta meticulosa atención.",
          ],
        },
        {
          heading: "Tu barba, elevada",
          paragraphs: [
            "Joan Cruz Barbershop atiende a clientes de toda el área de Seattle, incluidos el centro, Capitol Hill, West Seattle y las comunidades cercanas. Nuestro compromiso con la calidad, la consistencia y una experiencia premium nos ha convertido en una opción de confianza para hombres que se toman en serio su cuidado personal.",
            "No te conformes con un arreglo de barba promedio. Reserva tu cita en Joan Cruz Barbershop en Seattle y experimenta un cuidado profesional de barba que esté a la altura del estándar que exiges en todos los demás aspectos de tu vida.",
          ],
        },
      ],
    },
  },
  "near-me": {
    en: {
      title: "Seattle Barbershop Near Me",
      subtitle: "Looking for a premium barbershop near you in Seattle? Joan Cruz Barbershop delivers luxury grooming to professionals across the city.",
      sections: [
        {
          heading: "Your Local Premium Barbershop in Seattle",
          paragraphs: [
            "When you search for a barbershop near you in Seattle, you're looking for more than convenience — you're looking for quality, consistency, and a grooming experience that matches your standards. Joan Cruz Barbershop was founded on the belief that every man deserves access to premium barbering services, regardless of whether he lives in Downtown Seattle, Capitol Hill, West Seattle, or the surrounding neighborhoods.",
            "Our Seattle barbershop is strategically located to serve professionals across the city. But what truly sets us apart isn't our location — it's the experience. From the moment you walk in, you'll notice the difference: a clean, modern space designed for focus and comfort, premium tools and products, and a master barber with over 15 years of experience dedicated to delivering results that exceed your expectations.",
          ],
        },
        {
          heading: "Why Local Matters",
          paragraphs: [
            "Having a trusted barbershop nearby in Seattle makes maintaining your grooming routine effortless. Regular appointments — typically every two to four weeks — keep your hair looking sharp and your style fresh. When your barber is accessible and convenient, you're more likely to stay on schedule and maintain the polished appearance that defines you professionally and personally.",
            "At Joan Cruz Barbershop, we make the process even easier with online booking. Reserve your preferred time slot in seconds, and arrive knowing that your barber already knows your style, your preferences, and exactly how to deliver the results you want. This personalized, relationship-driven approach is the cornerstone of our service philosophy.",
          ],
        },
        {
          heading: "Serving Every Corner of Seattle",
          paragraphs: [
            "Joan Cruz Barbershop proudly serves clients from all neighborhoods across the Seattle metropolitan area. Whether you're commuting from Downtown Seattle's business district, walking over from Capitol Hill's vibrant community, or driving in from West Seattle's residential neighborhoods, our barbershop is designed to be worth the trip.",
            "Our clients include tech professionals from South Lake Union, entrepreneurs from Pioneer Square, creatives from Fremont, and executives from Bellevue who make the drive because the quality justifies the journey. When you experience the precision, atmosphere, and professionalism that define Joan Cruz Barbershop, you'll understand why our clients remain loyal.",
          ],
        },
        {
          heading: "More Than a Haircut",
          paragraphs: [
            "A barbershop near you in Seattle should offer more than just a haircut. It should be a space where craftsmanship meets comfort, where every visit feels intentional, and where the results speak louder than any marketing. Joan Cruz Barbershop delivers on this promise with every appointment — precision fades, expert beard work, luxury shaves, and an overall grooming experience that's unmatched in Seattle.",
            "Stop searching for a barbershop near you and start experiencing the elevated standard. Book your appointment at Joan Cruz Barbershop in Seattle, Washington, and discover what premium men's grooming truly looks like.",
          ],
        },
      ],
    },
    es: {
      title: "Barbería cerca de mí en Seattle",
      subtitle: "¿Buscas una barbería premium cerca de ti en Seattle? Joan Cruz Barbershop ofrece servicios de lujo a profesionales de toda la ciudad.",
      sections: [
        {
          heading: "Tu barbería premium local en Seattle",
          paragraphs: [
            "Cuando buscas una barbería cerca de ti en Seattle, no solo buscas comodidad: buscas calidad, consistencia y una experiencia de cuidado personal que esté a la altura de tus estándares. Joan Cruz Barbershop nació de la convicción de que todo hombre merece acceso a servicios de barbería premium, ya sea que viva en el centro de Seattle, Capitol Hill, West Seattle o los vecindarios cercanos.",
            "Nuestra barbería de Seattle tiene una ubicación estratégica para atender a profesionales de toda la ciudad. Pero lo que realmente nos distingue no es la ubicación, sino la experiencia. Desde el momento en que entras, notarás la diferencia: un espacio limpio y moderno diseñado para tu comodidad, herramientas y productos premium, y un barbero profesional con más de 15 años de experiencia dedicado a ofrecer resultados que superen tus expectativas.",
          ],
        },
        {
          heading: "Por qué importa tener una barbería local",
          paragraphs: [
            "Tener una barbería de confianza cerca en Seattle hace que mantener tu rutina de cuidado personal sea sencillo. Las citas regulares, normalmente cada dos o cuatro semanas, mantienen tu cabello definido y tu estilo fresco. Cuando tu barbero está cerca y es accesible, es más fácil mantener tu calendario y la apariencia pulida que te define profesional y personalmente.",
            "En Joan Cruz Barbershop hacemos que el proceso sea aún más fácil con la reserva en línea. Reserva tu horario preferido en segundos y llega sabiendo que tu barbero ya conoce tu estilo, tus preferencias y exactamente cómo ofrecerte los resultados que deseas. Este enfoque personalizado y basado en la confianza es la base de nuestra filosofía de servicio.",
          ],
        },
        {
          heading: "Al servicio de cada rincón de Seattle",
          paragraphs: [
            "Joan Cruz Barbershop atiende con orgullo a clientes de todos los vecindarios del área metropolitana de Seattle. Ya viajes desde el distrito empresarial del centro, camines desde la vibrante comunidad de Capitol Hill o conduzcas desde las zonas residenciales de West Seattle, nuestra barbería está diseñada para que el trayecto valga la pena.",
            "Entre nuestros clientes hay profesionales de tecnología de South Lake Union, emprendedores de Pioneer Square, creativos de Fremont y ejecutivos de Bellevue que hacen el viaje porque la calidad lo justifica. Cuando experimentes la precisión, el ambiente y el profesionalismo que definen a Joan Cruz Barbershop, comprenderás por qué nuestros clientes se mantienen fieles.",
          ],
        },
        {
          heading: "Mucho más que un corte de cabello",
          paragraphs: [
            "Una barbería cerca de ti en Seattle debe ofrecer más que un simple corte de cabello. Debe ser un espacio donde la artesanía se una a la comodidad, donde cada visita tenga un propósito y donde los resultados hablen más que cualquier publicidad. Joan Cruz Barbershop cumple esta promesa en cada cita con degradados de precisión, arreglo experto de barba, afeitados de lujo y una experiencia de cuidado personal inigualable en Seattle.",
            "Deja de buscar una barbería cerca de ti y comienza a experimentar un estándar superior. Reserva tu cita en Joan Cruz Barbershop en Seattle, Washington, y descubre cómo es verdaderamente el cuidado masculino premium.",
          ],
        },
      ],
    },
  },
};
