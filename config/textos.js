/* =====================================================================
   TEXTOS — archivo maestro. Todo el texto visible del sitio se edita aquí.
   - Los textos aceptan HTML simple (<br>, <b>, <i>). Evita comillas dobles rectas (") dentro de un texto: usa « » o “ ”.
   - Si agregas un elemento a una lista, mantén la coma entre elementos.
   - Metricas: el valor '#' se reemplaza solo por el número de proyectos.
   - Columnas del Inicio: agrega elementos al final de cada lista de «items».
   - Proyectos: herramientas = 'Nombre|detalle opcional'. «pies» = texto bajo cada imagen o video, por nombre de archivo.
   - El contacto del pie de página está en config/contacto.js
   ===================================================================== */
const TEXTOS = {
  "sitio": {
    "titulo": "Lucas Ocampo — Portafolio",
    "logo": "PORTAFOLIO",
    "pie": {
      "telefono": "Teléfono",
      "correo": "Correo"
    },
    "reserva": "Espacio para imagen"
  },
  "menu": {
    "inicio": "Inicio",
    "proyectos": "Proyectos",
    "habilidades": "Habilidades",
    "sobreMi": "Sobre mí"
  },
  "inicio": {
    "nombre": "Lucas Ocampo",
    "subtitulo": "Ingeniería Industrial - Diseño - Automatización - Innovación",
    "bio": "Estudiante de 7.° ciclo de Ingeniería Industrial en la Universidad de Lima, del décimo superior, enfocado en innovación, automatización y tecnologías aplicadas. Tengo experiencia práctica en automatización de procesos y diseño digital. Actualmente estoy entre los coordinadores del Círculo de Estudios de Control Automático y Tecnologías Avanzadas (CECATA), a cargo de la capacitación en modelado 3D y circuitos embebidos y de la gestión de proyectos técnicos.",
    "boton": "Ver proyectos",
    "metricas": [
      ["7°", "Ciclo de Ingeniería Industrial"],
      ["30", "Programas dominados"],
      ["10°", "Décimo superior"],
      ["10", "Proyectos destacados"]
    ],
    "columnas": [
      {
        "titulo": "Modelado 3D",
        "items": ["Autodesk Inventor", "3ds Max", "AutoCAD"]
      },
      {
        "titulo": "Programación",
        "items": ["Python", "C++", "Power BI", "Power Automate"]
      },
      {
        "titulo": "Renderizado y animación",
        "items": ["Unreal Engine", "Aximmetry", "SketchUp", "Adobe Premiere"]
      },
      {
        "titulo": "Prototipado",
        "items": ["ESP32", "Raspberry Pi Pico W", "Soldadura de placas"]
      }
    ]
  },
  "proyectos": {
    "titulo": "Proyectos seleccionados",
    "intro": "Prototipos, automatización, diseño 3D y arquitectura. Abre cada proyecto para ver el problema, mi contribución, las herramientas y el resultado."
  },
  "proyecto": {
    "volver": "Volver a proyectos",
    "contribucion": "Contribución",
    "herramientas": "Herramientas",
    "resultado": "Resultado",
    "masProyectos": "Más proyectos",
    "porCliente": "Trabajos por cliente"
  },
  "habilidades": {
    "titulo": "Habilidades",
    "texto": "Diagrama de programas que domino, que estoy aprendiendo y que planeo aprender.",
    "alt": "Árbol de habilidades",
    "acercar": "+",
    "alejar": "−",
    "ajustar": "Ajustar",
    "pantallaCompleta": "Pantalla completa",
    "salir": "Salir"
  },
  "sobreMi": {
    "titulo": "Sobre mí",
    "intro": "Formación y experiencia, ordenadas por relevancia.",
    "items": [
      {
        "etiqueta": "Formación",
        "titulo": "Universidad de Lima — Ingeniería Industrial",
        "fecha": "Ago 2023 – Actualidad",
        "puntos": ["7.° ciclo, décimo superior."]
      },
      {
        "etiqueta": "Experiencia",
        "titulo": "ROM Outsourcing — Asistente de análisis de datos asignado a la empresa Entel Perú",
        "fecha": "Jul 2024 - Actualidad",
        "puntos": [
          "Automaticé en Python y Power BI la generación de reportes: reemplacé una actualización manual de 5 minutos cada hora (11:00 a 19:00) por un proceso de 15 minutos con una sola intervención al día.",
          "Optimicé en Excel una base de datos y sus dependencias, y reduje en 3 horas semanales un proceso de reportería.",
          "Consolidé información, analicé datos y resolví problemas relacionados con los procesos de reportería y gestión de datos."
        ]
      },
      {
        "etiqueta": "Experiencia",
        "titulo": "Virtual Studio - Modelador 3D",
        "fecha": "Abr 2023 - Jul 2024",
        "puntos": [
          "Programé controles y activadores manuales para escenarios de realidad virtual en sesiones de publicidad en vivo con clientes.",
          "Investigué y evalué alternativas tecnológicas para realidad virtual y fotografía.",
          "Diseñé y programé recursos 3D, escenarios virtuales, animación y publicidad."
        ]
      },
      {
        "etiqueta": "Círculo académico",
        "titulo": "CECATA — Coordinador",
        "fecha": "Jul 2026 – Actualidad",
        "puntos": [
          "Coordino y gestiono proyectos de diseño, entre ellos la preparación para la European Rover Challenge y un prototipo de hexápodo.",
          "Gestiono componentes e inventario de los proyectos.",
          "Capacito en modelado 3D con Autodesk Inventor."
        ]
      },
      {
        "etiqueta": "Círculo académico",
        "titulo": "CECATA — Miembro",
        "fecha": "Mar 2026 – Jul 2026",
        "puntos": ["Participé en reuniones y proyectos de diseño."]
      },
      {
        "etiqueta": "Experiencia",
        "titulo": "Proyectos de arquitectura - Contratista independiente",
        "fecha": "2021 - 2024",
        "puntos": [
          "Diseño de planos, análisis estructural y supervisión de la construcción de una vivienda de 153 m² en Piura.",
          "Modelado 3D y renderizado de una remodelación residencial en Huacho.",
          "Asistente de arquitectura: digitalización, modelado 3D y renderizado de planos de una escuela de buceo y un proyecto residencial."
        ]
      },
      {
        "etiqueta": "Formación",
        "titulo": "Universidad Peruana de Ciencias Aplicadas — Arquitectura",
        "fecha": "Mar 2021 – Dic 2022",
        "puntos": ["Ciclos 1 a 4, décimo superior."]
      }
    ],
    "certificado": {
      "etiqueta": "Certificación",
      "titulo": "Festo — Fundamentos de la técnica para la Automatización Eléctrica Industrial",
      "reserva": "Espacio para el PDF de la certificación",
      "abrir": "Abrir PDF"
    }
  }
};

