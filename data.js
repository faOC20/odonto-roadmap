const guideData = [
  {
    id: "biometria",
    title: "Módulo I: Hemato-Oncología y Biometría Hemática Aplicada",
    icon: "🩸",
    description: "La Biometría Hemática no es un simple chequeo de rutina; es la radiografía sistémica de la capacidad funcional del paciente. En cirugía odontológica, dictamina el pronóstico de cicatrización, el riesgo infeccioso y la propensión a eventos hemorrágicos severos.",
    items: [
      {
        subtitle: "Serie Roja: Oxigenación, Cicatrización y Anemias Silenciosas",
        function: "Evaluación exhaustiva de la masa eritrocitaria (Glóbulos Rojos, Hemoglobina, Hematocrito) y los Índices Eritrocitarios (VCM, HCM, CHCM).",
        interpretation: `
          • Hemoglobina (Hb): Varones (14-18 g/dL), Mujeres (12-16 g/dL). 
          • Hematocrito (Hto): Varones (42-52%), Mujeres (37-47%). Generalmente es 3 veces el valor de la Hb.
          • VCM (Volumen Corpuscular Medio): 80-100 fL. Indica el tamaño del eritrocito (Microcítico, Normocítico, Macrocítico).
          • HCM (Hemoglobina Corpuscular Media): 27-31 pg. Indica el color o cantidad funcional de Hb (Hipocrómico, Normocrómico).
          • RDW/ADE (Amplitud de Distribución Eritrocitaria): 11.5 - 14.5%. Mide la anisocitosis (diferencia de tamaños entre glóbulos). Si está elevado, alerta temprana de anemia antes de que baje la Hemoglobina.
        `,
        extendedContent: `
          <h4>Fisiopatología Estructural y Odontológica:</h4>
          <ul>
            <li><b>El Rol de la Hemoglobina en la Osteointegración:</b> La hipoxia (tejidos sin oxígeno adecuado) es el enemigo primario del fibroblasto y del osteoblasto. Una Hb menor a 10 g/dL retrasa drásticamente la angiogénesis en el alvéolo post-extracción. Si colocas un implante dental con Hb de 9 g/dL, el coágulo no podrá organizarse y será reemplazado por tejido de granulación defectuoso (fibro-integración en lugar de osteointegración).</li>
            <li><b>Anemia Microcítica Hipocrómica (VCM < 80, HCM < 27):</b> Esencialmente anemia ferropénica. Clínicamente, el odontólogo se encontrará con mucosas pálidas, queilitis angular persistente (boqueras) y glositis atrófica (lengua depapilada, lisa, brillante y dolorosa). También síndrome de Plummer-Vinson en casos crónicos.</li>
            <li><b>Anemia Macrocítica (VCM > 100):</b> Por deplesión de Ácido Fólico o Vitamina B12 (Anemia Perniciosa por deficiencia de Factor Intrínseco). En la cavidad bucal provoca úlceras aftosas recurrentes mayores y sensación de quemazón (glosopirosis o síndrome de boca urente).</li>
            <li><b>Poliglobulia (Hto > 55%):</b> El exceso de glóbulos rojos (ej. EPOC, tabaquismo crónico severo) hace la sangre extremadamente viscosa ("sangre espesa"). El peligro absoluto aquí es la **trombosis**. Una mala anestesia local inadvertida en un vaso puede generar microtrombos distales.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 1: Exodoncia Compleja y Laboratorio</h5>
            <p><strong>Paciente:</strong> Mujer de 29 años, acude para extracción de terceros molares impactados (4 piezas en un solo acto quirúrgico). Relata sentirse "cansada todo el tiempo" y sus menstruaciones son muy abundantes.</p>
            <p><strong>Exámenes:</strong> Hb: 8.5 g/dL / VCM: 72 fL / HCM: 23 pg / Leucocitos: 6,000 / Plaquetas: 210,000.</p>
            <p><strong>Reflexión Clínica:</strong> ¿Procederías con la cirugía maxilofacial hoy mismo?</p>
            <div class="solution"><b>Solución Experta:</b> NO. Estamos ante una anemia francamente microcítica hopocrómica severa (probablemente ferropénica por sangrado menstrual). Una cirugía múltiple de terceros molares implica pérdida sanguínea intraoperatoria (aprox. 100-300 ml dependiendo de la osteotomía). Quitar más sangre a este paciente la puede llevar a un shock hipovolémico leve o hipoxia sistémica. Debes derivar al médico general para suplementación con hierro e investigar. Postergamos cirugía hasta que Hb sea mayor a 11 g/dL.</div>
          </div>
        `,
        expertNotes: `
          Dr. Colega: Recuerda siempre que el cuerpo no es estúpido. Si el paciente está anémico, el cerebro hará triaje: enviará la escasa sangre con oxígeno al cerebro, riñones y corazón, cerrando los capilares de sitios "no vitales" como las encías, la piel y el hueso alveolar. Por ende, los anestésicos con Epinefrina van a causar una isquemia local masiva. Nunca operes un injerto de hueso si la membrana no va a recibir irrigación sistémica adecuada.
        `,
        books: ["'Hematología Clínica' - Rodak", "'Patología Oral y Maxilofacial Contemporánea' - J. Philip Sapp"]
      },
      {
        subtitle: "Serie Blanca: Comprendiendo el Perfil Inmunológico",
        function: "Análisis del Sistema Inmunológico Leucocitario (Neutrófilos, Linfocitos, Eosinófilos, Basófilos, Monocitos).",
        interpretation: `
          • Leucocitos Totales: 4,000 - 10,000 /mm³.
          • Neutrófilos (55-70% / 2,500 - 7,000 cel): Primera línea contra bacterias y hongos.
          • Linfocitos (20-40% / 1,000 - 4,000 cel): Defensa contra virus y tumores.
          • Eosinófilos (1-4% / 50 - 400 cel): Alergias severas y parasitosis.
          • Monocitos (2-8% / 100 - 800 cel): Macrófagos en tejidos, lidian con infecciones crónicas.
        `,
        extendedContent: `
          <h4>Significados Clínicos Vitales para el Cirujano Dentista:</h4>
          <ul>
            <li><b>Neutrofilia y Desviación a la Izquierda:</b> Cuando una infección odontogénica (absceso apical) es grave, la médula ósea expulsa neurófilos inmaduros llamados "bandas" o "cayados" (normalmente <5%). Si tu reporte dice: Leucocitos 18,000 y Bandas 12%, estás frente a una **infección aguda no controlada** (ej. Angina de Ludwig incipiente). ¡Este paciente requiere antibióticoterapia intravenosa y drenaje inmediato!</li>
            <li><b>Leucocitosis Sin Infección Visíble:</b> El estrés quirúrgico agudo y los corticoides asma/alergia (como Dexametasona inyectada) pueden causar una "Leucocitosis por marginación", elevando los leucocitos a 15,000 transitoriamente. No te asustes si recetaste corticoides recientemente.</li>
            <li><b>Neutropenia Grave (< 1,000 /mm³):</b> Peligro de muerte por sepsis microbiana de la flora oral (Bacterias Gram Negativas periodontales). Puede ser causada por drogas citotóxicas, quimioterapia o anemia aplásica. Aquí **no** metes ni la sonda periodontal sin cobertura antibiótica masiva previa (Profilaxis).</li>
            <li><b>Linfocitosis y Eosinofilia:</b> Linfocitos muy altos pueden indicar VIH avanzado, Leucemia Linfoblástica Aguda o Mononucleosis. Eosinófilos altos (ej. 15%) en un paciente al que le vas a poner implantes de titanio o injertos bovinos: CUIDADO, es un paciente atópico e hiperreactivo; alta chance de choque anafiláctico a fármacos o materiales.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 2: Sepsis Oculta y Farmacología</h5>
            <p><strong>Paciente:</strong> Hombre de 45 años, llega a consulta con inflamación leve en zona del 3.6, sin fluctuación pero con induración submandibular masiva (dura como tabla). Piel eritematosa y caliente.</p>
            <p><strong>Exámenes:</strong> Leucocitos Totales: 22,000 /mm³, Neutrófilos: 85%,  Bandas (Cayados): 15%, Linfocitos: 10%.</p>
            <p><strong>Reflexión Clínica:</strong> ¿Le das una receta de Amoxicilina 500mg vía oral y le haces la endodoncia?</p>
            <div class="solution"><b>Solución Experta:</b> ¡BAJO NINGÚN MOTIVO! Los signos clínicos (induración como tabla) indican celulitis difusa y fascitis. Los laboratorios confirman "Desviación agresiva a la izquierda". Hay microabcesos sistémicos. Este paciente está a horas de una mediastinitis mortal. La conducta del odontólogo debe ser: Derivación Inmediata a urgencias maxilofaciales hospitalarias para manejo de vía aérea y antibióticos sistémicos de amplio espectro intravenosos (ej. Clindamicina + Cefotaxima). No toques ese diente aún.</div>
          </div>
        `,
        expertNotes: `
          Grábate esta regla de oro: La boca es la cueva con mayor biodiversidad microbiológica del cuerpo humano. Cuando las defensas caen (leucopenia), esas bacterias "amistosas" (S. mutans, P. gingivalis) se vuelven bacterias oportunistas mortales. Como odontólogo, tu primera responsabilidad diagnóstica sistémica es leer los Leucocitos antes que ver la caries en la radiografía.
        `,
        books: ["'Microbiología y de Infecciones Odontológicas' - Marsh y Martin", "'Inmunología Celular y Molecular' - Abbas"]
      },
      {
        subtitle: "Serie Plaquetaria: Formación del Coágulo Inicial y Hemorragias",
        function: "Determina la capacidad de formación del tapón plaquetario (Hemostasia Primaria) al momento de incidir tejidos.",
        interpretation: `
          • Normal: 150,000 - 450,000 /mm³.
          • Trombocitopenia leve: 100,000 - 150,000 (Sin mayor riesgo sangrado si función es normal).
          • Riesgo Sangrado Quirúrgico: < 50,000.
          • Sangrado Espontáneo: < 20,000 (Muerte por sangrado intracraneal, petequias gingivales).
        `,
        extendedContent: `
          <h4>Distinguiendo Cantidad de Calidad Plaquetaria:</h4>
          <ul>
            <li><b>La Función Plaquetaria es Ciega en la Biometría:</b> Fíjate bien colega. Una Biometría Hemática SÓLO TE CUENTA LAS PLAQUETAS. Nunca evaluará su *calidad* de adhesión. Si un paciente toma <code>Ácido Acetilsalicílico (Aspirina) 100mg diarios para el corazón</code> o <code>Clopidogrel (Plavix)</code>, el nùmero dirá "250,000 plaquetas", pero estarán funcionalmente anuladas y tu paciente sangrará a mares. Para la CALIDAD, el examen específico es el **Tiempo de Sangría (Tiempo de Ivy).**</li>
            <li><b>Destrucción Plaquetaria Periférica:</b> Piensa en el Púrpura Trombocitopénica Idiopática (PTI), frecuentemente debuta en el consultorio dental como "sangrado misterioso e incontrolable de las encías al cepillarse". </li>
            <li><b>Hepatopatías y Bazo:</b> Si el paciente tiene cirrosis, suele cursar con "Hiperesplenismo", el bazo se agranda y destruye plaquetas masivamente.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 3: Exodoncia en Anticoagulados (Doble Antiagregación)</h5>
            <p><strong>Paciente:</strong> Paciente post-infarto hace 6 meses (stent coronario reciente). Toma Aspirina 100mg + Clopidogrel 75mg. Su Biometría arroja Plaquetas en 280,000 (Normal).</p>
            <p><strong>Reflexión Clínica:</strong> Necesitas hacer una extracción simple por fractura vertical radicular. Viendo que el laboratorio plaquetario es normal, ¿suspendes sus medicamentos? ¿Cómo manejas el lecho quirúrgico?</p>
            <div class="solution"><b>Solución Experta:</b> NUNCA debes suspender la doble antiagregación luego de un infarto/stent reciente, un sangrado de encía se controla, un segundo infarto mata. Protocolo: Operar con la medicación en curso. Las 280,000 plaquetas están circulando pero no agregan bien. Al terminar la extracción de forma ATRAUMÁTICA, colocas localmente esponja de gelatina hemostática (Spongostan) o Gelfoam en el alvéolo, suturas fuertemente en 'X' para tensión, y aplicas presión mecánica con gasa humedecida por 45 minutos. Recetas Ácido Tranexámico (Amchafibrin) enjuagues al 5% durante los siguientes 3 días. NO DAR AINEs como Ibuporfeno (inhiben más las plaquetas). Trata dolor con Paracetamol.</div>
          </div>
        `,
        expertNotes: `
          Recuerda: la hemostasia se divide en dos capítulos. El primero es la "pared de ladrillos" que hacen las plaquetas rápidamente ante tu corte de bisturí. Si las plaquetas fallan (por número o por antiagregantes), verás un sangrado persistente tipo "sábana" desde el primer minuto. Prepárate con materiales locales.
        `,
        books: ["'Tratamiento odontológico del paciente bajo tratamiento médico' - Little y Falace", "'Manual de Cirugía Oral Menor' - Raspall"]
      }
    ]
  },
  {
    id: "coagulacion",
    title: "Módulo II: Tiempos de Coagulación, El Pegamento del Alvéolo",
    icon: "⏱️",
    description: "Si las plaquetas son los ladrillos, la cascada de coagulación es el cemento grueso (Red de Fibrina). Esta fase determina si a las 2 horas de su cirugía el coágulo será sólido como roca firme o si se desintegrará provocando urgencias nocturnas.",
    items: [
      {
        subtitle: "Tiempo de Protrombina (TP) e Índice Internacional Normalizado (INR)",
        function: "Evalúa exhaustivamente la Vía Extrínseca (Factor Tisular) y Vía Común (Factores I, II, V, VII, X). Parámetro sagrado de pacientes medicados con Warfarina o hepatópatas.",
        interpretation: `
          • TP Normal: 11 - 13.5 segundos. 
          • INR Normal: 0.8 - 1.2 (Sujetos sanos).
          • Rango Terapéutico Warfarina: 2.0 - 3.0 (Para válvulas cardíacas mecánicas puede ser de 2.5 - 3.5).
        `,
        extendedContent: `
          <h4>La Magia del Factor Tisular y la Vitamina K:</h4>
          <ul>
            <li><b>El Enemigo Natural, Warfarina (Cumarina):</b> Es un antagonista de Vitamina K. Detiene la síntesis hepática de factores dependientes de VitK (II, VII, IX, X). El Factor VII es súper inestable, se degrada primero, prolongando inmediatamente el TP.</li>
            <li><b>Por qué existe el INR:</b> El TP varía según la marca de los reactivos de cada laboratorio. La OMS creó el INR (International Normalized Ratio) para que un valor en Japón signifique lo mismo que el tuyo aquí en consulta. Guíate SIEMPRE del INR, no de los segundos del TP en pacientes anticoagulados.</li>
            <li><b>Los Nuevos (NACOs):</b> Fármacos como Rivaroxabán, Apixabán y Dabigatrán (Inhibidores directos de factor Xa o Trombina). <b>¡ATENCIÓN!</b> Estos medicamentos NO modifican el INR de manera predecible. Medir INR en alguien con Rivaroxabán es inútil. Con ellos se maneja la hemostasia posponiendo la dosis del día quirúrgico bajo autorización cardiológica.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 4: El INR Volado</h5>
            <p><strong>Paciente:</strong> 68 años. Padece de fibrilación auricular. Está medicado con Warfarina 5mg/día. Se requiere exéresis de un fibroma pediculado grande en mejilla interna izquierda (muy vascularizado).</p>
            <p><strong>Examen:</strong> TP de 40 seg, y su INR está reportado en 3.9.</p>
            <p><strong>Reflexión Clínica:</strong> ¿Procedemos a cortar con electrobisturí? ¿Qué hacemos?</p>
            <div class="solution"><b>Solución Experta:</b> NO SE TOCA. El límite absoluto máximo de seguridad para cirugía menor bucal (con hemostáticos locales formales) es un INR de 3.0 a 3.5. Un INR cercano a 4 implica riesgo de hemorragia masiva, no importa si usas un electrobisturí o láser (se caerá la escara y el vaso sangrará). Conducta: Interconsulta inmediata al Cardiólogo con la nota "Solicito ajuste posológico de dosis de Warfarina para lograr un INR terapéutico temporal de 2.0 - 2.5 para cirugía oral no urgente en los próximos días". Se repite el examen en una semana y operamos seguro.</div>
          </div>
        `,
        expertNotes: `
          Aprende a diferenciar el momento del sangrado: El sangrado por deficiencia de plaquetas se da DURANTE la intervención quirúrgica (el vaso no logra taparse nunca). En cambio, el sangrado por tiempos de coagulación largos (factor de coagulación defectuoso) se manifiesta horas DESPUÉS, de forma tardía, cuando el débil tapón plaquetario sucumbe y carece de red de fibrina. El paciente llegará babeando un macrocoágulo color hígado gelatinoso.
        `,
        books: ["'Tratado de Cirugía Oral y Maxilofacial' - Navarro Vila", "'Fundamentos de Hematología' - Ruiz Argüelles"]
      },
      {
        subtitle: "Tiempo de Tromboplastina Parcial (TTPa)",
        function: "Evalúa minunciosamente la Vía Intrínseca (Factores VIII, IX, XI y XII). Monitorea las deficiencias congénitas de coagulación y las Heparinas.",
        interpretation: `
          • Normal: 25 - 35 segundos.
          • Anomalía Grave: Si está prolongada más de 10-15 segundos sobre el valor control.
        `,
        extendedContent: `
          <h4>Detectando lo Invisible: Hemofilias Silenciosas</h4>
          <ul>
            <li><b>Hemofilia A (Falta de factor VIII):</b> El espectro más oscuro para el sangrado intrínseco. Aunque un paciente con hemofilia leve pase indocumentado por años sin sangrados articulares grandes, una extracción del 4.8 puede gatillar una hemorragia descontrolada hacia el piso de la boca y causar sofocación/asfixia letal en cuestión de horas posoperatorias (Angina de Ludwig Hemorrágica).</li>
            <li><b>Enfermedad de von Willebrand:</b> (Factor VWF acarrea al VIII y conecta plaquetas). Es la alteración de coagulación genética más común a nivel mundial. Verás un Tiempo de Sangría prolongado, PERO un TTPa tamién alargado en los casos tipo 3. Es un coctel mortal si no se maneja en hospital con ácido tranexámico y desmopresina pre-quirúrgica (DDAVP).</li>
            <li><b>Uso Práctico:</b> Rara vez se pide profilácticamente a jóvenes sanos SIN síntomas reportados (excepto que vayas a realizar cirugía ortognática bajo anestesia general). Pero SIEMPRE se debe pedir si en la anamnesis escuchas: "Mi mamá sangró una semana por un diente", o "Tengo muchos moretones si me golpeo al dormir".</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 5: Sangrado Intratable Post-Extracción y el Coágulo de Hígado</h5>
            <p><strong>Paciente:</strong> Niño de 8 años con padres preocupados. Hiciste ayer una extracción rutinaria de dientes temporales. El niño se fue feliz y sin sangrado. Regresa la madre a las 2 de la madrugada asustada confesando que su hijo amaneció bañando en sangre la almohada, tosiendo sangre con coágulos gigantes "como gelatina".</p>
            <p><strong>Reflexión Clínica:</strong> ¿Fallaron las plaquetas o falló la vía intrínseca? Si solicitas laboratorios de emergencia, ¿Qué valor saldrá disparado?</p>
            <div class="solution"><b>Solución Experta:</b> Falló la Vía Intrínseca de la coagulación. El sangrado fue tardío post-quirúrgico. El paciente no tenía factor VIII o IX (Sospecha alta de Hemofilia no diagnosticada). Sus plaquetas funcionaron al inicio y lograte controlarlo, pero a la medianoche (sin red de fibrina madura) la presión diastólica reventó el tapón débil desangrando al paciente. Aquí fallas académicamente si asumes que es culpa de que "el niño succionó". El examen alterado en emergencia será el TTPa extremadamente volado (ej. 60 seg). De aquí en adelante su tratamiento odontológico será con infusión endovenosa de factores previamente liofilizados.</div>
          </div>
        `,
        expertNotes: `
          Las hemofilias se descubren lamentablemente en el estrado (durante la cirugía accidental) o cuando el paciente engrosa historias judiciales. Interroga siempre a las madres (quienes portan genéticamente el defecto de hemofilia B en cromosoma X) sobre sus hijos masculinos. 
        `,
        books: ["'Pediatric Dentistry: Infancy through Adolescence' - Pinkham", "'Emergencias en Odontopediatría' - Boj"]
      }
    ]
  },
  {
    id: "glucosa",
    title: "Módulo III: Diabetología Quirúrgica, Inflamación y Metabolismo Inmune",
    icon: "🧪",
    description: "La Medicina Bucal es inerte sin endocrinología. Las alteraciones del metabolismo de carbohidratos modulan el ph bucal, deprimen el sistema fagocítico y causan apoptosis osteoblástica temprana, dictando sentencia a tus tratamientos protésicos o periodontales a lago plazo.",
    items: [
      {
        subtitle: "Axiomas Clínicos: Glucosa vs. Hemoglobina Glucosilada (HbA1c)",
        function: "Determina y estratifica el riesgo biológico sistémico del daño microvascular acumulado. Diferencia entre un 'alza fugaz' de azúcar y un 'baño crónico tóxico' en tejido bucal.",
        interpretation: `
          • G. Ayunas Normal: 70-99 mg/dL. Pre-diabético (Tolerancia alterada): 100-125 mg/dL. Diabético: > 126 mg/dL.
          • HbA1c (Gold Standard de daño microvascular):
            - Normal: < 5.7% (Paciente sin patología)
            - Paciente Diabético Objetivo control: ≤ 7.0%.
            - Riesgo Grave para Implantes/Cirugía Osea: > 8.0%.
        `,
        extendedContent: `
          <h4>La Fisiopatología del Fracaso Odontológico:</h4>
          <ul>
            <li><b>Por qué la HbA1c es el Dios de la endocrinología:</b> Los glóbulos rojos viven 120 días aproximadamente. Si hay exceso de azúcar en sangre, esta se "carameliza" de forma irreversible pegándose a las proteínas, incluyendo la hemoglobina. Este fenómeno se llama "glicación". Tu HbA1c mide cuántos glóbulos rojos están caramelizados, brindándote un video espía de cómo se comportó el paciente en 3 MESES.</li>
            <li><b>La Función Inhibida de los Macrófagos (AGEs):</b> Con una HbA1c de 9%, se forman Productos Finales de Glicación Avanzada (AGEs). Estos venenos causan rigidez endotelial y desorientan a la quimiotaxis de los macrófagos. Explicación directa de por qué la Periodontitis Avanzada (Dientes Móviles) en diabéticos progresa a abscesos recurrentes fulminantes que rompen tabiques corticales sin piedad.</li>
            <li><b>Candidiasis Seudomembranosa Persistente y Xerostomía:</b> La poliuria osmótica causada por excreta de glucosa roba saliva. Sin saliva (que tiene IgA secretora), y con mucha glucosa bañando encías, el hongo *Candida albicans* hace fiesta originando estomatitis subprotésicas incurables mientas no normalices el control metabólico.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 6: El Implante Condenado (HbA1c e Hiperglucemia matutina)</h5>
            <p><strong>Paciente:</strong> Hombre de 55 años que acude a las 8 AM insistiendo colocar 3 implantes del sector posterior. Te trae resultados de "Glucometría Capilar" y lemarca 110 mg/dL (Buen estado aparente). Semanas antes le mandaste HbA1c y arroja: 9.2%. ¿Por qué la gran diferencia?</p>
            <p><strong>Reflexión Clínica:</strong> El paciente jura hacer dieta. ¿Colocas los implantes con base a los 110mg/dL o te vas por la HbA1c?</p>
            <div class="solution"><b>Solución Experta:</b> TE FÍAS SÓLO DE LA HBA1C. Seguramente el paciente mintió e hizo dieta cetogénica espartana de hambre por tres días antes de verte en la mañana, pero el "video de 3 meses" dictó condena a 9.2%. Esto significa que lleva toda una temporada con hiperglucemias sostenidas. Si colocas los tres implantes hoy, las citoquinas inflamatorias (TNF-alpha e IL-6) están elevadas basalmente gracias a los AGEs circulantes endógenos, esto inducirá sobre los preosteoblastos una muerte térmica causando resorción perimplantaria rápida y pérdida catastrófica del dinero. Rechaza la cirugía educando sobre el control a 3 meses y una meta ≤ 7%.</div>
          </div>
        `,
        expertNotes: `
          Estimado graduado, una máxima ineludible: Cuando un diabético dice 'Estoy bien de mi azúcar', debes dudar con cortesía. Solo su resultado de HbA1c firmado por un químico certificado dirá la verdad clínica. Asimismo, receta todos los antibióticos y analgésicos SIN SABORIZANTE, los excipientes de los jarabes analgésicos suelen traer concentrados peligrosos de sacarosa líquida que elevan las glucosas sistémicas en días postoperatorios alterando la recuperación y exponiéndolos a hiperosmolaridades.
        `,
        books: ["'Cohen's Pathways of the Pulp' - Diabetes Interaction", "'ADA (American Dental Association) Guidelines on Pharmacotherapy'"]
      }
    ]
  },
  {
    id: "renol_hepatico",
    title: "Módulo IV: Nefrología y Hepatología Aplicada a la Odontología",
    icon: "⚙️",
    description: "Cada recetario firmado es un reto metabólico. El 80% de los fármacos dentales usados ingresan al filtro del hígado para conjugarse y terminan excretándose por redes glomerulares del riñón. La inobservancia de daño renal o hepático equivale a suministrar malpraxis tóxica severa.",
    items: [
      {
        subtitle: "Evaluación Crítica Renal (Creatinina y BUN)",
        function: "Medir milimétricamente la filtración real sistémica. Previene la sobredosis inadvertida de antibióticos y analgésicos nefrotóxicos en el paciente añoso.",
        interpretation: `
          • Creatinina en suero: 0.6 - 1.2 mg/dL. (Si está arriba de 2, alarma masiva).
          • BUN (Nitrógeno Ureico en Sangre): 7 - 20 mg/dL.
          • TFG (Tasa de Filtrado Glomerular estimativa): > 90 ml/min es ideal. Si baja de 50 ml/min se reajustan dosis, si baja de 30 ml/min no prescribir sin el nefrólogo.
        `,
        extendedContent: `
          <h4>Causando Estragos por Prescripción Ignorante:</h4>
          <ul>
            <li><b>La Ruleta Rusa de los AINEs (Ketorolaco y Piroxicam):</b> Bloquean la síntesis de prostaglandinas no sólo en la inflamación oral apical, sino la prostaglandina renal encargada de dilatar la arteriola aferente glomerular. En pacientes con TFG baja, dar ciclo intensivo de Ketorolaco por dolor endodóntico cerrará de golpe la perfusión del riñón, causando Falla Renal Aguda oligúrica intratable hospitalaria.</li>
            <li><b>Antibióticos Sensibles:</b> Las penicilinas y macrólidos tienen excreción y depuración primariamente renal (por vía túbulo-secreción). Si el túbulo está quemado u obstruido, el nivel en sangre de la amoxicilina volará en picos tóxicos. Ajusta dosis (espacia intervalos, ej: Cada 12h en lugar de cada 8h, o reduce a miligramaje inferior).</li>
            <li><b>Metabolismo del Hueso (Riñón):</b> El riñón activa la vitamina D a su forma activa potente. Un nefrópata no absorbe calcio intestinal. Esto conduce a un hiperparatiroidismo secundario para sacar calcio de los maxilares y dientes. Radiográficamente verás pérdida de lámina dura alveolar a pesar de no haber sarro/cálculo periodontal.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 7: Ajuste Farmacológico Renal y Anestésico</h5>
            <p><strong>Paciente:</strong> Hombre de 60 años, diabético de larga data. Viene a retirar prótesis fija puentes por endodoncias fracasadas y dolor. Toma múltiples medicinas para diuresis y su nefrólogo marca Creatinina de 2.2 mg/dL con una TFG de 45 ml/min.</p>
            <p><strong>Reflexión Clínica:</strong> ¿Qué antibiótico pre-qx usas si tiene absceso y qué analgésico usas tras cirugía extensiva si es alérgico leve a Cefalosporinas?</p>
            <div class="solution"><b>Solución Experta:</b> Está en Etapa III del daño renal crónico (TFG <60). NO puedes usar AINEs pesados clásicos (Ketorolaco, Ibuprofeno de alta dosis ni Diclofenaco IM). El analgésico más "bueno" hacia el riñón es el Paracetamol (1000 mg cada 8-12 horas, dependiendo hepático) o el Tramadol que requiere mínimo ajuste, además de bloqueo anestésico local ultra-prolongado (Bupivacaína) para quitar agonía posoperatoria inicial cortando requerimiento somático. En cuanto al antibiótico (Amoxicilina), reduce la dosis de 500mg a "500mg cada 12 horas o 250mg cada 8 horas", monitoreando estrechamente el acortamiento vital glomerular.</div>
          </div>
        `,
        expertNotes: `
          Profesor Aconseja: El olor urológico del aliento (Halitosis Urémica) en un paciente edéntulo te avisa de falla renal antes del papel. Si hueles "Amoníaco" de los pulmones respiratorios dentales, manda de inmediato la analítica Química Sanguínea. Reitero, una negligencia con Analgesia No Esteroidea en un paciente deshidratado y nefrópata va directamente como negligencia clínica severa de primer orden en un peritaje legal.
        `,
        books: ["'Manual Práctico de Farmacología Dental' - T. Yagiela", "'Nefrología para Clínicos' - Manual Washington"]
      },
      {
        subtitle: "Evaluación Crítica Hepática (AST, ALT, Bilirrubinas y Albúmina)",
        function: "Establece el límite de supervivencia a la anestesia celular amídica (Lidocaína/Mepivacaína) y el potencial oculto de diátesis hemorrágicas pos quirúrgicas no compensadas.",
        interpretation: `
          • Transaminasas ALT (TGP) / AST (TGO): Elevaciones de 2 o 3 veces el límite base indica lisis y destrucción estructural del hepatocito.
          • Bilirrubina Total: > 2.0 mg/dL te dará clínica de ictericia (Piel amarilla).
          • Albúmina en sangre: Menos de 3.5 g/dL indica malnutrición proteica crónica severa y malformación biológica global.
        `,
        extendedContent: `
          <h4>La Gran Batalla Anestésica (Factor Hepatocito):</h4>
          <ul>
            <li><b>Cleareance de Anestésicos Locales Amidas:</b> Los ésteres se rompen en sangre, las amidas (el 98% de tus anestesias cotidianas) se tienen que empaquetar en el hígado con citoromo complejo P450 para salir lentas al riñón. Un hígado muerto por cirrosis, alcoholismo o virus de Hepatitis B/C, absorberá tu tubos de Mepivacaína y no lo metabolizará. Eso dará un pico brusco en el plasma cerebral de la anestesia sin depuración. Resultado biológico directo a convulsiones generalizadas en el consultorio y depresión cardiorespiratoria asimétrica.</li>
            <li><b>Síndrome Hemorrágico Adquirido:</b> El factor I de coagulación, II (Protrombina), V, VII, IX, X, todos...TODOS de las vías hemostáticas nacen sintetizados aquí (Célula Hepática). Menos hígado = Menos cascada coagulatoria, el peor enemigo a la hora de las elevaciones de colgajos y destechamiento óseo retromolar.</li>
          </ul>
        `,
        clinicalCases: `
          <div class="case">
            <h5>Ejercicio 8: Anestesia en Cirróticos Alcohólicos (Child-Pugh B)</h5>
            <p><strong>Paciente:</strong> Indistinto vagabundo de alcoholismo pesado (1 litro diario por 20 años) con facies amarillenta y arañas vasculares. Requiere múltiples desbridaciones por focos infecciosos pulposos crónicos. Sus transaminasas están en >250 U/L y bilirrubina a tope.</p>
            <p><strong>Reflexión Clínica:</strong> Sólo cuentas en tu caja instrumental con cartuchos de Lidocaína o Articaína. ¿Cuál eliges poner y cuántos cartuchos usar para realizar cuadrantes?</p>
            <div class="solution"><b>Solución Experta:</b> LA ARTICAÍNA (ej. Ultracaine, Septanest). Esto es oro puro intelectual. La Articaína estructuralmente es una "Amida", pero porta un anillo de tiofeno con grupo ligado tipo amida que contiene una cadena estérica oculta. Esto le otorga la singularidad y poder de que el 90% a 95% de la Articaína se biotransforma mágicamente en la SANGRE POR COLINESTERASAS PLASMÁTICAS circulantes, saltándose el hígado. Si le pones lidocaína a secas con este hígado destruido, la vida media del toxico local saltará de 1.5 a casi 9 horas de toxicidad circulando y arritmias potenciales. Nunca pases más allá de 2 cartuchos aún siendo Articaína para profilaxis profunda de márgenes tisulares.</div>
          </div>
        `,
        expertNotes: `
          Odontólogo clínico que no examina y retrae escleróticas oculares, fracasa crónicamente en el primer pilar de medicina interna visual. Una mirada amarilla en consulta grita peligro hepático subyacente. Adicionalmente, evalúa asimetría abdominal, pues en presencia masiva de ascitis transuda la presión del retorno venoso y cambia tus dinámicas maxilares gravitatorias con los derrames posicionales del sillón.
        `,
        books: ["'Medicina en Odontología Manejo Dental' - Castellanos", "'Harrison's Principles of Internal Medicine - Hepatology Section'"]
      }
    ]
  }
];
