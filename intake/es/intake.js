/* Cherishwyn — cuestionario en español: datos + ensamblador.
   ESPEJO EXACTO del intake.js en inglés (orden de Douglas, Nov 29, 2026):
   las mismas preguntas, en el mismo orden, con los mismos ids de campo,
   la misma estructura de opciones y el mismo flujo. Lo ÚNICO que cambia
   es el idioma — y la marca de idioma: assembleAnswers() agrega
   lang: "es" a las respuestas para que el reloj de órdenes y el
   generador sepan que esta carpeta se construye en español.
   Implementa INTAKE.md: 87 preguntas, más los agregados de construcción:
     + pronouns (Parte 0) — el generador lo necesita, o una carpeta para
       un padre diría "ella".
     + lista "watch" de señales de alerta (Parte 3).
     + los 17 agregados de la auditoría de Nov 27, 2026.
     + order_proof (Parte 0, se pregunta primero) — el "candado fuerte"
       (Douglas, Nov 27, 2026): el enlace del cuestionario es público,
       así que la primera pregunta pide el número de orden de Etsy o el
       correo del recibo de pago. Se hace una carpeta por orden; una
       entrega sin esto no se construye.
   Cada pregunta lleva una explicación en palabras simples de qué
   escribir y por qué se pregunta (el estándar Spell-It-Out).        */
"use strict";

const PARTS = [
  "Para quién es esta carpeta", "Los primeros 10 minutos", "Un día con tu ser querido",
  "Señales de alerta", "Medicamentos", "El equipo de cuidado", "Visitas al médico",
  "Entregar el cuidado", "El hospital", "La casa", "Papeles — dónde está cada cosa",
  "Si de repente no puedes estar", "La mascota de tu ser querido", "Tú, la persona que cuida",
];

const MED_FIELDS = [
  { key: "name", label: "Nombre del medicamento (de la etiqueta del frasco)" },
  { key: "strength", label: "Concentración (de la etiqueta, por ejemplo 500 mg)" },
  { key: "purpose", label: "Para qué es, en palabras simples" },
  { key: "when", label: "Cuándo se toma" },
  { key: "how", label: "Cómo se toma (¿con comida? ¿entero? ¿machacado?)" },
  { key: "prescriber", label: "Quién lo recetó" },
];

const PRELOADS = {
  bring: [
    "Esta carpeta",
    "Tarjetas del seguro médico",
    "El pastillero (o la lista de medicamentos de ahí)",
    "Una lista escrita de todo lo nuevo desde la última visita",
    "Cualquier registro de salud que lleves (azúcar en la sangre, sueño, síntomas)",
  ],
  bag_person: [
    "Pijama y una bata (su ropa propia)",
    "Los lentes Y el par de repuesto",
    "Aparatos auditivos + cargador",
    "Cepillo de dientes y sus artículos de aseo",
    "Esta carpeta",
    "Un cargador de teléfono",
  ],
};

/* type: text | textarea | choice-single | fields | list-text | list-obj |
   med-list | checklist | choice-detail | gate                        */
