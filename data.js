const guideData = [
  {
    id: "biometria",
    title: "Biometría Hemática (Hemograma Completo)",
    icon: "🩸",
    description: "El estudio básico por excelencia. Nos da una fotografía general del estado sistémico del paciente, dividiéndose en tres series principales: roja, blanca y plaquetaria.",
    items: [
      {
        subtitle: "Serie Roja (Eritrocitos, Hemoglobina, Hematocrito)",
        function: "Evalúa la capacidad de transporte de oxígeno en la sangre. Esencial para advertir anemias.",
        interpretation: "Hb Normal: 12-16 g/dL (mujeres), 14-18 g/dL (hombres). Si la Hb < 10 g/dL, las cirugías electivas deben posponerse a menos que sean emergencias por el riesgo de mala cicatrización y oxigenación.",
        expertNotes: "Imagina que los eritrocitos son los camiones de reparto de oxígeno. Si tienes pocos, los tejidos que vas a cortar (encía, hueso) no recibirán el 'material' para repararse. Si voy a hacer una extracción compleja y el paciente está anémico, el riesgo de alveolitis seca y retraso en la cicatrización se dispara. Además, si usamos anestésicos con vasoconstrictor, la hipoxia tisular localizada empeora.",
        books: ["'Medicina en Odontología Manejo Dental de Pacientes con Enfermedades Sistémicas' - José Luis Castellanos", "Fisiología Médica de Guyton y Hall (para entender la hematopoyesis)"]
      },
      {
        subtitle: "Serie Blanca (Leucocitos)",
        function: "Evalúa el estado inmunológico y la presencia de infecciones agudas o crónicas.",
        interpretation: "Normal: 4,000 - 10,000 cel/mm³. Leucocitosis (>10,000) sugiere infección aguda, inflamación o leucemia. Leucopenia (<4,000) indica inmunosupresión o infecciones virales severas.",
        expertNotes: "Colega, los leucocitos son tu ejército. Si un paciente viene con 15,000 leucocitos, ya está peleando una guerra en algún lado (infección aguda). Si le operas, podrías diseminar la infección o tener una respuesta tórpida. Por el contrario, si tiene 2,000, está indefenso; una simple profilaxis puede causarle una bacteriemia fatal si no das cobertura antibiótica previa.",
        books: ["'Patología Estructural y Funcional' - Robbins y Cotran", "'Microbiología y de Infecciones Odontológicas' - Marsh y Martin"]
      },
      {
        subtitle: "Plaquetas (Trombocitos)",
        function: "Evalúa la hemostasia primaria (formación del tapón plaquetario inicial).",
        interpretation: "Normal: 150,000 - 450,000 cel/mm³. Trombocitopenia leve (50k-150k): Precaución. < 50,000: Riesgo de hemorragia espontánea post-extracción. < 20,000: NUNCA hacer cirugía ambulatoria.",
        expertNotes: "Las plaquetas son los ladrillos de tu dique. Sin ellas, no hay coágulo primario. Si un paciente toma aspirina a dosis cardiológicas, el número de plaquetas será normal, pero *no funcionan bien*. El recuento plaquetario te da la cantidad, pero la función te la da el tiempo de sangrado de Ivy. ¡Siempre pregunta qué medicamentos toma el paciente!",
        books: ["'Tratamiento odontológico del paciente bajo tratamiento médico' - Little y Falace"]
      }
    ]
  },
  {
    id: "coagulacion",
    title: "Tiempos de Coagulación (Hemostasia Secundaria)",
    icon: "⏱️",
    description: "Evalúan la cascada de la coagulación. Son mandatorios antes de cualquier cirugía oral, especialmente en pacientes con enfermedades hepáticas o que toman anticoagulantes.",
    items: [
      {
        subtitle: "Tiempo de Protrombina (TP) y el INR",
        function: "Examina la Vía Extrínseca y Común de la coagulación (Factores I, II, V, VII, X). Ideal para monitorear pacientes en tratamiento con inhibidores de vitamina K (Warfarina/Cumarina).",
        interpretation: "TP Normal: 11-15 segundos. INR Normal: 0.8 - 1.2. Para cirugía dental en pacientes anticoagulados, el INR debe ser ≤ 3.0 (algunas escuelas aceptan hasta 3.5 para procedimientos menores).",
        expertNotes: "Aquí está uno de los grandes cocos de la cirugía bucal. El INR fue creado para que los tiempos estén estandarizados a nivel mundial. Si un paciente toma Warfarina y su INR está en 4, ¡ni se te ocurra tocarlo con un bisturí!, sangrará como grifo abierto. Tampoco suspendas tú el medicamento; llama a su cardiólogo. Muchas veces podemos hacer exodoncias simples con INR de 2.5 usando medidas hemostáticas locales (esponjas de fibrina, sutura, ácido tranexámico).",
        books: ["'Cirugía Bucal' - Cosme Gay Escoda", "'Secretos de la Cirugía Oral y Maxilofacial' - Moore"]
      },
      {
        subtitle: "Tiempo de Tromboplastina Parcial Activado (TTPa)",
        function: "Examina la Vía Intrínseca y Común (Factores I, II, V, VIII, IX, X, XI, XII). Utilizado frecuentemente para pacientes hemofílicos o en terapia con Heparina no fraccionada.",
        interpretation: "Normal: 25 - 35 segundos. Prolongado implica defectos en la vía intrínseca (pensemos en Hemofilia A o B, o enfermedad de Von Willebrand grave).",
        expertNotes: "Si el TTPa sale volado (anormal) y el TP es normal, huele a hemofilia. ¿Por qué es importante? Porque en la hemostasia primaria (plaquetas) todo parecerá bien y el paciente dejará de sangrar inicialmente. ¡Pero a las 2 horas el coágulo se deshará y regresará con la boca llena de sangre! Evalúa esto siempre que haya historia de sangrados articulares o moretones inexplicables.",
        books: ["'Hematología en la Práctica Clínica' - Hillman"]
      }
    ]
  },
  {
    id: "quimica_sanguinea",
    title: "Química Sanguínea",
    icon: "🧪",
    description: "Análisis del plasma que en odontología nos interesa principalmente para evaluar el perfil glucémico (diabetes) y la función renal.",
    items: [
      {
        subtitle: "Glucosa Sanguínea en Ayunas (GSA) y HbA1c",
        function: "Diagnóstico y control del paciente diabético, vital en periodoncia, cirugía e implantología.",
        interpretation: "Glucosa Normal: 70-100 mg/dL. Pre-diabetes: 100-125 mg/dL. Diabético: >126 mg/dL.\nHemoglobina Glucosilada (HbA1c): Refleja el promedio de glucosa de los últimos 3 meses. Normal < 5.7%. Controlado: < 7%. No controlado: > 8%.",
        expertNotes: "Te hablaré claro: la diabetes y la periodontitis son como dos villanos aliados. Una diabetes descompensada (HbA1c > 8%) paraliza los neutrófilos, lo que causa infecciones severas. Si vas a poner un implante con un paciente con HbA1c de 9%, es como tirar tu dinero y el del paciente a la basura: el implante fracasará. Pide SIEMPRE HbA1c a tus pacientes diabéticos, la glucosa en ayunas puede mentir si el paciente comió pura lechuga el día anterior.",
        books: ["'Periodontología Clínica e Implantología Odontológica' - Lindhe", "'ADA (American Dental Association) Guidelines on Diabetic Patients'"]
      },
      {
        subtitle: "Urea y Creatinina (Perfil Renal)",
        function: "Evaluar la función de los riñones y la tasa de filtración glomerular.",
        interpretation: "Creatinina Normal: 0.6 - 1.2 mg/dL. Nitrógeno Ureico en Sangre (BUN): 7 - 20 mg/dL.",
        expertNotes: "A ver, futuro colega, ¿para qué quieres saber esto? Si un paciente tiene insuficiencia renal y le recetas Amoxicilina con Ácido Clavulánico cada 8 horas o Ibuprofeno de 600mg cada 8 horas, ¡puedes necrosar lo poco que le queda del riñón o intoxicarlo! Muchos fármacos odontológicos (AINEs, antibióticos) tienen excreción renal. Si estos valores están alterados, hay que ajustar la dosis según la Tasa de Filtrado Glomerular (TFG).",
        books: ["'Farmacología General y Básica' - Goodman y Gilman", "'Farmacología en Odontología' - Tripathi"]
      }
    ]
  },
  {
    id: "virales_hepaticas",
    title: "Perfil Infeccioso / F. Hepática",
    icon: "🦠",
    description: "Pruebas críticas para la bioseguridad del personal y para el metabolismo de fármacos.",
    items: [
      {
        subtitle: "Pruebas Serológicas (VIH, VHB, VHC)",
        function: "Detección de patógenos de transmisión sanguínea. Solicitadas especialmente previo a cirugías mayores, en punciones accidentales o patología bucal de origen incierto.",
        interpretation: "Reactivo / No reactivo. Si alguien es reactivo a VHB (HBsAg), su carga viral debe ser medida.",
        expertNotes: "Es por tu seguridad y por el entendimiento de las manifestaciones bucales. Si tienes candidiasis pseudomembranosa atípica o un Sarcoma de Kaposi en boca, el VIH debe descartarse. Y cuidado con el Virus de la Hepatitis C (VHC) y B (VHB); son muchísimo más infecciosos que el VIH en una punción con aguja contaminada. Usa SIEMPRE instrumental estéril y vacúnate contra el VHB.",
        books: ["'Enfermedades Infecciosas' - Mandell, Douglas y Bennett", "'Protocolos de Bioseguridad en Odontología - OMS'"]
      },
      {
        subtitle: "Perfil Hepático (TGO/AST, TGP/ALT, Bilirrubinas)",
        function: "Evaluar la capacidad del hígado para metabolizar fármacos y sintetizar factores de coagulación.",
        interpretation: "Elevación de transaminasas (ALT, AST) sugiere daño hepatocelular. Bilirrubina alta sugiere ictericia/obstrucción biliar.",
        expertNotes: "¿Dónde se metaboliza la Lidocaína (el anestésico más usado)? Exacto, en el hígado (citocromo P450). Si tu paciente tiene cirrosis avanzada o hepatitis aguda, no podrá metabolizar las amidas y causarás toxicidad sistémica. Además, recuerda que el hígado fabrica los factores de coagulación dependientes de Vitamina K (II, VII, IX, X). Hígado destruido = Sangrado incontrolable. ¡Ojo clínico con la esclerótica amarilla (ictericia)!",
        books: ["'Medicina en Odontología' - Castellanos"]
      }
    ]
  },
  {
    id: "ego",
    title: "Examen General de Orina (EGO)",
    icon: "🔬",
    description: "Una prueba no invasiva que provee gran cantidad de información sobre el metabolismo celular y la función renal.",
    items: [
      {
        subtitle: "Evaluación Físico-Química y Sedimento",
        function: "Detección de patologías sistémicas silenciosas como nefropatías, diabetes o infecciones del tracto urinario severas.",
        interpretation: "Glucosa en orina (Glucosuria): Ingesta masiva o diabetes. Proteínas (Proteinuria): Daño renal. Eritrocitos/Leucocitos: Infección o cálculos rernales.",
        expertNotes: "Muchos odontólogos ignoran el EGO, pero es una mina de oro. Si notas en la historia clínica 'infecciones urinarias recurrentes' o si el EGO reporta bacterias +, debes tener mucho cuidado al prescribir antibióticos nefrotóxicos. Además, si hay glucosuria marcada pero tu paciente jura que no es diabético... ¡pues no lo sabe, pero lo es! Derívalo inmediatamente.",
        books: ["'Diagnóstico Clínico y Tratamiento' - Papadakis & McPhee"]
      }
    ]
  },
  {
    id: "oseo",
    title: "Metabolismo Óseo (Implantes)",
    icon: "🦴",
    description: "Exámenes especializados imprescindibles antes de iniciar grandes reconstrucciones maxilares o implantología avanzada.",
    items: [
      {
        subtitle: "Niveles de Vitamina D (25-OH), Calcio y Fósforo",
        function: "Determina si el paciente tiene los elementos necesarios para consolidar un injerto óseo o la osteointegración de un implante dental.",
        interpretation: "Vitamina D normal: 30 - 100 ng/mL. Niveles < 20 ng/mL indican deficiencia grave. Calcio sérico: 8.5 a 10.2 mg/dL.",
        expertNotes: "Implantólogo que no pide Vitamina D, está jugando a la ruleta rusa. Puedes tener la mejor técnica quirúrgica, la mejor marca de implantes, el mejor injerto... pero si el paciente está en hipovitaminosis D, no va a formar hueso maduro (osteoblastos deprimidos). Le darás la culpa al implante, pero la culpa es sistémica. Haz tu tarea: evalúa su matriz ósea antes de perforar.",
        books: ["'Bone Augmentation in Implant Dentistry' - Michael A. Pikos", "'Implantología Contemporánea' - Carl Misch"]
      }
    ]
  }
];
