const guideData = [
  {
    id: "biometria",
    title: "Módulo I: Hemato-Oncología y Biometría Hemática Aplicada",
    icon: "🩸",
    description: "Este es el cimiento de tu práctica quirúrgica. No solo buscamos números, buscamos entender la capacidad de respuesta, defensa y reparación del paciente odontológico.",
    items: [
      {
        subtitle: "Serie Roja: Más allá de la Anemia (Transporte y Cicatrización)",
        function: "Evaluación integral de Eritrocitos (RBC), Hemoglobina (Hb), Hematocrito (Hto) e Índices Eritrocitarios (VCM, HCM, CHCM).",
        interpretation: `
          • Hemoglobina (Hb): Varones (14-18 g/dL), Mujeres (12-16 g/dL). 
          • Hematocrito (Hto): Varones (42-52%), Mujeres (37-47%). 
          • VCM (Volumen Corpuscular Medio): 80-100 fL. Ayuda a clasificar anemias en microcíticas (deficiencia de hierro) o macrocíticas (déficit de B12/ácido fólico).
        `,
        expertNotes: `
          Dr. Colega, como recién graduado debes saber esto: La hemoglobina no solo transporta oxígeno, es el combustible de la cicatrización. 
          Si tienes una Hb < 10 g/dL, el colágeno no se va a sintetizar correctamente. ¡Ojo con las anemias crónicas en pacientes de la tercera edad! 
          Una anemia microcítica no tratada puede ocultar una pérdida sanguínea GI crónica. Si vas a realizar una cirugía de implantes o una exodoncia compleja, la hipoxia tisular puede llevarte a una alveolitis segura o incluso a un retraso en la osteointegración. 
          Pregunta siempre por síntomas de astenia o palidez en mucosas antes de abrir el paquete de laboratorio.
        `,
        extendedContent: `
          <h4>Conceptos Maestros para el Odontólogo:</h4>
          <ul>
            <li><b>Anemia Microcítica Hipocrómica:</b> Generalmente por ferropenia. En boca verás glositis atrófica (lengua lisa) y queilitis angular.</li>
            <li><b>Anemia Macrocítica:</b> Déficit de B12/Folatos. Común en pacientes vegetarianos estrictos o con gastritis crónica. ¡Riesgo de estomatitis aftosa recurrente!</li>
            <li><b>Poliglobulia:</b> Exceso de eritrocitos. Sangre muy viscosa. Cuidado con el riesgo de trombosis post-quirúrgica.</li>
          </ul>
        `,
        books: ["'Hematología Clínica' - Rodak", "'Medicina Bucal' - Castellanos (Cap. 3)"]
      },
      {
        subtitle: "Serie Blanca: El Cuadro Inmune y la Bacteriemia",
        function: "Recuento total de Leucocitos y diferencial (Neutrófilos, Linfocitos, Monocitos, Eosinófilos, Basófilos).",
        interpretation: `
          • Leucocitos Totales: 4,500 - 11,000 /mm³.
          • Neutrófilos (55-70%): Los primeros en llegar a la infección dental.
          • Linfocitos (20-40%): Elevados en infecciones virales o crónicas.
          • Eosinófilos (1-4%): Elevados en alergias o parasitosis.
        `,
        expertNotes: `
          Aquí es donde decides si recetas antibiótico o si mandas al paciente a urgencias. 
          Si ves Neutrofilia (>70%) con "Desviación a la izquierda" (presencia de bandas/cayados), tienes una infección bacteriana aguda SEVERA drenando. 
          ¡IMPORTANTE!: Si ves Leucopenia (< 4,000) en un paciente que parece sano, cuidado con leucemias agudas o VIH. 
          En odontología, la neutropenia severa (< 500) es una contraindicación ABSOLUTA para cualquier procedimiento invasivo por riesgo de sepsis fulminante.
        `,
        extendedContent: `
          <h4>Análisis Profundo por Célula:</h4>
          <ul>
            <li><b>Desviación a la Izquierda:</b> Significa que la médula ósea está soltando "soldados inmaduros" porque la infección (flemón, angina de Ludwig) sobrepasó las defensas.</li>
            <li><b>Linfocitosis:</b> Sospecha de origen viral. Si es marcada y ves petequias en paladar, piensa en Mononucleosis Infecciosa.</li>
            <li><b>Eosinofilia:</b> Si vas a usar materiales nuevos (biomateriales) y el paciente tiene eosinófilos altos, investiga alergias previas.</li>
          </ul>
        `,
        books: ["'Inmunología Celular y Molecular' - Abbas", "'Clinical Hematology' - Wintrobe"]
      },
      {
        subtitle: "Serie Plaquetaria: Hemostasia Primaria",
        function: "Recuento de Trombocitos (Plaquetas).",
        interpretation: `
          • Normal: 150,000 - 450,000 /mm³.
          • Trombocitopenia: < 150,000.
          • Riesgo Quirúrgico: < 50,000 (Hemorragia post-exodoncia severa).
        `,
        expertNotes: `
          Grábate esto: El número no lo es todo. Puedes tener 200,000 plaquetas, pero si el paciente toma Aspirina (antiagregante), esas plaquetas son inútiles por 7 a 10 días. 
          Si un paciente tiene < 100,000 plaquetas, usa medidas hemostáticas locales de refuerzo como celulosa oxidada o esponjas de colágeno. 
          Nunca olvides preguntar por púrpuras o equimosis espontáneas.
        `,
        extendedContent: `
          <h4>La Trampa de los Antiagregantes:</h4>
          <ul>
            <li><b>Aspirina/Clopidogrel:</b> No bajan el número de plaquetas, bajan su *calidad*. El examen indicado aquí es el Tiempo de Sangrado.</li>
            <li><b>Trombocitosis:</b> (>500,000) Riesgo de eventos tromboembólicos. Cuidado en cirugías largas.</li>
          </ul>
        `,
        books: ["'Tratamiento Odontológico' - Little & Falace", "'Harrison Principios de Medicina Interna'"]
      }
    ]
  },
  {
    id: "coagulacion",
    title: "Módulo II: Hemostasia Secundaria y Manejo de Hemorragias",
    icon: "⏱️",
    description: "La cascada de coagulación determina si tu post-operatorio será una llamada de emergencia a las 3 AM o un éxito clínico.",
    items: [
      {
        subtitle: "Tiempo de Protrombina (TP) e INR",
        function: "Evalúa la vía extrínseca y común. Crucial para pacientes con patología hepática o Warfarina.",
        interpretation: `
          • TP Normal: 11-13.5 segundos.
          • INR (International Normalized Ratio): 
            - Normal: 0.8 - 1.2
            - Rango terapéutico (Anticoagulados): 2.0 - 3.0
        `,
        expertNotes: `
          Como nuevo odontólogo, el INR será tu mejor amigo. Si un paciente viene por una cirugía y su INR está en 3.5 o más, NO LO TOQUES. 
          Para una exodoncia simple, un INR de hasta 2.5 es manejable con buena sutura y presión. 
          Nunca, repito, NUNCA suspendas la anticoagulación sin consultar al cardiólogo. El riesgo de un infarto/ACV por suspender el fármaco es mayor que el riesgo de sangrado local que tú puedes controlar.
        `,
        extendedContent: `
          <h4>Protocolo en Paciente Medicado:</h4>
          <ul>
            <li><b>Warfarina/Acenocumarol:</b> Pide el INR máximo 24-48 horas antes de la cita. Los valores cambian rápido con la dieta (Vitamina K).</li>
            <li><b>Nuevos Anticoagulantes (Rivaroxabán, Apixabán):</b> ¡Cuidado! Estos NO alteran el INR. Se manejan por tiempo de última toma (suspensión temporal bajo supervisión médica).</li>
          </ul>
        `,
        books: ["'Cirugía Oral y Maxilofacial' - Peterson", "'Journal of the American Dental Association (JADA) guidelines'"]
      },
      {
        subtitle: "Tiempo de Tromboplastina Parcial (TTPa)",
        function: "Evalúa la vía intrínseca. Detecta Hemofilias y deficiencias de factores VIII, IX, XI, XII.",
        interpretation: "• Normal: 25 - 35 segundos. Si está prolongado > 10 segundos del control, sospecha deficiencia grave.",
        expertNotes: `
          El TTPa detecta las hemofilias. Si el paciente dice: "Doctor, cuando me corto tardo mucho en parar", y su TP/Plaquetas están bien, el problema está en la vía intrínseca. 
          Si vas a realizar procedimientos en el suelo de la boca donde hay vasos importantes, un TTPa alterado puede causar un hematoma sublingual que comprometa la vía aérea (Angina de Ludwig falsa).
        `,
        extendedContent: `
          <h4>Hemofilias en el Sillón:</h4>
          <ul>
            <li><b>Hemofilia A (Factor VIII) y B (Factor IX):</b> Requieren protocolos hospitalarios o administración de factores previo a la cita.</li>
            <li><b>Enfermedad de Von Willebrand:</b> Es la más común de las deficiencias de coagulación. Afecta tanto plaquetas como TTPa. ¡Ojo con el sangrado gingival inexplicado!</li>
          </ul>
        `,
        books: ["'Manual de Urgencias Médicas en Odontología' - Malamed"]
      }
    ]
  },
  {
    id: "glucosa",
    title: "Módulo III: Metabolismo Glucémico y el Paciente Diabético",
    icon: "🧪",
    description: "La diabetes es la enfermedad sistémica que más veces verás en consulta. El control glucémico es la diferencia entre el éxito y la necrosis ósea.",
    items: [
      {
        subtitle: "Glucosa en Ayunas vs. Hemoglobina Glucosilada (HbA1c)",
        function: "Diagnóstico y monitoreo a corto y largo plazo.",
        interpretation: `
          • G. Ayunas (Normal): 70-100 mg/dL.
          • Diabético Controlado: 80-130 mg/dL.
          • HbA1c (Gold Standard):
            - Normal: < 5.7%
            - Controlado: < 7%
            - Riesgo Quirúrgico: > 8% (Pésima cicatrización).
        `,
        expertNotes: `
          Escúchame bien: Un paciente puede mentirte y no desayunar para que su glucosa en ayunas salga bien (Glucosa "de la foto"). Pero la HbA1c es el "video" de los últimos 3 meses. 
          Si un paciente tiene HbA1c de 9%, sus leucocitos están "borrachos" de azúcar; no van a poder fagocitar bacterias. 
          En periodoncia, si no controlas la glucosa, nunca vas a controlar la bolsa periodontal. Es una vía de dos sentidos: la infección bucal sube la glucosa, y la glucosa alta empeora la infección.
        `,
        extendedContent: `
          <h4>Complicaciones en Odontología:</h4>
          <ul>
            <li><b>Candidiasis Sistémica:</b> Las infecciones fúngicas son el primer signo de diabetes no diagnosticada.</li>
            <li><b>Xerostomía:</b> La poliuria drena líquidos, causando boca seca y riesgo de caries rampante.</li>
            <li><b>Cicatrización:</b> El exceso de glucosa bloquea la síntesis de colágeno y la migración celular.</li>
          </ul>
        `,
        books: ["'Diabetes and Oral Health' - American Diabetes Association", "'Periodontología de Carranza'"]
      }
    ]
  },
  {
    id: "renol_hepatico",
    title: "Módulo IV: Función Orgánica y Farmacología Terapéutica",
    icon: "⚙️",
    description: "Tu receta médica pasa por el hígado (metabolismo) y sale por el riñón (excreción). Si alguno falla, tu dosis normal se vuelve tóxica.",
    items: [
      {
        subtitle: "Perfil Renal (Creatinina y Urea)",
        function: "Evaluación de la Tasa de Filtrado Glomerular (TFG).",
        interpretation: `
          • Creatinina: 0.7 - 1.3 mg/dL.
          • Urea: 15-45 mg/dL.
          • BUN (Blood Urea Nitrogen): 7-20 mg/dL.
        `,
        expertNotes: `
          ¿Por qué lo pedimos? Porque usamos AINEs (Ibuprofeno, Ketorolaco) constantemente. Los AINEs son NEFROTÓXICOS. 
          Si un paciente tiene creatinina alta, sus riñones no están filtrando bien. Si le das dosis máxima de AINEs, puedes causarle una falla renal aguda. 
          Además, en pacientes con Insuficiencia Renal, la urea alta en saliva se descompone en amoníaco, causando estomatitis urémica y mal sabor de boca.
        `,
        extendedContent: `
          <h4>Ajuste de Fármacos:</h4>
          <ul>
            <li><b>Antibióticos:</b> Penicilinas y Cefalosporinas requieren ajuste de dosis si la depuración de creatinina es < 50 ml/min.</li>
            <li><b>Evitar:</b> AINEs agresivos en nefropatías. Prefiere Paracetamol para dolor leve-moderado.</li>
          </ul>
        `,
        books: ["'Farmacología Odontológica' - Yagiela", "'Brenner y Rector: El Riñón'"]
      },
      {
        subtitle: "Perfil Hepático (TGO, TGP y Bilirrubinas)",
        function: "Evalúa integridad celular del hígado y capacidad de síntesis.",
        interpretation: `
          • TGP (ALT) / TGO (AST): Elevación indica daño (Hepatitis, Alcoholismo).
          • Bilirrubina Total: > 2.0 mg/dL (Ictericia clínica).
          • Albúmina: Refleja nutrición y síntesis de proteínas.
        `,
        expertNotes: `
          El hígado lo es todo para nosotros: ahí se fabrican los factores de coagulación y ahí se metabolizan los anestésicos locales tipo Amida (Lidocaína, Articaína). 
          Si el hígado está fallando (Cirrosis), la anestesia durará mucho más y será más tóxica. 
          Fíjate en las escleras (los ojos). Si están amarillos, el paciente tiene bilirrubina alta: alto riesgo de sangrado y metabolismo lento.
        `,
        extendedContent: `
          <h4>Interacción con Anestésicos:</h4>
          <ul>
            <li><b>Lidocaína/Mepivacaína:</b> Se metabolizan vía citocromo P450. En falla hepática severa, reduce la dosis a la mitad.</li>
            <li><b>Articaína:</b> Es de elección en falla hepática leve, ya que se metaboliza mayormente por esterasas plasmáticas y no solo en el hígado.</li>
          </ul>
        `,
        books: ["'Medicina Interna para Odontólogos' - Rose & Kaye"]
      }
    ]
  }
];
