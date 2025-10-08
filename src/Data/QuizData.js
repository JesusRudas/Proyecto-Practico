
// Este otro diccionario(objetos), es donde estan todas las preguntas a renderizar en QuizModulo.jsx
const QuizData  = {

  //Primer Módulo
  1: [
    {
      pregunta: "¿Qué es un espacio confinado?",
      opciones: [
        "Un lugar con acceso limitado y posibles riesgos",
        "Una zona amplia con buena ventilación",
        "Un área de descanso",
        "Una oficina común",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué característica define a un espacio confinado?",
      opciones: [
        "Cuenta con múltiples salidas",
        "Tiene poca ventilación natural",
        "Está al aire libre",
        "Tiene buena iluminación",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué norma colombiana regula los espacios confinados?",
      opciones: [
        "Ley 100 de 1993",
        "Resolución 0491 de 2020",
        "ISO 9001",
        "Decreto 1072",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Cuál de los siguientes es un ejemplo de espacio confinado?",
      opciones: ["Pasillo", "Oficina", "tolva", "Parque"],
      correcta: 2,
    },
    {
      pregunta: "¿Por qué es importante conocer qué es un espacio confinado?",
      opciones: [
        "Para prevenir accidentes laborales",
        "Para aumentar la producción",
        "Para decorar el lugar",
        "Para reducir costos",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué documento se debe emitir antes de ingresar?",
      opciones: [
        "Factura de ingreso",
        "Registro de asistencia",
        "Permiso de trabajo en espacios confinados",
        "Acta de reunión",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Quién puede autorizar el ingreso?",
      opciones: [
        "El supervisor competente",
        "El operador del tanque",
        "El visitante",
        "Cualquier trabajador",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué peligro atmosférico puede existir dentro?",
      opciones: [
        "Temperatura ambiente",
        "Falta de oxígeno o gases tóxicos",
        "Corrientes de aire",
        "Ruido externo",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué debe hacerse antes del ingreso?",
      opciones: [
        "Cerrar las válvulas",
        "Verificar gases y condiciones de seguridad",
        "Apagar las luces",
        "Entrar directamente",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué se logra con la capacitación en espacios confinados?",
      opciones: [
        "Aumentar horas de trabajo",
        "Disminuir salarios",
        "Reducir accidentes y mejorar la seguridad",
        "Eliminar la supervisión",
      ],
      correcta: 2,
    },
  ],

  //Segundo Módulo
  2: [
    {
      pregunta: "¿Qué es un riesgo atmosférico?",
      opciones: [
        "Ruido excesivo",
        "Temperaturas frías",
        "Falta de oxígeno o gases tóxicos",
        "Caídas desde altura",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué instrumento se usa para detectar gases?",
      opciones: [
        "Detector multigás",
        "Voltímetro",
        "Manómetro",
        "Barómetro",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué gas desplaza el oxígeno?",
      opciones: ["Dióxido de carbono", "Ozono", "Oxígeno", "Helio"],
      correcta: 0,
    },
    {
      pregunta: "¿Qué tipo de riesgo causa atrapamientos?",
      opciones: ["Riesgo físico", "Riesgo químico", "Riesgo biológico", "Riesgo ergonómico"],
      correcta: 0,
    },
    {
      pregunta: "¿Qué microorganismos pueden encontrarse?",
      opciones: ["Bacterias y hongos", "Alérgenos", "Virus de computadoras", "Caracoles"],
      correcta: 0,
    },
    {
      pregunta: "¿Qué riesgo existe por mal diseño del espacio?",
      opciones: [
        "Ruido ambiental",
        "Golpes o caídas",
        "Desgaste ocular",
        "Estrés térmico",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué hacer si el detector marca gas peligroso?",
      opciones: [
        "Esperar 10 minutos",
        "Apagar el detector",
        "Evacuar inmediatamente",
        "Continuar con precaución",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Cuál es un riesgo mecánico?",
      opciones: [
        "Partes móviles sin protección",
        "Temperatura moderada",
        "Color del piso",
        "Ruido bajo",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Cómo se identifican riesgos biológicos?",
      opciones: [
        "Por colores del entorno",
        "Por olor a pintura",
        "Por residuos orgánicos o humedad",
        "Por señales eléctricas",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Por qué es vital identificar riesgos?",
      opciones: [
        "Para ahorrar dinero",
        "Para prevenir accidentes y planificar medidas",
        "Para cumplir horario",
        "Para llenar formularios",
      ],
      correcta: 1,
    },
  ],

  //Tercer Módulo
  3: [
    {
      pregunta: "¿Qué documento se necesita antes de entrar?",
      opciones: ["Registro de asistencia", "Orden verbal", "Permiso de trabajo", "Factura"],
      correcta: 2,
    },
    {
      pregunta: "¿Quién es el responsable dentro del espacio?",
      opciones: ["Trabajador autorizado", "Vigía", "Visitante", "Supervisor"],
      correcta: 0,
    },
    {
      pregunta: "¿Quién debe permanecer afuera vigilando?",
      opciones: ["Rescatista", "Vigía", "Operario", "Supervisor"],
      correcta: 1,
    },
    {
      pregunta: "¿Qué debe indicarse en la señalización?",
      opciones: [
        "Turnos del personal",
        "Riesgos presentes y restricciones",
        "Horarios de comida",
        "Nombre del gerente",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué hacer si hay comunicación perdida?",
      opciones: [
        "Ignorar la situación",
        "Llamar al supervisor",
        "Activar el plan de rescate",
        "Esperar 5 minutos",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué función tiene el supervisor?",
      opciones: [
        "Firmar actas",
        "Autorizar el ingreso y verificar seguridad",
        "Ingresar primero siempre",
        "Dirigir el rescate",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Por qué es importante la ventilación?",
      opciones: [
        "Aumenta la temperatura",
        "Facilita el ingreso",
        "Elimina gases tóxicos",
        "Mejora el sonido",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué documento indica quién entra?",
      opciones: [
        "Manual de usuario",
        "Informe diario",
        "Permiso de trabajo",
        "Certificado médico",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué hacer antes de cerrar el permiso?",
      opciones: [
        "Cerrar el área rápidamente",
        "Esperar instrucciones",
        "Firmar sin revisar",
        "Verificar que nadie quede adentro",
      ],
      correcta: 3,
    },
    {
      pregunta: "¿Qué garantiza seguir los procedimientos?",
      opciones: [
        "Más horas extras",
        "Aumento de sueldo",
        "Seguridad del personal",
        "Mejor clima laboral",
      ],
      correcta: 2,
    },
  ],

  //Cuarto Módulo
  4: [
    {
      pregunta: "¿Qué significa EPP?",
      opciones: [
        "Equipo de Protección Personal",
        "Elemento de Protección Pública",
        "Enlace Personal de Protección",
        "Equipo de Producción Pesada",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué protege un respirador?",
      opciones: [
        "Las manos",
        "El sistema respiratorio",
        "Los pies",
        "Los ojos",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué elemento se usa para rescate vertical?",
      opciones: [
        "Soga improvisada",
        "Trípode con arnés",
        "Escalera común",
        "Andamio",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué equipo mide gases?",
      opciones: [
        "Medidor de luz",
        "Detector multigás",
        "Voltímetro",
        "Regla de seguridad",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué debe hacerse antes de usar un EPP?",
      opciones: [
        "Compartirlo con otro trabajador",
        "Usarlo sin inspección",
        "Revisar su estado físico y limpieza",
        "Guardarlo en el suelo",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué elemento protege de caídas?",
      opciones: [
        "Botas",
        "Guantes",
        "Casco",
        "Arnés con línea de vida",
      ],
      correcta: 3,
    },
    {
      pregunta: "¿Qué evita usar EPP defectuoso?",
      opciones: [
        "Revisión técnica",
        "Accidentes y lesiones",
        "Aumento de costos",
        "Pérdida de tiempo",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué EPP es obligatorio en todo espacio confinado?",
      opciones: [
        "Ropa normal",
        "Casco, guantes, botas y arnés",
        "Corbata y gafas",
        "Uniforme informal",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué hacer si un detector falla?",
      opciones: [
        "Seguir trabajando",
        "Detener la labor y reemplazarlo",
        "Limpiarlo con aire",
        "Apagarlo",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué función tiene el trípode?",
      opciones: [
        "Ventilar el área",
        "Sostener herramientas",
        "Almacenar equipos",
        "Facilitar rescates y accesos verticales",
      ],
      correcta: 3,
    },
  ],

  //Quinto Módulo
  5: [
    {
      pregunta: "¿Qué debe hacerse ante una emergencia?",
      opciones: [
        "Ignorar la situación",
        "Esperar instrucciones",
        "Activar el plan de emergencia",
        "Salir corriendo sin avisar",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué incluye un plan de emergencia?",
      opciones: [
        "Turnos laborales",
        "Lista de herramientas",
        "Datos personales",
        "Rutas de evacuación y comunicación",
      ],
      correcta: 3,
    },
    {
      pregunta: "¿Quién puede ayudar en un rescate?",
      opciones: [
        "Solo el supervisor",
        "Bomberos y brigadas capacitadas",
        "Cualquier persona",
        "Visitantes",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué hacer después de un rescate?",
      opciones: [
        "Cerrar la zona",
        "Ignorar lo ocurrido",
        "Evaluar y mejorar el procedimiento",
        "Reanudar el trabajo",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué elemento es vital en la coordinación?",
      opciones: [
        "Velocidad",
        "Cantidad de personal",
        "Comunicación clara y constante",
        "Equipos nuevos",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Qué tipo de simulacros deben realizarse?",
      opciones: [
        "De trabajo administrativo",
        "De control de inventario",
        "De reunión general",
        "De rescate y evacuación",
      ],
      correcta: 3,
    },
    {
      pregunta: "¿Qué debe evitarse durante un rescate?",
      opciones: [
        "Ingresar sin equipo adecuado",
        "Pedir ayuda",
        "Seguir protocolos",
        "Coordinar comunicación",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Qué rol cumple la brigada interna?",
      opciones: [
        "Reemplazar al supervisor",
        "Responder y apoyar emergencias",
        "Realizar tareas diarias",
        "Hacer reportes administrativos",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Qué hace el líder de rescate?",
      opciones: [
        "Apaga el detector",
        "Coordina al equipo y da órdenes seguras",
        "Cierra el área",
        "Entra primero sin avisar",
      ],
      correcta: 1,
    },
    {
      pregunta: "¿Por qué son importantes los simulacros?",
      opciones: [
        "Preparan al personal ante emergencias reales",
        "Sirven como descanso",
        "Evitan auditorías",
        "Solo son requisito legal",
      ],
      correcta: 0,
    },
  ],
};

export default QuizData