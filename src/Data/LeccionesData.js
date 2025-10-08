import EspacioConfinado from "../assets/EspacioConfinado.webp"
import riesgos_atmosfericos from "../assets/riesgos_atmosfericos.png"
import riesgos_fisicos from "../assets/riesgos_fisicos.jpg"
import  herramientas_deteccion from "../assets/herramientas_deteccion.jpg"
import Reglamentos from "../assets/Reglamentos.jpg"
import tolva from "../assets/tolva.jpg"
import permiso_entrada from "../assets/permiso_entrada.jpg"
import señalizacion from "../assets/señalizacion.jpg"
import supervisor from "../assets/supervisor.png"
import equipo_proteccion from "../assets/equipo_proteccion.jpg"
import deteccion_gases from "../assets/deteccion_gases.jpg"
import sistema_rescate from "../assets/sistema_rescate.png"
import actuacion from "../assets/actuacion.webp"
import rescate_basico from "../assets/rescate_basico.jpg"
import brigadas from "../assets/brigadas.jpg"


//Esto es un diccionario, donde estan todo el contenido a mostrar en el Leccion.jsx
const leccionesData = {
  1: {
    tituloModulo: "Introducción a los Espacios Confinados",
    lecciones: {
      1: {
        titulo: "¿Qué es un espacio confinado?",
        introduccion: `Un espacio confinado no es simplemente un lugar cerrado. Es un entorno 
        con condiciones que restringen la entrada o salida, dificultan la ventilación y pueden 
        generar atmósferas peligrosas. Entender su definición es el primer paso para prevenir 
        accidentes laborales graves.`,
        imagen: EspacioConfinado,
        desarrollo: `Según la Resolución 0491 de 2020 (Colombia) y normativas internacionales
        como la OSHA 29 CFR 1910.146, un espacio confinado es aquel que:`,
        lista: [
          "Posee entradas o salidas limitadas.",
          "Tiene ventilación natural insuficiente.",
          "No está diseñado para la ocupación continua.",
          "Puede contener atmósferas peligrosas o riesgos físicos."

        ],
        ejemplo: `Tanques, silos, pozos o túneles.`,

      },
      2: {
        titulo: "Normas y reglamentos básicos",
        introduccion: `Las normas sobre espacios confinados establecen los requisitos mínimos 
        para garantizar la seguridad. Conocerlas permite actuar bajo el marco legal y técnico 
        adecuado.`,
        imagen: Reglamentos,
        desarrollo: `En Colombia, la Resolución 0491 de 2020 regula el trabajo en espacios confinados. Otras normas de referencia son:`,
        lista: [
          "Permiso de trabajo antes del ingreso.",
          "Monitoreo atmosférico.",
          "Vigía de seguridad.",
          "Plan de rescate documentado.",
          "Capacitación periódica."

        ],
        ejemplo: `Una auditoría HSE detecta falta de permisos en un pozo séptico. La empresa fue sancionada y debió suspender actividades.`,
      },
      3: {
        titulo: "Ejemplos reales",
        introduccion: `Estudiar casos reales es una de las formas más efectivas de aprender. Permite comprender los errores humanos, las fallas de procedimiento y cómo prevenirlas.`,
        imagen: tolva,
        desarrollo: `Casos comunes incluyen:`,
        lista: [
          "Falta de detección de gases.",
          "Ausencia de permiso de trabajo.",
          "Ingreso sin ventilación ni supervisión."

        ],
        ejemplo: `En una planta de alimentos, el mantenimiento de una tolva se realizó con permiso y ventilación adecuada. El trabajo fue exitoso y sin incidentes, una muestra de cómo la planificación salva vidas.`,
      },
    },
  },

  2: {
    tituloModulo: "Identificación de Riesgos y peligro",
    lecciones: {
      1: {
        titulo: "Riesgos atmosféricos",
        introduccion: `El aire dentro de un espacio confinado puede ser mortal. La falta de oxígeno, gases tóxicos o explosivos son causas frecuentes de muerte.`,
        imagen: riesgos_atmosfericos,
        desarrollo: `Tipos de riesgos:`,
        lista: [
          "Deficiencia de oxígeno (<19.5%)",
          "Exceso de oxígeno (>23.5%) → riesgo de incendio.",
          "Gases tóxicos: CO, H₂S, NH₃.",
          "Gases inflamables: metano, propano."
        ],
        ejemplo: `Un trabajador midió el interior de un tanque y detectó solo 17% de oxígeno. Se ventiló antes de entrar, evitando un accidente.`,

      },
      2: {
        titulo: "Riesgos físicos y mecánicos",
        introduccion: `Además de los gases, existen peligros físicos como atrapamiento o caídas.`,
        imagen: riesgos_fisicos,
        desarrollo: `Pueden existir:`,
        lista: [
          "Golpes o atrapamientos con maquinaria.",
          "Caídas al mismo o distinto nivel.",
          "Temperaturas extremas.",
          "Ruido, iluminación deficiente o resbalones."
        ],
        ejemplo: `Durante la limpieza de una tolva, un operario fue atrapado por el sinfín que no fue bloqueado. El error: no aplicar “bloqueo y etiquetado” (LOTO).`,

      },
      3: {
        titulo: "Herramientas de detección",
        introduccion: `Las mediciones son la base de una entrada segura. Los instrumentos adecuados permiten conocer el ambiente antes de ingresar.`,
        imagen: herramientas_deteccion,
        desarrollo: `Algunas de estas herramientas son: `,
        lista: [
          "Detectores multigás: O₂, CO, H₂S, explosividad.",
          "Tubos colorimétricos: gases específicos.",
          "Termómetros y anemómetros: temperatura y flujo de aire.",
          "Registros: resultados antes y durante la labor."
        ],
        ejemplo: `El uso continuo del detector alertó un aumento repentino de CO(monóxido de carbono). La evacuación inmediata evitó intoxicaciones.`,

      },
    },
  },

  3: {
    tituloModulo: "Procedimientos de Trabajo Seguro",
    lecciones: {
      1: {
        titulo: "Permisos de entrada",
        introduccion: `El permiso de trabajo es el documento más importante antes de ingresar. Es un control administrativo que asegura que se cumplieron todas las verificaciones.`,
        imagen: permiso_entrada,
        desarrollo: `Debe incluir:`,
        lista: [
          "Identificación del espacio.",
          "Resultados de medición atmosférica.",
          "Nombres del personal autorizado.",
          "Vigencia y firma del supervisor."
        ],
        ejemplo: `Un supervisor negó la entrada por falta de firma y medición. Esa decisión evitó una tragedia.`,

      },
      2: {
        titulo: "Roles (vigía, supervisor, trabajador)",
        introduccion: `Cada persona tiene funciones específicas dentro del procedimiento. El trabajo en equipo es vital.`,
        imagen: supervisor,
        desarrollo: `Son:`,
        lista: [
          "Supervisor: autoriza y verifica condiciones.",
          "Vigía: permanece fuera, supervisa y comunica.",
          "Trabajador: ejecuta tareas siguiendo procedimientos.",
        ],
        ejemplo: `Durante un mantenimiento, el vigía detectó un cambio en la lectura del detector y ordenó la evacuación. Su rol salvó vidas.`,

      },
      3: {
        titulo: "Señalización y ventilación",
        introduccion: `Mantener el ambiente seguro y comunicar los riesgos son tareas constantes.`,
        imagen: señalizacion,
        desarrollo: `Por ejemplo: `,
        lista: [
          "Señales de advertencia y prohibición visibles.",
          "Ventilación forzada para renovar el aire.",
          "Termómetros y anemómetros: temperatura y flujo de aire.",
          "Monitoreo continuo durante la labor."
        ],
        ejemplo: `En un colector, la ventilación previa redujo CO₂ al nivel seguro. Se logró trabajar sin riesgo.`,

      },
    },
  },

  4: {
    tituloModulo: "Equipos de protección y Herramientas",
    lecciones: {
      1: {
        titulo: "Equipos de protección personal (EPP)",
        introduccion: `El EPP es la última barrera de protección frente a los riesgos de un espacio confinado. Incluye elementos como casco, guantes, botas y protección respiratoria, que deben seleccionarse según el tipo de riesgo. Su correcto uso es vital para proteger la vida del trabajador.`,
        imagen: equipo_proteccion,
        desarrollo: `El EPP es el conjunto de elementos que protegen al trabajador de accidentes graves. Para espacios confinados se utilizan:`,
        lista: [
          "Casco, guantes, botas dieléctricas.",
          "Arnés de cuerpo completo.",
          "Protección respiratoria según gas detectado."
        ],
        ejemplo: `Un operario usó mascarilla con filtro equivocado para H₂S y sufrió intoxicación. La selección correcta es vital.`,

      },
      2: {
        titulo: "Equipos de detección de gases",
        introduccion: `Antes de ingresar a un espacio confinado, es fundamental evaluar la atmósfera interna. Los equipos de detección permiten identificar gases tóxicos, inflamables o falta de oxígeno, evitando accidentes antes de que sucedan.`,
        imagen: deteccion_gases,
        desarrollo: `Los equipos de detección son instrumentos que miden continuamente la composición del aire:`,
        lista: [
          "Detectores multigás portátiles: permiten identificar O₂, CO, H₂S y gases inflamables simultáneamente.",
          "Tubos colorimétricos: se usan para medir gases específicos que los detectores portátiles no cubren.",
          "Calibración diaria: asegura que los equipos entreguen mediciones precisas.",
          "Registro de resultados: documentación obligatoria antes, durante y después del trabajo."
        ],
        ejemplo: `Un detector mal calibrado dio lectura errónea; el ingreso se suspendió a tiempo, evitando una tragedia.`,

      },
      3: {
        titulo: "Sistemas de rescate (arnés, trípode, línea de vida)",
        introduccion: `Incluso con todas las precauciones, pueden ocurrir accidentes. Conocer los sistemas de rescate y su correcta instalación es esencial para salvar vidas sin poner en riesgo al equipo de rescate.`,
        imagen: sistema_rescate,
        desarrollo: `Los sistemas de rescate permiten extraer a un trabajador de manera segura: `,
        lista: [
          "Arnés con punto dorsal: distribuye el peso y permite izado vertical.",
          "Trípode o sistema retráctil: se coloca sobre la abertura del espacio confinado, facilitando rescate sin ingreso del vigía.",
          "Línea de vida: cable resistente anclado externamente, usado junto con poleas o equipos retráctiles."
        ],
        ejemplo: `Durante un simulacro, el rescate con trípode tardó menos de 2 minutos. La práctica constante marcó la diferencia en emergencias reales.`,

      },
    },
  },

  5: {
    tituloModulo: "Plan de Emergencia y Rescate",
    lecciones: {
      1: {
        titulo: "Cómo actuar en una emergencia",
        introduccion: `En un accidente dentro de un espacio confinado, la rapidez y la calma determinan el resultado. Esta lección enseña las acciones inmediatas que deben seguir los trabajadores para minimizar riesgos y coordinar un rescate seguro.`,
        imagen: actuacion,
        desarrollo: ``,
        lista: [
          "Mantener la calma: evaluar la situación antes de actuar evita errores.",
          "Comunicar al vigía: informar inmediatamente sobre la emergencia.",
          "No ingresar sin autorización: el ingreso sin preparación aumenta el riesgo de nuevas víctimas.",
          "Seguir el plan establecido: aplicar procedimientos de evacuación, ventilación y primeros auxilios previamente entrenados."
        ],
        ejemplo: `Un compañero cayó inconsciente; el vigía activó el plan sin entrar, evitando más víctimas.`,

      },
      2: {
        titulo: "Rescate básico",
        introduccion: `El rescate básico enseña cómo extraer a una persona de un espacio confinado sin poner en riesgo a otros trabajadores, usando técnicas, herramientas y procedimientos seguros.`,
        imagen: rescate_basico,
        desarrollo: `Existen varios tipos de rescaten y herramientas:`,
        lista: [
          "No ingreso: el rescate se hace desde afuera usando trípodes y poleas.",
          "Ingreso asistido: un rescatista entra con EPP completo y equipo de seguridad.",
          "Técnico: situaciones de alta complejidad requieren procedimientos avanzados y coordinación con brigadas externas.",
          "Uso de arnés y sistema de izado: para levantar o extraer de manera controlada.",
          "Coordinación y entrenamiento previo: conocer la secuencia de acciones reduce el riesgo de errores."
        ],
        ejemplo: `Un trabajador se desmayó; el equipo ejecutó un rescate asistido usando trípode y arnés, sin incidentes adicionales.`,

      },
      3: {
        titulo: "Coordinación con brigadas y servicios externos",
        introduccion: `Cuando ocurre una emergencia grave, es fundamental que el personal interno sepa cómo coordinar con brigadas externas, bomberos y servicios de emergencia, asegurando que la información y acciones sean claras y rápidas.`,
        imagen: brigadas,
        desarrollo: `Proporciona información clara sobre el espacio, riesgos y estado del trabajador. Simulacros previos facilitan la coordinación en emergencias reales.`,
        lista: [
          "Comunicación efectiva: enviar información sobre ubicación, gases presentes y estado del trabajador.",
          "Entrega de información: planos, accesos y características del espacio confinado.",
          "Simulacros conjuntos periódicos: entrenar junto a brigadas externas permite que la coordinación sea rápida y eficiente en la realidad"
        ],
        ejemplo: `En un incidente real, la correcta coordinación permitió que el personal externo actuara de inmediato, logrando rescatar al operario sin daños adicionales.`,

      },
    },
  },



};

export default leccionesData;
