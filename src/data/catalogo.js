export const CATALOGO = [
  {
    id: "tomografia-sin-puntos-ciegos",
    badge: "Formato PDF • 5 Capítulos • Entrega digital automática",
    title: "Tomografía sin puntos ciegos",
    description:
      "Guía práctica y estructurada para interpretar y redactar informes de tomografía computada con criterio sistemático, plantillas listas para usar y controles de seguridad diagnóstica. Ideal para especialistas en imágenes, médicos residentes y tecnólogos médicos.",
    price: 25000,
    chapters: [
      {
        numero: "Capítulo 1",
        titulo: "El método de lectura sistemática",
      },
      {
        numero: "Capítulo 2",
        titulo: "Anatomía de una plantilla estructurada",
      },
      {
        numero: "Capítulo 3",
        titulo: "Plantillas listas para usar (el núcleo del libro)",
      },
      {
        numero: "Capítulo 4",
        titulo: "Checklist de seguridad (lo que nunca se te puede olvidar)",
      },
      {
        numero: "Capítulo 5",
        titulo: "Conclusión",
      },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterLabel: "Capítulo 1 • El método de lectura sistemática",
        heading: "La regla de las ventanas y el recorrido anatómico fijo",
        paragraphs: [
          "El error diagnóstico más frecuente en tomografía computada no ocurre por desconocer una patología rara, sino por abandonar el orden de lectura ante un hallazgo llamativo inicial (satisfacción de búsqueda).",
          "Antes de redactar una sola línea, cada estudio debe evaluarse en tres pasos obligatorios: 1) Calidad técnica y fase de contraste, 2) Barrido por compartimentos anatómicos de afuera hacia adentro, y 3) Revisión dirigida en ventanas específicas (parénquima, hueso, mediastino/partes blandas).",
        ],
        clinicalTip:
          "Regla clínica: Nunca cierres el estudio sin revisar las esquinas del campo de visión (bases pulmonares en TC de abdomen, vértices pulmonares en TC de cuello y marco óseo completo).",
      },
      {
        pageNumber: 2,
        chapterLabel: "Capítulo 3 • Plantillas listas para usar",
        heading: "Modelo estructurado: TC de Tórax sin contraste",
        paragraphs: [
          "TÉCNICA: Adquisición helicoidal volumétrica desde opérculo torácico hasta glándulas suprarrenales, con reconstrucciones multiplanares (MPR).",
          "HALLAZGOS: Parénquima pulmonar sin consolidaciones, nódulos sospechosos ni áreas de vidrio esmerilado. Vía aérea central permeable. Estructuras vasculares mediastínicas de calibre conservado. Sin adenomegalias mediastínicas ni axilares significativas. Cavidades pleurales libres. Estructuras óseas evaluadas sin lesiones líticas ni blásticas agudas.",
        ],
        clinicalTip:
          "Ventaja del informe estructurado: Reduce la variabilidad interobservador y permite que el médico solicitante encuentre la respuesta clínica en menos de 15 segundos.",
      },
      {
        pageNumber: 3,
        chapterLabel: "Capítulo 4 • Checklist de seguridad",
        heading: "Los 5 puntos críticos antes de firmar el informe",
        paragraphs: [
          "1. Lateralidad verificada: confirmar que 'derecho' e 'izquierdo' en la conclusión coincidan exactamente con la descripción del cuerpo del informe.",
          "2. Hallazgos incidentales accionables: nódulos pulmonares, masas suprarrenales o aneurismas vasculares deben incluir tamaño en milímetros y recomendación de seguimiento.",
          "3. Correlación con el motivo de consulta: responder explícitamente a la sospecha clínica que motivó el pedido médico.",
        ],
        clinicalTip:
          "Control final: Si un hallazgo requiere conducta urgente, dejá constancia en el informe de la comunicación directa con el equipo tratante.",
      },
    ],
  },
];