/* ---- Textos de cada proyecto (clave = slug de config/proyectos.js) ---- */
const PROYECTOS_TXT = {
  "doblador-de-polos": {
    "titulo": "Prototipo de doblador de polos",
    "categoria": "Automatización y prototipado",
    "anio": "",
    "resumen": "Máquina con placas y servomotores que dobla polos y registra su color en internet.",
    "problema": "En el curso Innovación en Ingeniería, con la metodología Design Thinking, el equipo identificó una necesidad real: reducir el tiempo y el esfuerzo que se dedica a las tareas domésticas, dado el cansancio y el poco tiempo libre de los usuarios.",
    "contribucion": [
      "Desarrollé el modelado 3D de las piezas en Inventor, destinadas a impresión 3D.",
      "Diseñé el mecanismo de plegado mediante placas accionadas por servomotores, con sensores para detectar la correcta colocación de las prendas.",
      "Calibré el sensor de color para identificar los colores predominantes bajo distintas condiciones de iluminación",
      "Implementé un sistema de engranajes con relación 5:1 para multiplicar la velocidad de giro, considerando la reducción proporcional del torque."
    ],
    "herramientas": [
      "Autodesk Inventor|CAD",
      "Raspberry Pi Pico W|microcontrolador",
      "Python|programación",
      "Thonny|IDE",
      "Blynk|dashboard"
    ],
    "resultado": "Se obtuvo un prototipo funcional que demostró la viabilidad del mecanismo de plegado. El sistema de apilado no llegó a implementarse físicamente por limitaciones de tiempo y recursos, aunque su programación quedó desarrollada. Para una aplicación comercial o industrial, sería necesario incrementar el torque disponible y utilizar una fuente de alimentación con mayor capacidad de corriente.",
    "pies": {
      "explicativo.mp4": "Video explicativo del proyecto",
      "prototipo-movimiento.mp4": "Prototipo en funcionamiento",
      "prueba-engranajes-servos.mp4": "Prueba de engranajes y servomotores",
      "animacion-engranajes.mp4": "Animación del sistema de engranajes en Inventor"
    }
  },
  "escenarios-virtuales": {
    "titulo": "Escenarios virtuales para producción audiovisual",
    "categoria": "Realidad virtual y animación 3D",
    "anio": "",
    "resumen": "Escenarios y fondos virtuales con texturas animadas y controles interactivos para clientes de Virtual Studio.",
    "problema": "Los clientes requerían escenarios y fondos virtuales tridimensionales, personalizados y animados, para grabaciones con composición de pantalla verde, podcasts, eventos corporativos y publicidad, además de mecanismos de control para gestionar y activar elementos de la escena durante transmisiones y sesiones en vivo.",
    "contribucion": [
      "Diseñé y modelé en 3D entornos virtuales personalizados, con mapeado UV y texturizado de los recursos.",
      "Elaboré secuencias de video en Adobe Premiere Pro y DaVinci Resolve para usarlas como texturas animadas, e implementé mapas animados de color base, normales y oclusión en los materiales.",
      "Configuré la iluminación virtual, los degradados y los parámetros de renderizado, y desarrollé animaciones 3D.",
      "Programé controles y activadores interactivos con Blueprints de Unreal Engine y Aximmetry para gestionar las escenas en vivo.",
      "Implementé en C++ funciones para asignar controles e interactuar mediante teclado y Stream Deck."
    ],
    "herramientas": [
      "3ds Max|modelado 3D",
      "Adobe Illustrator|texturas y gráficos",
      "Adobe Premiere Pro|secuencias de textura",
      "DaVinci Resolve|secuencias de textura",
      "Unreal Engine|integración, iluminación y Blueprints",
      "Aximmetry|composición y controles",
      "C++|asignación de controles",
      "Stream Deck|activación física"
    ],
    "resultado": "Se desarrollaron escenarios y fondos virtuales tridimensionales, con iluminación, texturas dinámicas y controles interactivos, utilizados en producciones audiovisuales, transmisiones y sesiones publicitarias en vivo de distintos clientes.",
    "nota": "Proyectos desarrollados a través de Virtual Studio.",
    "clientes": {
      "iforex": {
        "nombre": "iFOREX",
        "descripcion": "Fondo virtual para podcast, con animaciones, pantallas holográficas y controles interactivos para la gestión de elementos de la escena."
      },
      "3m": {
        "nombre": "Nabila - 3M",
        "descripcion": "Escenario virtual para publicidad y presentaciones de productos, con modelos 3D, pantallas virtuales y controles interactivos."
      },
      "scotiabank": {
        "nombre": "Scotiabank",
        "descripcion": "Escenario virtual para el programa Smart Finance, con múltiples perspectivas, pantallas virtuales y controles para gestionar la escena."
      },
      "prosegur": {
        "nombre": "Prosegur",
        "descripcion": "Escenario virtual para eventos y publicidad audiovisual, complementado con controles interactivos y activadores para gestionar escenas durante las transmisiones."
      },
      "ondas": {
        "nombre": "Ondas",
        "descripcion": "Fondo virtual animado para podcast, con iluminación dinámica, cambios de color en elementos 3D y controles interactivos."
      }
    },
    "pies": {
      "blueprint-1.jpg": "Mapa de texturas y oclusión para el diseño de vidrio",
      "blueprint-2.jpg": "Asignación de controles del escenario virtual",
      "blueprint-3.jpg": "Asignación de características de material",
      "iforex/podcast-con-personas.jpg": "Vista del podcast",
      "iforex/podcast-fondo.jpg": "Vista del fondo",
      "3m/vista-general.jpg": "Vista general del escenario",
      "3m/vista-superior.jpg": "Vista superior del escenario",
      "3m/productos.jpg": "Detalle de ambos productos modelados",
      "3m/muro-columna-1.jpg": "Detalle de muro izquierdo",
      "3m/muro-columna-2.jpg": "Detalle de muro derecho y columna",
      "3m/repisa.jpg": "Detalle de mostrador",
      "scotiabank/un-expositor.jpg": "Vista de presentación",
      "scotiabank/dos-expositores.jpg": "Vista con escritorio",
      "prosegur/vista-general.jpg": "Vista con techo amarillo",
      "prosegur/vista-2.jpg": "Vista sin techo amarillo",
      "ondas/expositores.jpg": "Vista de expositores en podcast",
      "ondas/animacion-render.mp4": "Animación de renderizado en Unreal Engine"
    }
  },
  "arana-robotica": {
    "titulo": "Prototipo de araña robótica",
    "categoria": "Robótica",
    "anio": "",
    "resumen": "Robot de cuatro patas para introducir a los miembros de CECATA a los circuitos embebidos.",
    "problema": "El Círculo de Estudios de Control Automático y Tecnologías Avanzadas (CECATA) necesitaba un proyecto que introdujera a sus integrantes, de forma integral, a los circuitos embebidos, la programación, el diseño mecánico y el control de motores.",
    "contribucion": [
      "Desarrollé el diseño mecánico del primer prototipo en Autodesk Inventor, incluyendo las cuatro patas y articulaciones.",
      "Participé en el ensamblaje del prototipo y en la integración de la batería de ion-litio.",
      "Colaboré en la programación de los servomotores responsables del movimiento de las patas."
    ],
    "herramientas": ["Autodesk Inventor|diseño mecánico", "ESP32|microcontrolador", "C++|programación", "Arduino IDE|IDE"],
    "resultado": "Se obtuvo una primera iteración funcional, base del prototipo de hexápodo en el que trabaja el círculo.",
    "pies": {
      "prueba-movimiento.mp4": "Prueba de movimiento",
      "piezas-impresas.jpg": "Piezas impresas",
      "inventor-arana.mp4": "Simulación de la araña en Inventor",
      "inventor-pata.mp4": "Simulación de una pata en Inventor"
    }
  },
  "diagramas-dop": {
    "titulo": "Generador de diagramas DOP",
    "categoria": "Automatización con Python",
    "anio": "",
    "resumen": "Script que dibuja diagramas de operaciones del proceso desde un archivo Excel o CSV.",
    "problema": "Los diagramas de operaciones del proceso (DOP) se elaboran con frecuencia en la carrera de Ingeniería Industrial. Son estructurados y estandarizados, pero trazar figuras, flechas y cuadros de texto a mano toma tiempo.",
    "contribucion": [
      "Desarrollé, como proyecto personal, un script que lee un Excel o CSV con el número de orden, tipo, descripción y materiales de cada actividad.",
      "El script traza el diagrama automáticamente; los materiales se representan con flechas horizontales previas a la actividad.",
      "En desarrollo: entradas de materiales desde ramas previas, conectores de página, reprocesos (columna adicional) y productos terminados por etapa."
    ],
    "herramientas": ["Python", "pandas|procesamiento de datos", "matplotlib|elementos gráficos", "Excel / CSV|entrada"],
    "resultado": "Con un solo producto y todas las actividades sobre él, el programa genera el diagrama correctamente. La adaptación para procesos con múltiples entradas sigue en curso.",
    "pies": {
      "excel-input.jpg": "Archivo de entrada en Excel",
      "dop-generado.jpg": "Diagrama generado"
    }
  },
  "vivienda-piura": {
    "titulo": "Vivienda unifamiliar de 153\u00a0m²",
    "categoria": "Arquitectura · Piura, Perú",
    "anio": "2023",
    "resumen": "Diseño arquitectónico y estructural, y supervisión de obra de una vivienda en Piura.",
    "problema": "Se requería el diseño arquitectónico y estructural de una vivienda de 153 m², considerando la distribución de espacios, las condiciones constructivas del proyecto y los requerimientos de ventilación.",
    "contribucion": [
      "Desarrollé el diseño arquitectónico y los planos de distribución.",
      "Realicé el diseño estructural con cálculos manuales: cargas muertas y vivas, y peso sísmico de la edificación.",
      "Predimensioné vigas, columnas y placas, y verifiqué su capacidad estructural.",
      "Participé en el dimensionamiento de cimentaciones y en el cálculo de refuerzos, en coordinación con el maestro de obra.",
      "Supervisé la ejecución de los diseños arquitectónico y estructural."
    ],
    "herramientas": [
      "Reglamento Nacional de Edificaciones",
      "SketchUp|3D y predimensionamiento",
      "AutoCAD|planos y distribuciones"
    ],
    "resultado": "Vivienda construida y habitada durante los últimos tres años, sin inconvenientes reportados frente a las lluvias intensas de Piura.",
    "pies": {
      "casa-terminada.jpg": "Casa terminada",
      "plano.jpg": "Plano de planta",
      "construccion-terreno.jpg": "Construcción en el terreno",
      "analisis-estructural.jpg": "Vista del análisis estructural",
      "casa-semiterminada.jpg": "Instalaciones finales y acabados",
      "columnas.jpg": "Columnas durante la construcción",
      "cimientos.jpg": "Cimientos durante la construcción"
    }
  },
  "entorno-clinica": {
    "titulo": "Hall y sala de operaciones para clínica",
    "categoria": "Modelado 3D",
    "anio": "",
    "resumen": "Entornos virtuales de un hall y una sala de operaciones para grabaciones con un expositor.",
    "problema": "El cliente requería entornos virtuales tridimensionales que permitieran realizar grabaciones con un expositor, simulando a su alrededor un hall y una sala de operaciones mediante composición virtual.",
    "contribucion": [
      "Diseñé y modelé en 3D el hall y una sala de operaciones para una clínica.",
      "Desarrollé los modelos tridimensionales, el mapeado UV y las texturas de los elementos de ambos escenarios.",
      "Preparé los recursos visuales para integrarlos en una producción audiovisual virtual."
    ],
    "herramientas": ["3ds Max|modelado", "Adobe Illustrator|texturas", "Unreal Engine|materiales y renderizado", "Aximmetry|composición"],
    "resultado": "Se desarrollaron los modelos, texturas y recursos de los escenarios. El pedido fue cancelado por el cliente antes de implementarse en producción, y los archivos quedaron disponibles para futuros usos en Virtual Studio.",
    "nota": "Proyecto desarrollado a través de Virtual Studio.",
    "pies": {
      "sala-operaciones.jpg": "Sala de operaciones",
      "hall-escritorio.jpg": "Detalle del escritorio en el hall",
      "hall-pasillo.jpg": "Detalle del pasillo en el hall",
      "hall-pasillo-180.jpg": "Vista de 180° del pasillo",
      "hall.jpg": "Hall"
    }
  }
};
