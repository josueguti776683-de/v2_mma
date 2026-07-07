export interface Scenario {
  id: number;
  scenarioText: string;
  esScenarioText: string;
  category: string;
  correctVerb: string;
  distractors: string[]; // 2 wrong choices
  esDistractors: string[]; // 2 wrong Spanish translations for Play 7
  enDistractors: string[]; // 2 wrong English scenarios to be used in Test mode
}

export const SCENARIOS: Scenario[] = [
  {
    id: 1,
    scenarioText: "PILOT REPORTS HYDRAULIC PRESSURE LOW ON SYSTEM B. CHOOSE THE INITIAL REQUISITE ACTION:",
    esScenarioText: "El piloto informa presión hidráulica baja en el Sistema B. Elija la acción inicial requerida:",
    category: "INSPECT",
    correctVerb: "INSPECT",
    distractors: ["REPLACE", "PAINT"],
    esDistractors: [
      "El piloto reporta presión hidráulica alta en el Sistema B. Elija el acto inicial correspondiente:",
      "El piloto menciona su presión hidráulica baja en el Sistema B. Seleccione el acto inicial requerida:"
    ],
    enDistractors: [
      "PILOT REPORTS HYDRAULIC PRESSURE HIGH ON SYSTEM B. CHOOSE THE INITIAL REQUISITE ACTION:",
      "PILOT REPORTS HYDRAULIC PRESSURE LOW ON SYSTEM A. CHOOSE THE SECONDARY REQUISITE ACTION:"
    ]
  },
  {
    id: 2,
    scenarioText: "THE APU START REVOLUTION CYCLES ARE SLOW. TROUBLESHOOT THE ELECTRICAL COMPONENT UNDER OPERATIONAL POWER:",
    esScenarioText: "Los ciclos de revolución de arranque de la APU son lentos. Localice la avería del componente bajo potencia operativa:",
    category: "TESTING",
    correctVerb: "TEST",
    distractors: ["LUBRICATE", "DEGREASE"],
    esDistractors: [
      "Los ciclos de revolución de parada de la APU son rápidos. Cambie el componente eléctrico bajo potencia operativa:",
      "Los pasos de revolución de la APU son estables. Limpie el componente bajo alta potencia de prueba:"
    ],
    enDistractors: [
      "THE APU START REVOLUTION CYCLES ARE QUICK. REPLACE THE ELECTRICAL COMPONENT UNDER OPERATIONAL POWER:",
      "THE APU RUN REVOLUTION CYCLES ARE STABLE. CLEAN THE COMPONENT UNDER HIGH TESTING POWER:"
    ]
  },
  {
    id: 3,
    scenarioText: "THE COCKPIT MASTER WARNING INTRUDER LAMP FAILS TO SHOW STEADY ILLUMINATION. ESTABLISH THE LINE INTEGRITY:",
    esScenarioText: "La lámpara intrusa de advertencia maestra de cabina no muestra una iluminación constante. Establezca la integridad de la línea:",
    category: "VERIFICATION",
    correctVerb: "VERIFY",
    distractors: ["DRAIN", "GRIND"],
    esDistractors: [
      "La luz de advertencia de cabina muestra una iluminación continua. Revise el fusible principal de la línea:",
      "La lámpara intrusa de cabina enciende correctamente. Desconecte la integridad del sistema secundario:"
    ],
    enDistractors: [
      "THE COCKPIT MASTER WARNING LAMP SHOWS STEADY ILLUMINATION. CHECK THE MAIN LINE FUSE:",
      "THE INTRUDER LAMP FAILS TO SHOW STEADY ILLUMINATION. DISCONNECT THE SECONDARY SYSTEM INTEGRITY:"
    ]
  },
  {
    id: 4,
    scenarioText: "MAIN WHEEL ASSEMBLY TIRES UNDERWENT HEAVY LANDING FORCE. EXAMINE THE EXTERNAL PLIES AND FLANGE RIM:",
    esScenarioText: "Los neumáticos del conjunto de ruedas principales sufrieron una gran fuerza de aterrizaje. Examine las capas externas y el borde de la brida:",
    category: "INSPECT",
    correctVerb: "EXAMINE",
    distractors: ["BOND", "WELD"],
    esDistractors: [
      "Los neumáticos de la rueda de nariz sufrieron una leve fuerza de frenado. Pinte las capas internas y la llanta:",
      "Las llantas del tren principal mostraron un desgaste normal. Limpie el borde de la brida y reemplace el neumático:"
    ],
    enDistractors: [
      "NOSE WHEEL ASSEMBLY TIRES UNDERWENT LIGHT BRAKING FORCE. PAINT THE INTERNAL PLIES AND THE FLANGE RIM:",
      "MAIN WHEEL TIRES SHOWED NORMAL TREAD WEAR. CLEAN THE FLANGE RIM AND REPLACE THE TIRE:"
    ]
  },
  {
    id: 5,
    scenarioText: "ACCORDING TO MAINTENANCE PERIOD, FUEL INDUCTION VALVE IS TO BE EXTRACTED FOR INTERNAL TEARDOWN:",
    esScenarioText: "De acuerdo con el período de mantenimiento, la válvula de inducción de combustible debe extraerse para un desmontaje interno:",
    category: "REMOVAL",
    correctVerb: "REMOVE",
    distractors: ["POSITION", "COAT"],
    esDistractors: [
      "Según la bitácora de vuelo, la válvula de inducción de aceite debe ser lubricada para una prueba interna:",
      "En el inicio del mantenimiento, la compuerta de combustible debe sellarse para una inspección visual:"
    ],
    enDistractors: [
      "ACCORDING TO FLIGHT LOGS, FUEL INDUCTION VALVE IS TO BE LUBRICATED FOR INTERNAL TESTING:",
      "AT THE BEGINNING OF MAINTENANCE, FUEL INDUCTION VALVE MUST BE SEALED FOR VISUAL INSPECTION:"
    ]
  },
  {
    id: 6,
    scenarioText: "A NEW PRIMARY AIR FILTER CARTRIDGE IS SHIPPED FROM THE HANGAR TO REPLACE THE SATURATED ELEMENT:",
    esScenarioText: "Se envía un nuevo cartucho de filtro de aire primario desde el hangar para reemplazar el elemento saturado:",
    category: "INSTALLATION",
    correctVerb: "INSTALL",
    distractors: ["LOOSEN", "BLEED"],
    esDistractors: [
      "Se limpia una compuerta de aire secundario desde el taller para ajustar el elemento desgastado:",
      "Se descarta un cartucho de filtro de combustible viejo para instalar la nueva tubería:"
    ],
    enDistractors: [
      "A CLEAN SECONDARY AIR VALVE IS SHIPPED FROM THE SHOP TO ADJUST THE WORN ELEMENT:",
      "A SATURATED FUEL CARTRIDGE IS SHIPPED TO REPLACE THE COUPLING TUBE SYSTEM ELEMENT:"
    ]
  },
  {
    id: 7,
    scenarioText: "FLIGHT RECORDERS ACCELEROMETER TRANSMITS SIGNAL DISCREPANCIES. SET VALUE RANGES CORRESPONDING TO TABLE WH-2:",
    esScenarioText: "El acelerómetro del registrador de vuelo transmite discrepancias de señal. Ajuste los rangos de valores para coincidir con la Tabla WH-2:",
    category: "ADJUSTMENT",
    correctVerb: "CALIBRATE",
    distractors: ["PAINT", "DEFLATE"],
    esDistractors: [
      "El barómetro de cabina transmite señales correctas. Verifique el indicador de voltaje según la Tabla WH-2:",
      "El registrador de datos de vuelo no emite señales. Desconecte los rangos del sistema del panel principal:"
    ],
    enDistractors: [
      "COCKPIT BAROMETER TRANSMITS SIGNAL DISCREPANCIES. VERIFY VOLTAGE INDICATORS CORRESPONDING TO TABLE WH-2:",
      "FLIGHT DATA RECORDER TRANSMITS NO SIGNAL. DISCONNECT VALUE RANGES FOR THE MAIN COUPLING PANEL:"
    ]
  },
  {
    id: 8,
    scenarioText: "PRIOR TO LANDING GEAR RETRACTION CYCLES RE-RUNS, ENSURE NO FOREIGN TOOLS ARE LEFT INSIDE BRAKES REGION:",
    esScenarioText: "Antes de volver a ejecutar los ciclos de retracción del tren de aterrizaje, asegúrese de que no queden herramientas extrañas dentro de la región de frenos:",
    category: "VERIFICATION",
    correctVerb: "CHECK",
    distractors: ["SAND", "SOLDER"],
    esDistractors: [
      "Durante la retracción del tren principal, confirme que las herramientas de mano estén ordenadas en la caja:",
      "Al finalizar las pruebas de tren de aterrizaje, limpie los residuos metálicos en el conducto de frenos:"
    ],
    enDistractors: [
      "DURING MAIN LANDING GEAR RETRACTION CYCLES RE-RUNS, ENSURE HAND TOOLS ARE PLACED INSIDE THE BOX:",
      "AFTER LANDING GEAR RETRACTION CYCLES RE-RUNS, CLEAN METALLIC RESIDUES INSIDE THE BRAKES TUBE AREA:"
    ]
  },
  {
    id: 9,
    scenarioText: "HIGH SPEED WIND TAXI CHECKS LOGGED SEVERE SYSTEM VIBRATIONS. SECURE COMPARTMENT DOOR PIN AND BOLTING RING:",
    esScenarioText: "Los chequeos de rodaje con viento de alta velocidad registraron vibraciones severas del sistema. Asegure el pasador de la puerta del compartimento y el anillo de pernos:",
    category: "SAFETY",
    correctVerb: "SECURE",
    distractors: ["BYPASS", "DRY"],
    esDistractors: [
      "Las pruebas de rodaje lento reportaron ruidos extraños. Calibre el pasador del compartimento y el motor:",
      "Los chequeos con viento fuerte mostraron una presión normal de frenos. Ajuste el panel de la puerta delantera:"
    ],
    enDistractors: [
      "LOW SPEED WIND TAXI CHECKS LOGGED SEVERE SYSTEM VIBRATIONS. CALIBRATE COMPARTMENT DOOR PIN AND ENGINE:",
      "HIGH SPEED WIND TAXI CHECKS LOGGED NORMAL BRAKE PRESSURE. ADJUST THE PANEL ON THE FRONT DOOR:"
    ]
  },
  {
    id: 10,
    scenarioText: "QUALITY CONTROL REQUIREMENTS DEMAND DETERMINATION OF ACCUMULATED RUNNING VOLUMETRIC RANGES:",
    esScenarioText: "Los requisitos de control de calidad exigen la determinación de los rangos volumétricos de funcionamiento acumulados:",
    category: "TESTING",
    correctVerb: "MEASURE",
    distractors: ["GLUE", "VENT"],
    esDistractors: [
      "La inspección de mantenimiento requiere el reemplazo de los medidores de presión de los tanques:",
      "La garantía de calidad solicita un reporte mensual del desgaste volumétrico de las partes:"
    ],
    enDistractors: [
      "MAINTENANCE INSPECTION REQUIREMENTS DEMAND REPLACEMENT OF VOLUMETRIC TANK PRESSURE GAUGES:",
      "QUALITY ASSURANCE REQUIREMENTS DEMAND MONTHLY REPORTING OF RUNNING VOLUMETRIC TREAD WEAR:"
    ]
  }
];