const QUESTIONS = [
  // ---------------------------------------------------------- Parte 0
  // AGREGADO DE CONSTRUCCIÓN (el candado, Nov 27, 2026): se pregunta primero, obligatorio.
  { id: "order_proof", part: 0, type: "text", required: true,
    q: "Tu número de orden — o el correo electrónico de tu recibo de pago",
    help: "Si compraste en Etsy, escribe tu número de orden de Etsy — está en tu confirmación de orden de Etsy. Si compraste en nuestro sitio web, escribe el correo electrónico que aparece en tu recibo de pago de Stripe. Hacemos una carpeta por cada orden, y así sabemos que de verdad es tu orden. Sin esto, tu carpeta no se puede hacer." },
  { id: "full_name", part: 0, type: "text",
    q: "¿Cuál es el nombre completo de tu ser querido?",
    help: "Escribe el nombre legal completo, tal como aparece en su tarjeta del seguro. Los médicos y los hospitales usan ese nombre." },
  { id: "called_name", part: 0, type: "text",
    q: "¿Cómo le dice la gente en realidad — el nombre al que responde?",
    help: "Un apodo o nombre corto, como “Maggie”. La carpeta usa ese nombre en todas partes, porque las personas que ayudan también deben usarlo." },
  { id: "pronouns", part: 0, type: "choice-single", options: ["ella", "él", "elle (neutro)"],
    q: "¿Qué palabras debe usar la carpeta para hablar de tu ser querido?",
    help: "Elige una. Cada página de la carpeta usará esas palabras, para que la carpeta suene bien cuando alguien la lea en voz alta." },
  { id: "dob", part: 0, type: "text",
    q: "¿Su fecha de nacimiento?",
    help: "Mes, día y año — por ejemplo, 14 de marzo de 1945. Los paramédicos y los hospitales preguntan esto primero." },
  { id: "caregiver", part: 0, type: "fields",
    fields: [{ key: "name", label: "Tu nombre completo" }, { key: "relationship", label: "Qué parentesco tienen (hija, hijo, esposo, esposa, amigo…)" }],
    q: "Tu nombre, ¿y qué parentesco tienes con tu ser querido?",
    help: "Tú eres la persona que está haciendo esta carpeta. Tu nombre va en la portada y en la página de emergencia." },
  { id: "cg_phone", part: 0, type: "text",
    q: "Tu número de teléfono — ¿el que debe sonar primero en una emergencia?",
    help: "Escribe el número que de verdad contestas, con el código de área. Va en la página de emergencia." },
  { id: "binder_home", part: 0, type: "text",
    q: "¿Dónde va a vivir esta carpeta en la casa?",
    help: "Elige un lugar exacto y escríbelo en palabras simples, como “en la encimera de la cocina, en la canasta azul junto al teléfono”. Esto se imprime en la portada para que cualquiera pueda encontrar la carpeta otra vez." },
  { id: "copies_to", part: 0, type: "list-text",
    q: "¿Quién más debe recibir una copia de esta carpeta cuando esté hecha?",
    help: "Agrega un nombre por línea — las personas que podrían ayudar, o que viven lejos. Tantos como quieras." },

  // ---------------------------------------------------------- Parte 1
  { id: "conditions", part: 1, type: "list-text",
    q: "Si un paramédico preguntara “¿qué tiene, en pocas palabras?”, ¿cuáles son sus principales problemas de salud?",
    help: "Un problema por línea, en palabras simples — “diabetes tipo 2” está perfecto. Escríbelo como lo dirías en voz alta." },
  { id: "allergies", part: 1, type: "list-obj",
    fields: [{ key: "item", label: "Alergia a" }, { key: "reaction", label: "Qué pasa (por ejemplo, le salen ronchas)" }],
    q: "¿A qué es alérgico tu ser querido — medicamentos, comidas, cualquier cosa? ¿Qué pasa cuando se expone a eso?",
    help: "Una alergia por entrada: qué es, y qué pasa. Si no se conoce ninguna alergia, agrega una entrada que diga “ninguna conocida”." },
  { id: "hospital", part: 1, type: "text",
    q: "¿Cuál es su hospital preferido?",
    help: "El hospital al que le dirías a una ambulancia que fuera. Escribe su nombre completo." },
  { id: "call_first", part: 1, type: "list-obj",
    fields: [{ key: "name", label: "Nombre" }, { key: "phone", label: "Teléfono" }],
    q: "¿Quiénes son las dos personas a las que hay que llamar primero, en orden, con sus números de teléfono?",
    help: "La primera persona primero. Nombre y teléfono de cada una. Esto se imprime al principio de la página de emergencia." },
  { id: "never_do", part: 1, type: "textarea",
    q: "¿Hay algo que una persona que ayuda NUNCA debe hacer — una comida, un medicamento, un movimiento, un tema?",
    help: "Las reglas firmes, escritas en palabras simples: “Nunca lo dejes solo en la bañera”. Esto se imprime en un cuadro rojo en la página de emergencia." },
  { id: "aids", part: 1, type: "choice-detail",
    choices: ["Lentes", "Aparatos auditivos", "Dentadura postiza", "Andador", "Bastón", "Silla de ruedas"],
    q: "¿Usa alguna de estas cosas a diario? ¿Dónde están los repuestos?",
    help: "Toca todo lo que usa. Después escribe dónde se guardan las cosas y dónde están los repuestos — una persona que ayuda no puede adivinar esto." },

  // ---------------------------------------------------------- Parte 2
  { id: "wake", part: 2, type: "textarea",
    q: "¿A qué hora se despierta normalmente, y cómo es una buena mañana, paso a paso?",
    help: "Cuéntalo en orden: despertarse, el baño, lavarse, vestirse, la primera bebida. Los detalles pequeños son los que más importan aquí — son los que hacen que la ayuda de un extraño se sienta como familia." },
  { id: "coffee", part: 2, type: "textarea",
    q: "¿Cómo toma su café o té — exactamente?",
    help: "La taza, el azúcar, la leche, la hora — exactamente significa exactamente. Este detalle tan pequeño es el que hace que una persona sustituta se sienta como familia y no como personal." },
  { id: "meals", part: 2, type: "textarea",
    q: "Cuéntame sobre las comidas: ¿qué come, cuándo, y qué va a rechazar?",
    help: "Desayuno, almuerzo, cena, meriendas, bebidas — horas y favoritos, y las comidas que van a regresar sin tocar." },
  { id: "swallow", part: 2, type: "textarea",
    q: "Seguridad al comer y beber: ¿tiene problemas para tragar, tose con las bebidas, hay comida que debe cortarse pequeña o ser blanda, bebidas que deben espesarse, dentadura puesta o fuera para comer?",
    help: "Solo lo que es verdad en su caso. Si comer no es ningún problema, escribe “ningún problema”. Una persona que lo alimente necesita saber esto antes de la primera comida, no después de un susto." },
  { id: "evening", part: 2, type: "textarea",
    q: "¿Cómo es la tarde y la noche — de la cena a la hora de dormir?",
    help: "Programas, rutinas, noches de baño, visitas, cómo se va calmando el día. Escríbelo en el orden en que pasa." },
  { id: "sleep", part: 2, type: "textarea",
    q: "¿A qué hora se acuesta, y qué tiene que pasar para que duerma bien?",
    help: "Luces prendidas o apagadas, vaso de agua, puertas, sonidos. Sea cual sea el ritual, escribe cada paso — una persona sustituta no puede inventarlo." },
  { id: "day_schedule", part: 2, type: "list-obj",
    fields: [{ key: "time", label: "Hora (por ejemplo 6:30 a. m.)" }, { key: "what", label: "Qué pasa" }],
    q: "El día de un vistazo: sigue el reloj — ¿a qué hora pasa cada cosa?",
    help: "Una línea por cosa: despertar, pastillas, desayuno, siesta, almuerzo, la hora difícil, cena, noches de baño, acostarse. Esto se imprime como un horario de una página con el que una persona pagada puede llevar el día." },
  { id: "help_level", part: 2, type: "textarea",
    q: "Cuéntame sobre bañarse, vestirse y moverse por la casa: ¿qué puede hacer solo tu ser querido, en qué necesita una mano, y qué debes hacer tú por él o ella?",
    help: "Sé honesto y específico — la bañera, los botones, las escaleras, los estantes. Esta página evita que una persona ayude demasiado, o demasiado poco." },
  { id: "personal_care", part: 2, type: "textarea",
    q: "Bañarse, vestirse y el baño, en detalle: ¿bañera o ducha — cada cuánto, con qué ayuda, en qué orden? Vestirse — ¿qué se pone primero, qué elige por su cuenta? El baño — ¿va solo, con horario, de noche? ¿Usa protectores, calzoncillos especiales o algún producto, y dónde se guardan?",
    help: "Los detalles que una persona que ayuda no puede adivinar y nunca debería tener que preguntar en el momento. Escríbelo en palabras simples — la dignidad vive en que estos detalles se manejen sin hacer un problema." },
  { id: "favorite", part: 2, type: "text",
    q: "¿Cuál es su programa, música o pasatiempo favorito — el que de verdad lo calma?",
    help: "Una línea está bien. Esta es la mejor herramienta de quien ayuda en una tarde difícil." },
  { id: "calms", part: 2, type: "textarea",
    q: "¿Qué lo calma cuando está molesto o ansioso? ¿Qué funciona de verdad?",
    help: "Solo lo que de verdad funciona, en el orden en que lo intentas. Este conocimiento vive en tu cabeza ahora mismo — la carpeta lo necesita." },
  { id: "upsets", part: 2, type: "textarea",
    q: "¿Qué lo molesta, lo asusta o lo altera — que un extraño no adivinaría?",
    help: "Ruidos, temas, que lo apuren, visitas sorpresa — lo que tú aprendiste a la mala, para que la próxima persona no tenga que aprenderlo así." },
  { id: "bad_day_signs", part: 2, type: "textarea",
    q: "¿Cómo se ve un día MALO con tu ser querido — cómo puede alguien darse cuenta temprano?",
    help: "Las primeras señales pequeñas, antes de que se vuelva un día difícil. Temprano es cuando la ayuda funciona mejor." },
  { id: "bad_day_help", part: 2, type: "textarea",
    q: "Cuando empieza un día malo, ¿qué ayuda, y en qué orden?",
    help: "Paso uno, paso dos, paso tres — y cuándo dejar de intentar y llamarte. Escríbelo como instrucciones, porque eso es lo que son." },
  { id: "hard_time", part: 2, type: "textarea",
    q: "¿Hay una hora del día que es más difícil — al final de la tarde, al anochecer, las noches? ¿Qué pasa y qué haces tú?",
    help: "Si hay una hora difícil, nombra las horas y lo que pasa en ellas, y exactamente qué haces tú al respecto." },
  { id: "loves_talking", part: 2, type: "textarea",
    q: "¿De qué le encanta hablar? ¿Qué historias cuenta?",
    help: "Los temas seguros y felices. Una persona que ayuda y sabe empezar estas conversaciones puede pasar casi cualquier tarde." },
  { id: "avoid_topics", part: 2, type: "text",
    q: "¿Hay palabras, nombres o temas que se deben evitar?",
    help: "Los temas delicados. Una línea está bien — esto se imprime como una advertencia clara en la página del día." },
  { id: "signals", part: 2, type: "textarea",
    q: "¿Cómo te deja saber que necesita el baño, que tiene dolor, o que tiene hambre — sobre todo si las palabras le cuestan trabajo?",
    help: "Las señales que tú lees sin pensar: una mirada, un movimiento, una pregunta repetida. Escribe cada necesidad y su señal." },
  { id: "communicates", part: 2, type: "textarea",
    q: "¿Cómo entiende mejor — frases cortas, una cosa a la vez, palabras escritas, dibujos? ¿Qué palabras o frases usas TÚ que funcionan?",
    help: "Tu manera exacta de decir las cosas: las frases que llegan, las que no. Una persona que le habla como tú le hablas consigue a una persona más calmada." },
  { id: "visitors", part: 2, type: "textarea",
    q: "Visitas: ¿quién es bienvenido, y cuándo? ¿Quién NO debe visitar — o solo cuando la familia está en casa? ¿Alguna regla para las visitas (llamar antes, no a ciertas horas)?",
    help: "Nombra a las personas bienvenidas y a las difíciles, en palabras simples. Esta página evita que una visita con buena intención llegue en la peor hora del día." },
  { id: "faith", part: 2, type: "textarea",
    q: "Su fe: iglesia o tradición de fe, prácticas que importan (oración, dar gracias, servicios, una visita del pastor o sacerdote), ¿y quién de la iglesia se mantiene en contacto?",
    help: "Solo lo que le importa a tu ser querido. Si la fe es una parte grande de quién es, una persona que ayuda debe saber cómo mantenerla en el día — y a quién llamar de la iglesia." },
  { id: "language", part: 2, type: "text",
    q: "Idiomas y raíces: ¿qué idiomas habla o entiende? ¿Palabras de otro idioma que todavía usa? ¿De dónde es, y qué costumbres o comidas de su crianza le importan?",
    help: "Una o dos líneas. Las personas a menudo buscan su primer idioma cuando están cansadas o confundidas — una persona que ayuda y sabe esto no se va a asustar." },
  { id: "night_waking", part: 2, type: "textarea",
    q: "Si se despierta de noche — confundido, necesitando el baño, llamando, tratando de levantarse — ¿qué haces tú, paso a paso?",
    help: "Tus pasos exactos, en orden: qué dices, qué revisas, cómo lo vuelves a calmar para dormir. Esto se imprime en la página de La Noche — la que una persona lee a las 2 a. m." },
  { id: "falls_transfers", part: 2, type: "textarea",
    q: "Caídas y movimientos: ¿se ha caído en el último año — cada cuánto, y se lastimó? ¿Y cómo lo ayudas a pararse, o a pasar de la cama a una silla — tu manera exacta?",
    help: "Sé exacto: dónde te paras tú, de qué se agarra tu ser querido, de qué nunca hay que jalar. Las caídas y los traslados son donde las personas que ayudan se lastiman y los seres queridos se caen — tu manera, escrita, evita las dos cosas." },

  // ---------------------------------------------------------- Parte 3
  { id: "rf_doctor", part: 3, type: "list-text",
    q: "¿Su médico ha dicho alguna vez “llámame enseguida si ves ___”? ¿Cuáles fueron esas cosas exactas?",
    help: "Una cosa por línea, con las palabras del médico lo mejor que las recuerdes. Imprimimos solo lo que el médico dijo — nunca agregamos nada nuestro." },
  { id: "rf_911", part: 3, type: "list-text",
    q: "¿Qué haría que TÚ llamaras al 911 sin dudarlo?",
    help: "Tu lista, de lo que tú conoces de esta persona. Una cosa por línea." },
  { id: "rf_normal", part: 3, type: "textarea",
    q: "¿Qué cambios son normales en tu ser querido, pero podrían hacer que un extraño se asuste?",
    help: "Sus cosas de cada día que parecen alarmantes pero no lo son. Esta página evita falsas alarmas — eso es la mitad de su valor." },
  { id: "rf_watch", part: 3, type: "list-text",
    q: "¿Qué cambios vale la pena vigilar y escribir, aunque no sean emergencias?",
    help: "Las cosas pequeñas: más siestas, comer menos, un moretón sin historia. Una por línea. Las personas que ayudan van a anotar estas cosas en el registro." },
  { id: "rf_fall", part: 3, type: "textarea",
    q: "Después de una caída: ¿qué te ha dicho su médico que hagas?",
    help: "Escribe la instrucción del médico tal como te la dio — cuándo ayudarlo a levantarse, y cuándo llamar al 911 en vez de eso." },
  { id: "rf_fever", part: 3, type: "text",
    q: "¿Tiene una regla para la fiebre — una temperatura a la que debes llamar? ¿Cuál es?",
    help: "Por ejemplo: “Llama al médico a 100.4°F o más”. Si el médico nunca dio una, escribe “no dieron ninguna regla”." },

  // ---------------------------------------------------------- Parte 4
  { id: "meds", part: 4, type: "med-list",
    q: "Haz una lista de cada medicamento que toma todos los días.",
    help: "Copia el nombre y la concentración de la etiqueta del frasco. Después, en palabras simples: para qué es, cuándo se toma, cómo se toma, y quién lo recetó. Un medicamento por entrada. Imprimimos tus palabras exactamente — nunca cambiamos una dosis." },
  { id: "supplements", part: 4, type: "med-list",
    q: "¿Toma vitaminas, suplementos, o cosas sin receta con regularidad?",
    help: "El mismo formulario que los medicamentos — también cuentan. Los médicos y los hospitales necesitan la lista completa, no solo las recetas." },
  { id: "asneeded", part: 4, type: "med-list",
    q: "¿Algún medicamento “solo cuando se necesita”?",
    help: "Para qué, cuánto, y cada cuánto como máximo — exactamente como está escrito en la etiqueta o en la instrucción del médico." },
  { id: "med_where", part: 4, type: "textarea",
    q: "¿Dónde se guardan los medicamentos? ¿Hay un pastillero — quién lo llena, y cuándo?",
    help: "Lugares exactos: el pastillero, los frascos originales, el gabinete. Una persona que ayuda a las 2 a. m. necesita esto escrito con claridad." },
  { id: "pharmacy", part: 4, type: "text",
    q: "¿Qué farmacia los prepara? Nombre, teléfono, dirección.",
    help: "Una línea: nombre, teléfono, dirección — más cualquier cosa especial, como entrega gratis a domicilio." },
  { id: "med_trick", part: 4, type: "textarea",
    q: "¿Algún medicamento que rechaza, escupe, o con el que batalla — y tu truco para eso?",
    help: "Tu truco ganado con esfuerzo, escrito. Esta sola respuesta le puede ahorrar a una persona sustituta una mañana muy mala." },

  // ---------------------------------------------------------- Parte 5
  { id: "team_primary", part: 5, type: "fields",
    fields: [{ key: "name", label: "Nombre del médico" }, { key: "org", label: "Clínica y dirección" },
             { key: "phone", label: "Teléfono" }, { key: "notes", label: "Cada cuánto tiene citas" }],
    fixedRole: "Atención primaria",
    q: "Médico de atención primaria: nombre, clínica, teléfono, dirección.",
    help: "El médico principal. En la última casilla, escribe cada cuánto tiene citas — “cada 3 meses”." },
  { id: "team_specialists", part: 5, type: "list-obj",
    fields: [{ key: "role", label: "Para qué es (por ejemplo, Neurólogo (memoria))" }, { key: "name", label: "Nombre" },
             { key: "org", label: "Clínica y dirección" }, { key: "phone", label: "Teléfono" },
             { key: "notes", label: "Cada cuánto tiene citas" }],
    q: "Cada especialista: para qué es, nombre, teléfono, cada cuánto tiene citas.",
    help: "Un especialista por entrada. “Para qué es” se vuelve el título en la carpeta." },
  { id: "team_other", part: 5, type: "list-obj",
    fields: [{ key: "role", label: "Tipo (Dentista / Médico de los ojos / Audición / Otro)" }, { key: "name", label: "Nombre" },
             { key: "org", label: "Clínica y dirección" }, { key: "phone", label: "Teléfono" },
             { key: "notes", label: "Notas (por ejemplo, lentes nuevos en marzo de 2026)" }],
    q: "Dentista, médico de los ojos, audición — ¿quiénes y dónde?",
    help: "Uno por entrada: el tipo, después el nombre, la clínica y el teléfono." },
  { id: "team_aides", part: 5, type: "list-obj",
    fields: [{ key: "role", label: "Su trabajo (por ejemplo, Ayudante de salud en casa)" }, { key: "name", label: "Nombre" },
             { key: "org", label: "Agencia y teléfono de la agencia" }, { key: "phone", label: "Su teléfono" },
             { key: "notes", label: "Horario (por ejemplo, martes y jueves por la mañana, 9–12)" }],
    q: "¿Hay un ayudante de salud en casa, un terapeuta, o una agencia ayudando? Nombre, teléfono de la agencia, horario.",
    help: "Una persona que ayuda por entrada. Si nadie ayuda todavía, deja esto vacío — puedes saltarlo." },
  { id: "med_history", part: 5, type: "textarea",
    q: "Su historial médico, la versión corta: cirugías pasadas, hospitalizaciones, y diagnósticos grandes a lo largo de los años — ¿qué, y más o menos cuándo?",
    help: "Unas pocas líneas son suficientes: “Apéndice fuera, 1978. Hospital por neumonía, 2019”. Los médicos nuevos y el personal del hospital siempre preguntan — esta página responde sin que tú estés en el cuarto." },
  { id: "insurance_main", part: 5, type: "fields",
    fields: [{ key: "plan", label: "Nombre del plan" }, { key: "last4", label: "Número de miembro — SOLO LOS ÚLTIMOS 4 DÍGITOS", last4: true }],
    q: "Su seguro médico principal: nombre del plan y número de miembro — SOLO los últimos 4 dígitos.",
    help: "Nunca escribas el número completo — la carpeta nunca lo guarda, a propósito. Solo el nombre del plan y los últimos 4 dígitos." },
  { id: "insurance_more", part: 5, type: "list-obj",
    fields: [{ key: "plan", label: "Nombre del plan" }, { key: "last4", label: "Número de miembro — SOLO LOS ÚLTIMOS 4 DÍGITOS", last4: true }],
    q: "Medicare, Medicaid, o planes adicionales — la misma regla de los últimos 4 dígitos.",
    help: "Un plan por entrada: nombre del plan, solo los últimos 4 dígitos." },

  // ---------------------------------------------------------- Parte 6
  { id: "bring", part: 6, type: "checklist", preload: "bring",
    q: "¿Qué llevas siempre a las citas?",
    help: "Empezamos la lista con las cosas estándar — ya están marcadas. Desmarca lo que no llevas, y agrega lo tuyo al final." },
  { id: "standing_q", part: 6, type: "list-text",
    q: "¿Cuáles son las preguntas que haces en cada visita, siempre?",
    help: "Las preguntas que nunca quieres olvidar en el consultorio. Una por línea." },
  { id: "next_visit", part: 6, type: "textarea",
    q: "¿Hay algo que estás vigilando y que el médico debe saber en la PRÓXIMA visita?",
    help: "Escríbelo ahora, mientras estás pensando en eso. Se imprime en la página de la visita para que no se pueda olvidar." },
  { id: "readings", part: 6, type: "text",
    q: "¿Tomas alguna medición en casa — azúcar en la sangre, presión arterial, peso, temperatura, oxígeno? ¿Qué, y cada cuánto?",
    help: "Una línea, como “Azúcar en la sangre mañana y noche; peso los viernes por la mañana”. La carpeta lleva una página de registro para esto — esta línea le dice a quien ayuda qué va en ese registro. Si no tomas ninguna, escribe “ninguna”." },
  { id: "tells_after", part: 6, type: "text",
    q: "¿A quién de la familia se le cuenta después de una visita, y quién lo cuenta?",
    help: "Una línea: quién se entera, quién lo cuenta, y cómo — mensaje de texto, llamada, chat de grupo." },
  { id: "family", part: 6, type: "list-obj",
    fields: [{ key: "name", label: "Nombre" }, { key: "who", label: "Quién es (hijo, vecino de 30 años…)" },
             { key: "does", label: "Qué hace en realidad" }],
    q: "¿Quién más ayuda con el cuidado — hermanos, vecinos, la iglesia, amigos? ¿Qué hace cada persona?",
    help: "Una persona por entrada: nombre, quién es, y qué hace en realidad. En la Edición Familiar, las primeras tres personas aquí también reciben sus propios juegos de tarjetas impresas." },

  // ---------------------------------------------------------- Parte 7
  { id: "trusted", part: 7, type: "text",
    q: "Si mañana tuvieras un día libre completo, ¿en quién confiarías para quedarse?",
    help: "El nombre — y por cuánto tiempo está probado: un día, un fin de semana." },
  { id: "must_go_right", part: 7, type: "list-text",
    q: "¿Cuáles son las tres cosas que DEBEN salir bien mientras no estás?",
    help: "Exactamente tres si puedes. Esto se imprime al principio de la lista de entrega, con tus palabras." },
  { id: "show_items", part: 7, type: "list-text",
    q: "Cosas para mostrar en persona: ¿qué le enseñarías físicamente en la casa a una persona que se quede, antes de irte?",
    help: "La caja de medicamentos, las cerraduras, el termostato, su silla — una por línea. Si hay que tocarlo para entenderlo, va aquí." },
  { id: "call_rules", part: 7, type: "textarea",
    q: "¿Cuándo debe llamarte una persona que se quede — y cuándo NO debe preocuparse por molestarte?",
    help: "Escribe los dos lados con claridad. Las personas que se quedan adivinan mal en las dos direcciones — esta página termina con las adivinanzas." },
  { id: "check_in", part: 7, type: "text",
    q: "¿A qué hora vas a comunicarte, y cómo — llamada, mensaje de texto?",
    help: "Una línea: “Mando un mensaje al mediodía y llamo a las 8”. La persona que se queda organiza su día alrededor de eso." },

  // ---------------------------------------------------------- Parte 8
  { id: "bag_person", part: 8, type: "checklist", preload: "bag_person",
    q: "¿Qué va en la bolsa del hospital para tu ser querido?",
    help: "Nuestra lista estándar ya está empezada para ti y ya está marcada — desmarca lo que no aplique, y agrega las cosas personales que solo tú conoces." },
  { id: "bag_caregiver", part: 8, type: "list-text",
    q: "¿Qué va en TU bolsa como persona que cuida?",
    help: "Cargador, ropa, tus propios medicamentos, meriendas, una libreta. Nadie le pregunta esto a la persona que cuida — los días de hospital son largos." },
  { id: "hospital_call", part: 8, type: "text",
    q: "¿A quién debe llamar el hospital además de ti?",
    help: "Nombre y teléfono. Esto se imprime en la página del hospital." },
  { id: "first_nights", part: 8, type: "text",
    q: "Después de cualquier hospitalización, ¿quién ayuda las primeras dos noches en casa?",
    help: "Nombres. Las primeras noches en casa son las más difíciles — esto se planea ahora, no se improvisa después." },

  // ---------------------------------------------------------- Parte 9
  { id: "hazards", part: 9, type: "textarea",
    q: "¿Hay peligros para tropezar, escaleras difíciles, o cuartos que son un problema?",
    help: "Camina la casa en tu mente, cuarto por cuarto. Nombra el lugar exacto — “escalón de la entrada, sin baranda”." },
  { id: "bathroom", part: 9, type: "choice-detail",
    choices: ["Barras de apoyo", "Silla para la ducha", "Asiento elevado para el inodoro", "Tapete antideslizante", "Regadera de mano"],
    q: "El baño: barras de apoyo, silla para la ducha, asiento elevado — ¿qué hay, qué falta?",
    help: "Toca lo que está instalado. Después escribe qué falta o qué es difícil — quien ayuda necesita saberlo antes de la hora del baño, no durante." },
  { id: "night", part: 9, type: "choice-detail",
    choices: ["Luces de noche", "Camino libre hasta el baño", "Teléfono junto a la cama", "Botón de alerta"],
    q: "La noche: ¿hay luces de noche, un camino libre hasta el baño, un teléfono o botón de alerta junto a la cama?",
    help: "Toca lo que es verdad esta noche. Después agrega cualquier otra cosa sobre la noche — puertas, sonidos, que se levanta y camina." },
  { id: "kitchen", part: 9, type: "textarea",
    q: "La cocina: hábitos con la estufa, apagado automático, ¿algo que no debe usar solo tu ser querido?",
    help: "Lo que puede usar con seguridad, lo que no puede, y dónde viven las cosas peligrosas." },
  { id: "doors", part: 9, type: "textarea",
    q: "Puertas, cerraduras, salidas de noche: ¿qué debe saber quien ayuda sobre las puertas en la noche?",
    help: "Qué puertas se cierran con llave, cuáles se atascan, quién ha intentado qué. Escríbelo en palabras simples — la persona de la noche te lo va a agradecer." },
  { id: "supplies", part: 9, type: "text",
    q: "¿Dónde están las linternas, el botiquín de primeros auxilios y las baterías extra?",
    help: "Lugares exactos. En la oscuridad, “el cajón” no es una respuesta — di qué cajón." },
  { id: "driving", part: 9, type: "text",
    q: "Manejar: ¿tu ser querido todavía maneja? Si no, ¿dónde están las llaves, y qué le dices cuando pide manejar?",
    help: "Una o dos líneas. Quien ayuda necesita saberlo antes de que salga la pregunta — y tus palabras para eso, para que no se vuelva una discusión." },
  { id: "house_systems", part: 9, type: "textarea",
    q: "Cómo funciona la casa: sistema de alarma (¿hay uno, y dónde se guardan sus instrucciones — nunca el código)? ¿El termostato? ¿La caja de interruptores? ¿La llave de paso del agua? ¿Algún aparato que tenga su truco?",
    help: "Solo lugares y cómo se hace — nunca un código o una combinación. Las cosas que tendrías que mostrarle a alguien que cuide la casa en los primeros cinco minutos." },

  // ---------------------------------------------------------- Parte 10
  { id: "pw_cards", part: 10, type: "text",
    q: "¿Dónde se guardan sus tarjetas del seguro?",
    help: "El lugar exacto — “su bolsa, bolsillo del frente”. Toda esta parte es solo lugares: nunca números, nunca los documentos en sí." },
  { id: "pw_id", part: 10, type: "text",
    q: "¿Dónde se guarda su identificación con foto?",
    help: "El lugar exacto, una línea." },
  { id: "pw_directive", part: 10, type: "textarea",
    q: "¿Tiene un poder notarial para salud / directriz anticipada? ¿Dónde vive la copia firmada, y quién más tiene una copia?",
    help: "Solo lugares y nombres. Nunca te vamos a pedir que subas, copies o escribas el documento en sí — la carpeta solo registra dónde vive." },
  { id: "pw_legal2", part: 10, type: "text",
    q: "Su testamento, y cualquier formulario POLST o DNR: ¿dónde viven las copias firmadas, y quién más tiene una?",
    help: "Solo lugares y nombres — nunca los documentos en sí. Si no tiene ninguno, escribe “ninguno”." },
  { id: "pw_deed", part: 10, type: "text",
    q: "¿Dónde se guardan la escritura de la casa, el título del carro y las pólizas de seguro?",
    help: "La caja, el cajón, la caja de seguridad del banco — dónde, en una línea." },
  { id: "pw_safe", part: 10, type: "text",
    q: "¿Hay una caja fuerte o una caja con llave? ¿Quién sabe dónde está la llave o la combinación (no la combinación en sí)?",
    help: "Nunca escribas la combinación. Solo quién sabe dónde encontrarla." },
  { id: "pw_lawyer", part: 10, type: "text",
    q: "¿Quién es su abogado, si tiene uno? Nombre y teléfono.",
    help: "Si no hay abogado, escribe “ninguno”." },
  { id: "pw_banks", part: 10, type: "text",
    q: "Lugares de bancos y cuentas — solo nombres de bancos, nunca números de cuenta.",
    help: "Solo nombres de bancos. Esta página existe para que la familia pueda encontrar las cosas en el peor día, no en el mejor." },
  { id: "pw_bills", part: 10, type: "text",
    q: "¿Quién maneja su dinero y sus cuentas del día a día? ¿Dónde viven las cuentas y los estados de cuenta?",
    help: "Un nombre y un lugar: “Yo; la caja de las cuentas está en el escritorio del cuarto extra”. Solo nombres y lugares — nunca un número de cuenta." },
  { id: "pw_final", part: 10, type: "text",
    q: "Deseos finales: ¿hay una carta o documento donde escribió lo que quiere al final — y dónde vive? Si el cuidado de hospicio llegara a ser parte del cuidado, ¿hay una agencia a la que la familia llamaría primero?",
    help: "Solo lugares y nombres — los deseos en sí se quedan en su propio documento. Si no hay carta y no hay agencia elegida, escribe “todavía no se ha decidido” — esa es una respuesta honesta y útil." },
  { id: "after_loss", part: 10, type: "textarea",
    q: "Si llega el peor día: después de la llamada de emergencia, ¿a quién se llama, en qué orden? ¿Nombre y teléfono de la funeraria? ¿Del pastor o sacerdote? ¿La lista de la familia?",
    help: "Difícil de escribir, más difícil de improvisar. Nombres y números de teléfono en orden de llamada. Ese día, nadie debería tener que buscar nada de esto." },

  // ---------------------------------------------------------- Parte 11
  { id: "bk_first", part: 11, type: "text",
    q: "Si tú estuvieras en el hospital esta noche, ¿quién es la PRIMERA persona a la que hay que llamar?",
    help: "Nombre y teléfono. Esta es la página que la carpeta de nadie más tiene — el plan para el día en que TÚ eres la emergencia." },
  { id: "bk_second", part: 11, type: "text",
    q: "¿Quién es la segunda persona, si no se puede localizar a la primera?",
    help: "Nombre y teléfono." },
  { id: "bk_stay", part: 11, type: "fields",
    fields: [{ key: "first_night", label: "Quién puede quedarse la primera noche" }, { key: "first_week", label: "Quién puede hacerse cargo por una semana" }],
    q: "¿Quién puede quedarse la primera noche? ¿Quién puede hacerse cargo por una semana?",
    help: "Dos respuestas: la persona de la primera noche, y la persona de la semana completa. Normalmente son personas diferentes." },
  { id: "bk_keys", part: 11, type: "text",
    q: "¿Quién tiene una llave de la casa? ¿Quién sabe dónde está escrito el código de la alarma?",
    help: "Solo nombres — nunca el código en sí." },
  { id: "bk_unknown", part: 11, type: "textarea",
    q: "¿Qué NO sabría una persona de respaldo que le haría daño en las primeras 24 horas?",
    help: "Las trampas: la hora difícil del día, la pastilla escondida, la única regla. Escríbelo como una advertencia a un amigo — porque eso es lo que es." },
  { id: "bk_owninfo", part: 11, type: "text",
    q: "¿Dónde está TU propia información de emergencia — tu médico, tus medicamentos, tu tarjeta del seguro?",
    help: "Si tú eres el paciente, la persona de respaldo también necesita encontrar TU información. Di dónde vive." },

  // ---------------------------------------------------------- Parte 12
  { id: "has_pet", part: 12, type: "gate",
    q: "¿Tu ser querido tiene una mascota?",
    help: "Si sí, la carpeta recibe una página de la mascota — las personas que se quedan se olvidan de las mascotas, y las mascotas no pueden hablar por sí mismas. Si no, saltamos esta parte." },
  { id: "pet_basics", part: 12, type: "fields", petOnly: true,
    fields: [{ key: "name", label: "Nombre de la mascota" }, { key: "kind", label: "Tipo y edad (por ejemplo, mezcla de beagle, 9 años)" },
             { key: "vet", label: "Nombre del veterinario, clínica y teléfono" }],
    q: "¿Nombre de la mascota, tipo, edad? ¿Nombre y teléfono del veterinario?",
    help: "Tres respuestas cortas: la mascota, qué es, y el veterinario con teléfono." },
  { id: "pet_food", part: 12, type: "text", petOnly: true,
    q: "¿Qué come, cuánto, cuándo? ¿Dónde se guarda la comida?",
    help: "Cantidades y horas, y dónde vive el contenedor de la comida. Una persona que se quede no va a adivinar las porciones." },
  { id: "pet_notes", part: 12, type: "textarea", petOnly: true,
    q: "¿Algún medicamento, manía, miedo o regla (puertas, patio, otros animales)?",
    help: "Miedo a los truenos, hábitos de escaparse, la pastilla escondida en crema de maní — la versión de la mascota de la lista de nunca hacer." },
  { id: "pet_week", part: 12, type: "text", petOnly: true,
    q: "Si nadie de la familia pudiera quedarse con la mascota por una semana, ¿quién lo haría?",
    help: "Un nombre. Planeado ahora es mejor que una carrera después." },

  // ---------------------------------------------------------- Parte 13
  { id: "cg_break", part: 13, type: "textarea",
    q: "¿Cómo se ve un descanso de verdad para ti — y cuándo fue la última vez que tuviste uno?",
    help: "Sé específico: un día, un fin de semana, una mañana. Si la respuesta honesta es “no me acuerdo”, escribe eso — esta página tiene permiso de decir la verdad." },
  { id: "cg_onehour", part: 13, type: "text",
    q: "¿Quién podría darte una hora esta semana si se lo pidieras?",
    help: "Un nombre. Pedirlo es la parte difícil — la carpeta lo pide por ti." },
  { id: "cg_warning", part: 13, type: "list-text",
    q: "¿Cuáles son TUS señales de aviso de que estás funcionando en vacío?",
    help: "Una por línea — las señales que alguien que te quiere podría notar. Se imprimen en tu página para que esa persona pueda actuar." },
  { id: "cg_doctor", part: 13, type: "text",
    q: "¿Nombre y teléfono de tu propio médico? ¿Tus medicamentos, en breve?",
    help: "Una o dos líneas. Tu página de la carpeta también lleva tu información." },
  { id: "anything_else", part: 13, type: "textarea",
    q: "¿Algo más — lo que sea — que la próxima persona que tenga esta carpeta en las manos debe saber?",
    help: "El espacio para todo lo demás. La persona, no el diagnóstico: quién es, qué ama, qué lo hace ser él o ella. Termina la carpeta con el ser humano." },
];

function sanitizeLast4(v) {
  const digits = String(v == null ? "" : v).replace(/\D/g, "").slice(-4);
  return digits ? "…" + digits : "";
}

function str(raw, id) { const v = raw[id]; return typeof v === "string" ? v : ""; }
function arr(raw, id) { const v = raw[id]; return Array.isArray(v) ? v : []; }
function obj(raw, id) { const v = raw[id]; return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }

function choiceDetail(raw, id) {
  const v = obj(raw, id);
  const segs = [];
  if (Array.isArray(v.choices) && v.choices.length) segs.push(v.choices.join(", "));
  if (v.detail) segs.push(v.detail);
  return segs.join(". ");
}

function cleanObjList(list, fields) {
  return (Array.isArray(list) ? list : []).map((e) => {
    const out = {};
    fields.forEach((f) => { out[f] = e && e[f] ? String(e[f]) : ""; });
    return out;
  }).filter((e) => fields.some((f) => e[f] !== ""));
}

function assembleAnswers(raw) {
  raw = raw || {};
  const primary = obj(raw, "team_primary");
  const team = [];
  if (primary.name) team.push({ role: "Atención primaria", name: primary.name || "", org: primary.org || "",
                                phone: primary.phone || "", notes: primary.notes || "" });
  cleanObjList(raw.team_specialists, ["role", "name", "org", "phone", "notes"]).forEach((e) => team.push(e));
  cleanObjList(raw.team_other, ["role", "name", "org", "phone", "notes"]).forEach((e) => team.push(e));
  cleanObjList(raw.team_aides, ["role", "name", "org", "phone", "notes"]).forEach((e) => team.push(e));

  const insMain = obj(raw, "insurance_main");
  const insurance = [];
  if (insMain.plan) insurance.push({ plan: insMain.plan, last4: sanitizeLast4(insMain.last4) });
  cleanObjList(raw.insurance_more, ["plan", "last4"]).forEach((e) =>
    insurance.push({ plan: e.plan, last4: sanitizeLast4(e.last4) }));

  const medFields = MED_FIELDS.map((f) => f.key);
  const medications = [];
  ["meds", "supplements", "asneeded"].forEach((id) =>
    cleanObjList(raw[id], medFields).forEach((m) => medications.push(m)));

  const bkStay = obj(raw, "bk_stay");
  const cg = obj(raw, "caregiver");
  const petB = obj(raw, "pet_basics");

  const answers = {
    // Marca de idioma (agregado del espejo en español, Nov 29, 2026):
    // el reloj de órdenes y el generador construyen esta carpeta en español.
    lang: "es",
    loved_one: {
      full_name: str(raw, "full_name"), called_name: str(raw, "called_name"),
      date_of_birth: str(raw, "dob"), pronouns: str(raw, "pronouns") || "ella",
    },
    caregiver: { name: cg.name || "", relationship: cg.relationship || "", phone: str(raw, "cg_phone") },
    binder_home: str(raw, "binder_home"),
    copies_to: arr(raw, "copies_to").slice(),
    conditions: arr(raw, "conditions").slice(),
    allergies: cleanObjList(raw.allergies, ["item", "reaction"]),
    preferred_hospital: str(raw, "hospital"),
    call_first: cleanObjList(raw.call_first, ["name", "phone"]),
    never_do: str(raw, "never_do"),
    aids: choiceDetail(raw, "aids"),
    day: {
      wake: str(raw, "wake"), coffee: str(raw, "coffee"), meals: str(raw, "meals"),
      evening: str(raw, "evening"), sleep: str(raw, "sleep"), help_level: str(raw, "help_level"),
    },
    favorite_show: str(raw, "favorite"),
    calms: str(raw, "calms"), upsets: str(raw, "upsets"), avoid_topics: str(raw, "avoid_topics"),
    bad_day_signs: str(raw, "bad_day_signs"), bad_day_help: str(raw, "bad_day_help"),
    hard_time: str(raw, "hard_time"), loves_talking: str(raw, "loves_talking"),
    signals: str(raw, "signals"),
    day_schedule: cleanObjList(raw.day_schedule, ["time", "what"]),
    swallow: str(raw, "swallow"), personal_care: str(raw, "personal_care"),
    communicates: str(raw, "communicates"), visitors: str(raw, "visitors"),
    faith: str(raw, "faith"), language: str(raw, "language"),
    night_waking: str(raw, "night_waking"), falls_transfers: str(raw, "falls_transfers"),
    med_history: str(raw, "med_history"), readings_home: str(raw, "readings"),
    driving: str(raw, "driving"), after_loss: str(raw, "after_loss"),
    red_flags: {
      call_911: arr(raw, "rf_911").slice(), call_doctor: arr(raw, "rf_doctor").slice(),
      watch: arr(raw, "rf_watch").slice(), after_fall: str(raw, "rf_fall"),
      fever_rule: str(raw, "rf_fever"), normal_for_her: str(raw, "rf_normal"),
    },
    medications,
    med_notes: [str(raw, "med_where"), str(raw, "med_trick")].filter(Boolean).join(" "),
    pharmacy: str(raw, "pharmacy"),
    care_team: team,
    insurance,
    visit: {
      bring: arr(raw, "bring").slice(), standing_questions: arr(raw, "standing_q").slice(),
      next_visit_note: str(raw, "next_visit"),
    },
    tells_after_visit: str(raw, "tells_after"),
    family: cleanObjList(raw.family, ["name", "who", "does"]),
    handoff: {
      trusted: str(raw, "trusted"), must_go_right: arr(raw, "must_go_right").slice(),
      show_items: arr(raw, "show_items").slice(), call_rules: str(raw, "call_rules"),
      check_in: str(raw, "check_in"),
    },
    hospital: {
      bag_person: arr(raw, "bag_person").slice(), bag_caregiver: arr(raw, "bag_caregiver").slice(),
      hospital_call_besides: str(raw, "hospital_call"), first_nights_help: str(raw, "first_nights"),
    },
    house: {
      hazards: str(raw, "hazards"), bathroom: choiceDetail(raw, "bathroom"),
      night: choiceDetail(raw, "night"), kitchen: str(raw, "kitchen"),
      doors: str(raw, "doors"), supplies: str(raw, "supplies"),
      house_systems: str(raw, "house_systems"),
    },
    paperwork: {
      insurance_cards: str(raw, "pw_cards"), photo_id: str(raw, "pw_id"),
      directive: str(raw, "pw_directive"), deed_titles: str(raw, "pw_deed"),
      safe: str(raw, "pw_safe"), lawyer: str(raw, "pw_lawyer"), banks: str(raw, "pw_banks"),
      will_polst: str(raw, "pw_legal2"), bills: str(raw, "pw_bills"),
      final_wishes: str(raw, "pw_final"),
    },
    backup: {
      first_call: str(raw, "bk_first"), second_call: str(raw, "bk_second"),
      first_night: bkStay.first_night || "", first_week: bkStay.first_week || "",
      keys: str(raw, "bk_keys"), wouldnt_know: str(raw, "bk_unknown"),
      caregiver_own_info: str(raw, "bk_owninfo"),
    },
    caregiver_page: {
      break_looks_like: str(raw, "cg_break"), one_hour: str(raw, "cg_onehour"),
      warning_signs: arr(raw, "cg_warning").slice(), own_doctor: str(raw, "cg_doctor"),
    },
    anything_else: str(raw, "anything_else"),
  };
  if (raw.has_pet) {
    answers.pet = {
      name: petB.name || "", kind: petB.kind || "", vet: petB.vet || "",
      food: str(raw, "pet_food"), notes: str(raw, "pet_notes"), week_care: str(raw, "pet_week"),
    };
  }
  // El candado (agregado de construcción): solo va cuando se dio, para que
  // una entrega sin él se vea sin emparejar claramente.
  const proof = str(raw, "order_proof");
  if (proof) answers.order_proof = proof;
  return answers;
}

function defaultRaw() {
  return { bring: PRELOADS.bring.slice(), bag_person: PRELOADS.bag_person.slice() };
}

/* ------------------------------------------------ códec guardar-y-volver
   Un código para volver lleva todo el estado guardado (respuestas, lugar,
   correo) como JSON UTF-8 en base64url, con el prefijo "CW1.". La misma
   cadena funciona de tres maneras: como el final de un enlace para volver
   (#r=<code>), pegada completa en la casilla de restaurar, o el enlace
   completo pegado — decodeResume encuentra el código dentro de cualquiera
   de ellos. Funciones puras: la página y la prueba de Node ejecutan este
   mismo código.                                                       */
function b64urlEncode(str) {
  let b64;
  if (typeof Buffer !== "undefined") {
    b64 = Buffer.from(str, "utf8").toString("base64");
  } else {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    b64 = btoa(bin);
  }
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlDecode(s) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  if (typeof Buffer !== "undefined") return Buffer.from(b64, "base64").toString("utf8");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function encodeResume(state) {
  const payload = { v: 1, raw: state.raw || {}, idx: state.idx || 0, email: state.email || "" };
  return "CW1." + b64urlEncode(JSON.stringify(payload));
}
function decodeResume(text) {
  let s = String(text == null ? "" : text).trim();
  const marker = s.indexOf("#r=");
  if (marker >= 0) s = s.slice(marker + 3);
  else if (s.indexOf("r=") >= 0 && s.indexOf(".") < 0) s = s.slice(s.indexOf("r=") + 2);
  s = s.split("&")[0].split(/\s/)[0];
  if (s.indexOf("CW1.") === 0) s = s.slice(4);
  if (!s) throw new Error("Ese código se ve vacío. Pega el código completo o el enlace completo.");
  let payload;
  try { payload = JSON.parse(b64urlDecode(s)); }
  catch (e) { throw new Error("Ese código no funcionó. Revisa que hayas copiado todo completo, y trata otra vez."); }
  if (!payload || typeof payload !== "object" || !payload.raw || typeof payload.raw !== "object")
    throw new Error("Ese código no traía ninguna respuesta. Revisa que hayas copiado todo completo.");
  return { raw: payload.raw, idx: payload.idx || 0, email: payload.email || "" };
}
const RESUME = { encode: encodeResume, decode: decodeResume };

const INTAKE = { PARTS, QUESTIONS, PRELOADS, MED_FIELDS, assembleAnswers, defaultRaw, sanitizeLast4, RESUME };
if (typeof module !== "undefined" && module.exports) module.exports = INTAKE;
if (typeof window !== "undefined") window.INTAKE = INTAKE;
