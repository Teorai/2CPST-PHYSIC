import type { LearningData } from '../domain/types'

type BilingualChoice = readonly [fr: string, ar: string]

function makeQuestion(
  id: string,
  chapterId: string,
  promptFr: string,
  promptAr: string,
  choices: readonly BilingualChoice[],
  answer: number,
  explanationFr: string,
  explanationAr: string
): LearningData['questions'][number] {
  return {
    id,
    moduleId: 'physique_03',
    chapterId,
    needsReview: false,
    prompt: { fr: promptFr, ar: promptAr },
    choices: choices.map(([fr, ar]) => ({ fr, ar })),
    answer,
    explanation: { fr: explanationFr, ar: explanationAr }
  }
}

// Seeded from the ENSH Physics 4/Vibrations and Mechanical Waves source files.
// All items remain under review until the professor validates the final wording and equations.
export const seedData: LearningData = {
  chapters: [
    {
      id: 'ch1', icon: '◉', needsReview: false,
      title: { fr: 'Oscillations libres non amorties', ar: 'التذبذبات الحرة غير المخمدة' , en: 'Free Undamped Oscillations' },
      subtitle: { fr: '1 DDL · Énergies · Équations de Lagrange', ar: 'درجة حرية واحدة · الطاقات · معادلات لاغرانج' , en: '1 DOF · Energies · Lagrange Equations' },
      lessons: [
        { id: 'lagrange', moduleId: 'physique_03', title: { fr: 'Équations de Lagrange', ar: 'معادلات لاغرانج' , en: 'Lagrange Equations' }, summary: { fr: 'Écrire le lagrangien comme la différence entre énergie cinétique Ec et énergie potentielle Ep, puis appliquer la méthode de Lagrange.', ar: 'نكتب دالة لاغرانج باعتبارها الفرق بين الطاقة الحركية Ec والطاقة الكامنة Ep، ثم نطبق معادلات لاغرانج.' }, formula: '\\mathcal{L}=E_c-E_p,\\qquad \\frac{d}{dt}\\left(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q}\\right)-\\frac{\\partial \\mathcal{L}}{\\partial q}=0' },
        { id: 'harmonique', title: { fr: 'Oscillateur harmonique libre', ar: 'المذبذب التوافقي الحر' , en: 'Free Harmonic Oscillator' }, summary: { fr: 'Pour un oscillateur conservatif à un degré de liberté, la pulsation propre dépend des paramètres de raideur et d’inertie du système.', ar: 'بالنسبة لمذبذب محافظ من درجة حرية واحدة، تعتمد النبضة الذاتية (Pulsation propre) على جساءة النظام وكمية العطالة.' }, formula: '\\ddot q+\\omega_0^2q=0,\\qquad \\omega_0^2=\\frac{k}{m}' },
        { id: 'ressort-masse', title: { fr: 'Masse–ressort : fréquence propre', ar: 'كتلة ونابض: التردد الذاتي (Fréquence propre)' , en: 'Mass–Spring: Natural Frequency' }, summary: { fr: 'Pour une masse m reliée à un ressort de raideur k, la pulsation propre fixe la période des oscillations libres.', ar: 'لكتلة m موصولة بنابض صلابته k، تحدد النبضة الذاتية (Pulsation propre) دور التذبذب الحر.' }, formula: '\\omega_0=\\sqrt{\\frac{k}{m}},\\qquad T_0=\\frac{2\\pi}{\\omega_0}' },
        { id: 'energie-conservation', title: { fr: 'Énergie mécanique conservée', ar: 'انحفاظ الطاقة الميكانيكية' , en: 'Conserved Mechanical Energy' }, summary: { fr: 'Sans amortissement ni excitation, l’énergie cinétique et l’énergie potentielle s’échangent tandis que leur somme reste constante.', ar: 'من دون خمود أو استثارة، تتبادل الطاقة الحركية والطاقة الكامنة بينما يبقى مجموعهما ثابتًا.' }, formula: 'E=\\frac12m\\dot{x}^{2}+\\frac12kx^{2}=\\mathrm{const}' },
        { id: 'pendule-simple', title: { fr: 'Pendule simple aux petits angles', ar: 'البندول البسيط عند الزوايا الصغيرة' , en: 'Simple Pendulum at Small Angles' }, summary: { fr: 'Pour de faibles amplitudes, sin θ ≈ θ et le pendule simple se ramène à un oscillateur harmonique.', ar: 'عند السعات الصغيرة، sin θ ≈ θ ويصبح البندول البسيط مكافئًا لمذبذب توافقي.' }, formula: '\\ddot{\\theta}+\\frac{g}{l}\\theta=0,\\qquad \\omega_0=\\sqrt{\\frac{g}{l}}' },
        { id: 'circuit-lc', title: { fr: 'Oscillateur électrique LC', ar: 'المذبذب الكهربائي LC' , en: 'LC Electrical Oscillator' }, summary: { fr: 'Dans un circuit LC idéal, la charge q oscille librement entre le condensateur et la bobine.', ar: 'في دارة LC مثالية، تتذبذب الشحنة q بحرية بين المكثف والوشيعة.' }, formula: '\\ddot{q}+\\frac{1}{LC}q=0,\\qquad \\omega_0=\\frac{1}{\\sqrt{LC}}' },
        { id: 'ressorts-equivalents', title: { fr: 'Ressorts équivalents', ar: 'النوابض المكافئة' , en: 'Equivalent Springs' }, summary: { fr: 'Les associations en série et en parallèle modifient la raideur équivalente du système.', ar: 'تغيّر توصيلات النوابض على التوالي أو التوازي الصلابة المكافئة للنظام.' }, formula: '\\frac{1}{k_{\\mathrm{eq,s}}}=\\sum_i\\frac{1}{k_i},\\qquad k_{\\mathrm{eq,p}}=\\sum_i k_i' }
      ]
    },
    {
      id: 'ch2', icon: '↗', needsReview: false,
      title: { fr: 'Oscillations libres amorties', ar: 'التذبذبات الحرة المخمدة' , en: 'Free Damped Oscillations' },
      subtitle: { fr: 'Coefficient d’amortissement · Régimes', ar: 'معامل الخمود · أنظمة الحركة' , en: 'Damping Coefficient · Regimes' },
      lessons: [
        { id: 'amorti', title: { fr: 'Oscillateur à un degré de liberté', ar: 'المذبذب ذو درجة الحرية الواحدة' , en: 'Single-DOF Oscillator' }, summary: { fr: 'Dans le régime pseudopériodique, le mouvement combine une décroissance exponentielle et une oscillation pseudo-périodique.', ar: 'في النظام شبه الدوري، يجمع الحركة بين تناقص أسي وتذبذب شبه دوري.' }, formula: '\\ddot q+2\\delta\\dot q+\\omega_0^2q=0,\\qquad \\omega_d=\\sqrt{\\omega_0^2-\\delta^2}' },
        { id: 'regimes', title: { fr: 'Régimes apériodique, critique et pseudopériodique', ar: 'النظام اللادوري والنقدي وشبه الدوري' , en: 'Aperiodic, Critical & Underdamped Regimes' }, summary: { fr: 'La comparaison de δ à ω₀ distingue les trois régimes d’amortissement.', ar: 'المقارنة بين δ و ω₀ (Pulsation propre) تميز أنظمة الخمود الثلاثة.' }, formula: '\\delta>\\omega_0;\\quad \\delta=\\omega_0;\\quad \\delta<\\omega_0' },
        { id: 'amortissement-visqueux', title: { fr: 'Frottement visqueux', ar: 'الاحتكاك اللزج (Frottement visqueux)' , en: 'Viscous Friction' }, summary: { fr: 'La force de frottement visqueux est opposée à la vitesse et proportionnelle à celle-ci.', ar: 'تعاكس قوة الاحتكاك اللزج (Frottement visqueux) السرعة وتتناسب معها.' }, formula: 'F_{\\mathrm{fr}}=-\\alpha\\dot{q},\\qquad 2\\delta=\\frac{\\alpha}{m}' },
        { id: 'pulsation-amortie', title: { fr: 'Pulsation amortie', ar: 'النبضة المخمدة (Pulsation amortie)' , en: 'Damped Angular Frequency' }, summary: { fr: 'En régime pseudopériodique, l’oscillation conserve une pulsation réelle inférieure à la pulsation propre.', ar: 'في النظام شبه الدوري، تبقى للذبذبة نبضة حقيقية أصغر من النبضة الذاتية.' }, formula: '\\omega_d=\\sqrt{\\omega_0^2-\\delta^2},\\qquad q(t)=A_0e^{-\\delta t}\\cos(\\omega_dt+\\varphi)' },
        { id: 'decrement-logarithmique', title: { fr: 'Décrément logarithmique', ar: 'التناقص اللوغاريتمي (Décrément logarithmique)' , en: 'Logarithmic Decrement' }, summary: { fr: 'Le décrément compare deux amplitudes successives de même signe séparées par une pseudo-période.', ar: 'يقارن التناقص اللوغاريتمي سعتين متتاليتين لهما الإشارة نفسها تفصل بينهما فترة شبه دورية.' }, formula: '\\Lambda=\\ln\\left(\\frac{x_n}{x_{n+1}}\\right)=\\delta T_d' },
        { id: 'facteur-qualite', title: { fr: 'Facteur de qualité', ar: 'عامل الجودة (Facteur de qualité)' , en: 'Quality Factor' }, summary: { fr: 'Pour un amortissement faible, le facteur de qualité augmente lorsque la dissipation diminue.', ar: 'عند الخمود الضعيف، يزداد عامل الجودة (Facteur de qualité) عندما يقلّ تبديد الطاقة.' }, formula: 'Q\\approx\\frac{\\omega_0}{2\\delta}\\qquad(\\delta\\ll\\omega_0)' },
        { id: 'fonction-dissipation', title: { fr: 'Fonction de dissipation', ar: 'دالة التبديد (Fonction de dissipation)' , en: 'Dissipation Function' }, summary: { fr: 'La fonction de Rayleigh représente la moitié de la puissance instantanée dissipée par un amortisseur visqueux.', ar: 'تمثل دالة رايلي نصف الاستطاعة اللحظية المبددة بواسطة مخمد لزج.' }, formula: 'D=\\frac12\\alpha\\dot{q}^{2}' }
      ]
    },
    {
      id: 'ch3', icon: '⌁', needsReview: false,
      title: { fr: 'Oscillations forcées et résonance', ar: 'التذبذبات القسرية والرنين' , en: 'Forced Oscillations & Resonance' },
      subtitle: { fr: 'Excitation · Impédance · Résonance', ar: 'الاستثارة · الممانعة · الرنين' , en: 'Excitation · Impedance · Resonance' },
      lessons: [
        { id: 'forcee', title: { fr: 'Oscillateur forcé', ar: 'المذبذب القسري' , en: 'Forced Oscillator' }, summary: { fr: 'En régime permanent sinusoïdal, l’amplitude dépend de la fréquence d’excitation, de l’amortissement et de la pulsation propre.', ar: 'في النظام الدائم الجيبوي، يعتمد السعة على تردد الاستثارة والتخميد والنبضة الذاتية (Pulsation propre).' }, formula: '\\ddot q+2\\delta\\dot q+\\omega_0^2q=F_0\\cos(\\omega t)/m' },
        { id: 'impedance', title: { fr: 'Impédance mécanique', ar: 'الممانعة الميكانيكية' , en: 'Mechanical Impedance' }, summary: { fr: 'L’impédance terminale relie force et vitesse au point d’excitation.', ar: 'تربط الممانعة الطرفية القوة بالسرعة عند نقطة الاستثارة.' }, formula: 'Z_T=\\frac{F}{\\dot q}=\\alpha+j\\left(m\\omega-\\frac{k}{\\omega}\\right)' },
        { id: 'regime-permanent', title: { fr: 'Réponse en régime permanent', ar: 'استجابة النظام الدائم' , en: 'Steady-State Response' }, summary: { fr: 'Après extinction du transitoire, la réponse sinusoïdale a la fréquence de l’excitation et une amplitude déterminée par l’impédance.', ar: 'بعد زوال الجزء العابر، تكون استجابة النظام جيبية بتردد الاستثارة وسعة تحددها الممانعة.' }, formula: 'A(\\Omega)=\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}' },
        { id: 'phase-forcee', title: { fr: 'Déphasage de la réponse', ar: 'فرق الطور في الاستجابة' , en: 'Response Phase Lag' }, summary: { fr: 'La réponse forcée n’est généralement pas en phase avec la force appliquée; le déphasage dépend de la fréquence et de l’amortissement.', ar: 'لا تكون الاستجابة القسرية عمومًا متوافقة في الطور مع القوة المطبقة؛ ويعتمد فرق الطور على التردد والخمود.' }, formula: '\\tan\\varphi=-\\frac{2\\delta\\Omega}{\\omega_0^2-\\Omega^2}' },
        { id: 'pulsation-resonance', title: { fr: 'Pulsation de résonance', ar: 'نبضة الرنين (Pulsation de résonance)' , en: 'Resonance Frequency' }, summary: { fr: 'Pour un oscillateur visqueusement amorti, le maximum d’amplitude est atteint sous la pulsation propre si l’amortissement le permet.', ar: 'في مذبذب ذي خمود لزج، تقع قمة السعة دون النبضة الذاتية إذا كان الخمود يسمح بوجود قمة رنين.' }, formula: '\\Omega_R=\\sqrt{\\omega_0^2-2\\delta^2}\\qquad(\\delta<\\omega_0/\\sqrt{2})' },
        { id: 'bande-passante', title: { fr: 'Bande passante et qualité', ar: 'عرض الحزمة والجودة' , en: 'Bandwidth & Quality' }, summary: { fr: 'En faible amortissement, la bande passante autour de la résonance est liée à l’amortissement et au facteur de qualité.', ar: 'عند الخمود الضعيف، يرتبط عرض الحزمة حول الرنين بالخمود وعامل الجودة.' }, formula: '\\Delta\\Omega\\approx2\\delta,\\qquad Q\\approx\\frac{\\omega_0}{\\Delta\\Omega}' },
        { id: 'excitation-support', title: { fr: 'Excitation par le support', ar: 'الاستثارة بحركة الحامل' , en: 'Base Excitation' }, summary: { fr: 'Un déplacement imposé du support agit comme une force généralisée qui dépend de son déplacement et de sa vitesse.', ar: 'تؤثر إزاحة الحامل المفروضة كقوة معممة تعتمد على إزاحته وسرعته.' }, formula: 'm\\ddot{x}+\\alpha\\dot{x}+kx=\\alpha\\dot{y}+ky' }
      ]
    },
    {
      id: 'ch4', icon: '⛓', needsReview: false,
      title: { fr: 'Systèmes couplés à deux DDL', ar: 'أنظمة مقترنة ذات درجتي حرية' , en: 'Coupled Two-DOF Systems' },
      subtitle: { fr: 'Modes propres · Battements', ar: 'الأوضاع الذاتية · النبضات' , en: 'Normal Modes · Beats' },
      lessons: [
        { id: 'modes', title: { fr: 'Modes propres de vibration', ar: 'أوضاع الاهتزاز الذاتية' , en: 'Normal Modes of Vibration' }, summary: { fr: 'Les pulsations propres se déterminent à partir du déterminant caractéristique obtenu pour deux degrés de liberté.', ar: 'نحدد النبضات الذاتية من المحدد المميز لنظام يحتوي على درجتي حرية.' }, formula: '\\det(K-\\omega^2M)=0' },
        { id: 'battement', title: { fr: 'Battements', ar: 'ظاهرة الندبات' , en: 'Beats' }, summary: { fr: 'Le battement apparaît lorsque deux pulsations voisines sont superposées.', ar: 'تظهر ظاهرة الندبات عند تراكب نبضتين متقاربتين.' }, formula: '\\omega_b=|\\omega_1-\\omega_2|' },
        { id: 'coordonnees-couplees', title: { fr: 'Deux coordonnées généralisées', ar: 'إحداثيان معممان' , en: 'Two Generalized Coordinates' }, summary: { fr: 'Un système à deux degrés de liberté exige deux coordonnées indépendantes et deux équations du mouvement couplées.', ar: 'يحتاج النظام ذو درجتي الحرية إلى إحداثيين مستقلين ومعادلتي حركة مقترنتين.' }, formula: 'M\\ddot{\\mathbf{x}}+K\\mathbf{x}=\\mathbf{0}' },
        { id: 'modes-propres', title: { fr: 'Modes propres et fréquences', ar: 'الأوضاع والترددات الذاتية' , en: 'Normal Modes & Frequencies' }, summary: { fr: 'Les fréquences naturelles sont obtenues en annulant le déterminant dynamique du système non amorti.', ar: 'نحصل على الترددات الطبيعية بجعل المحدد الديناميكي للنظام غير المخمد يساوي صفرًا.' }, formula: '\\det(K-\\omega^2M)=0' },
        { id: 'couplage-elastique', title: { fr: 'Couplage élastique symétrique', ar: 'اقتران مرن متناظر' , en: 'Symmetric Elastic Coupling' }, summary: { fr: 'Pour deux masses identiques reliées à des ressorts identiques et couplées par un ressort central, les modes sont en phase et en opposition de phase.', ar: 'لكتلتين متماثلتين مربوطتين بنوابض متماثلة ونابض اقتران مركزي، يكون النمطان متوافقين أو متعاكسين في الطور.' }, formula: '\\omega_1=\\sqrt{\\frac{k}{m}},\\qquad \\omega_2=\\sqrt{\\frac{k+2k_c}{m}}' },
        { id: 'echange-energie', title: { fr: 'Échange d’énergie et battements', ar: 'تبادل الطاقة والنبضات' , en: 'Energy Exchange & Beats' }, summary: { fr: 'Dans deux oscillateurs faiblement couplés et de fréquences voisines, l’énergie passe périodiquement d’un oscillateur à l’autre.', ar: 'في مذبذبين مقترنين اقترانًا ضعيفًا وبترددين متقاربين، تنتقل الطاقة دوريًا من أحدهما إلى الآخر.' }, formula: 'T_b=\\frac{2\\pi}{|\\omega_2-\\omega_1|}' }
      ]
    },
    {
      id: 'ch5', icon: '〰', needsReview: false,
      title: { fr: 'Ondes mécaniques', ar: 'الموجات الميكانيكية' , en: 'Mechanical Waves' },
      subtitle: { fr: 'Cordes · Impédance · Réflexion · Ondes acoustiques', ar: 'الأوتار · الممانعة · الانعكاس · الموجات الصوتية' , en: 'Strings · Impedance · Reflection · Acoustic Waves' },
      lessons: [
        { id: 'corde', title: { fr: 'Onde progressive sur une corde', ar: 'الموجة المتقدمة على وتر' , en: 'Progressive Wave on a String' }, summary: { fr: 'Une onde sinusoidale incidente se distingue de son onde réfléchie par la direction de propagation.', ar: 'تتميز الموجة الجيبية الساقطة عن الموجة المنعكسة باتجاه الانتشار.' }, formula: 'y(x,t)=Ae^{j(\\omega t-kx)}+Be^{j(\\omega t+kx)},\\quad k=\\frac{\\omega}{V}' },
        { id: 'reflexion', title: { fr: 'Coefficient de réflexion', ar: 'معامل الانعكاس' , en: 'Reflection Coefficient' }, summary: { fr: 'Le coefficient de réflexion compare les amplitudes incidente et réfléchie et dépend de l’impédance caractéristique et du chargement terminal.', ar: 'يقارن معامل الانعكاس السعة الساقطة والمنعكسة ويعتمد على الممانعة المميزة وحمولة الطرف.' }, formula: 'R=\\frac{Z_c-Z_T}{Z_c+Z_T}' },
        { id: 'ondes-stationnaires', title: { fr: 'Ondes stationnaires', ar: 'الموجات الوقوفية' , en: 'Standing Waves' }, summary: { fr: 'Une réflexion totale peut produire des nœuds et des ventres fixes sur une corde ou dans un guide.', ar: 'يمكن للانعكاس الكلي أن ينتج عقدًا وبطونًا ثابتة على الوتر أو داخل مرشد موجي.' }, formula: '|Y(x)|=Y_0|1+Re^{2jkx}|' },
        { id: 'corde-impedance', title: { fr: 'Vitesse et impédance d’une corde', ar: 'سرعة وممانعة الوتر' , en: 'String Speed & Impedance' }, summary: { fr: 'La célérité et l’impédance caractéristique d’une corde tendue dépendent de la tension T et de la masse linéique μ.', ar: 'تعتمد سرعة الانتشار والممانعة المميزة لوتر مشدود على الشد T والكثافة الخطية μ.' }, formula: 'V=\\sqrt{\\frac{T}{\\mu}},\\qquad Z_c=\\sqrt{\\mu T},\\qquad k=\\frac{\\omega}{V}' },
        { id: 'extrema-reflexion', title: { fr: 'Nœuds, ventres et réflexion', ar: 'العقد والبطون والانعكاس' , en: 'Nodes, Antinodes & Reflection' }, summary: { fr: 'La phase du coefficient de réflexion détermine les positions des maxima et minima de l’amplitude résultante.', ar: 'تحدد زاوية طور معامل الانعكاس مواضع القيم العظمى والصغرى لسعة الموجة المحصلة.' }, formula: 'Y(x)=|1+Re^{2jkx}|,\\qquad \\tau=\\frac{Y_{\\max}}{Y_{\\min}}' },
        { id: 'ondes-acoustiques', title: { fr: 'Réflexion acoustique', ar: 'الانعكاس الصوتي' , en: 'Acoustic Reflection' }, summary: { fr: 'Dans un tube, pression et vitesse particulaire possèdent des composantes incidente et réfléchie; leur rapport caractérise l’impédance acoustique.', ar: 'في الأنبوب، تتكون الضغوط والسرعة الجسيمية من مركبتين ساقطة ومنعكسة؛ وتحدد نسبتهما الممانعة الصوتية.' }, formula: 'p_i=\\rho V u_i,\\qquad R_p=\\frac{\\alpha-\\rho VS}{\\alpha+\\rho VS}' }
      ]
    }

  ],
  questions: [
    { id: 'q-ch1-1', chapterId: 'ch1', needsReview: false, prompt: { fr: 'Pour un oscillateur harmonique conservatif, quelle équation décrit son mouvement ?', ar: 'بالنسبة لمذبذب توافقي محافظ، أي معادلة تصف حركته؟' }, choices: [{ fr: "$\\ddot{q}+\\omega_0^2 q=0$", ar: "$\\ddot{q}+\\omega_0^2 q=0$" }, { fr: "$\\ddot{q}+2\\delta\\dot{q}=F(t)$", ar: "$\\ddot{q}+2\\delta\\dot{q}=F(t)$" }, { fr: "$\\dot{q}=\\omega_0 q$", ar: "$\\dot{q}=\\omega_0 q$" }, { fr: "$\\ddot{q}-\\omega_0^2 q=0$", ar: "$\\ddot{q}-\\omega_0^2 q=0$" }], answer: 0, explanation: { fr: 'Dans le cas conservatif, il n’y a ni amortissement ni excitation : l’accélération est proportionnelle à l’opposée du déplacement.', ar: 'في الحالة المحافظة لا يوجد خمود ولا استثارة: التسارع يتناسب عكسياً مع الإزاحة.' } },
    { id: 'q-ch2-1', chapterId: 'ch2', needsReview: false, prompt: { fr: "Pour quel régime faut-il comparer $\\delta$ à $\\omega_0$ ?", ar: "لمعرفة أي نظام يجب مقارنة $\\delta$ بـ $\\omega_0$؟" }, choices: [{ fr: 'Oscillations libres amorties', ar: 'التذبذبات الحرة المخمدة' }, { fr: 'Ondes électromagnétiques', ar: 'الموجات الكهرومغناطيسية' }, { fr: 'Équilibre statique', ar: 'التوازن الساكن' }, { fr: 'Résonance forcée', ar: 'الرنين القسري' }], answer: 0, explanation: { fr: "$\\delta$ est le coefficient d’amortissement (damping) et $\\omega_0$ la pulsation propre ; leur comparaison détermine le régime.", ar: "$\\delta$ هو معامل التخميد (Amortissement) و $\\omega_0$ النبضة الذاتية (Pulsation propre)، والمقارنة بينهما تحدد النظام." } },
    { id: 'q-ch3-1', chapterId: 'ch3', needsReview: false, prompt: { fr: "Dans le corrigé ENSH 2026, lorsque $\\omega=\\sqrt{\\frac{K}{m}}$, que vaut l’impédance terminale dans le cas présenté ?", ar: "وفق تصحيح ENSH لعام 2026، عندما $\\omega=\\sqrt{\\frac{K}{m}}$، ما قيمة الممانعة الطرفية في الحالة المقدمة؟" }, choices: [{ fr: "$Z_T = \\alpha $", ar: "$Z_T = \\alpha $" }, { fr: "$Z_T = Z_c$", ar: "$Z_T = Z_c$" }, { fr: "$Z_T = j\\omega m$", ar: "$Z_T = j\\omega m$" }, { fr: "$Z_T = -jK/\\omega $", ar: "$Z_T = -jK/\\omega $" }], answer: 0, explanation: { fr: "À $\\omega=\\sqrt{\\frac{K}{m}}$, les parties de masse et de raideur de l’impédance s’annulent, laissant $Z_T=\\alpha$.", ar: "عند $\\omega=\\sqrt{\\frac{K}{m}}$، تلغي مكونات الكتلة والمرونة في الممانعة بعضها، فتصبح $Z_T=\\alpha$." } },
    { id: 'q-ch4-1', chapterId: 'ch4', needsReview: false, prompt: { fr: 'Comment obtient-on les pulsations propres d’un système à deux degrés de liberté ?', ar: 'كيف نحصل على النبضات الذاتية لنظام يحتوي على درجتي حرية؟' }, choices: [{ fr: "À partir de $\\det(K - \\omega^2M)=0$", ar: "من $\\det(K - \\omega^2M)=0$" }, { fr: "À partir de $E_c = E_p$", ar: "من $E_c = E_p$" }, { fr: "À partir de $R = 1$", ar: "من $R = 1$" }, { fr: "À partir de $v = \\lambda f$", ar: "من $v = \\lambda f$" }], answer: 0, explanation: { fr: 'Le problème aux valeurs propres utilise les matrices de raideur K et d’inertie M.', ar: 'مسألة القيم الذاتية تستخدم مصفوفتي الجساءة K والعطالة M.' } },
    { id: 'q-ch5-1', chapterId: 'ch5', needsReview: false, prompt: { fr: 'Pour une corde sous tension T, comment peut-on écrire une onde incidente vers les x décroissants et une onde réfléchie ?', ar: 'لوتر مشدود بقوة T، كيف نكتب موجة ساقطة وموجة منعكسة؟' }, choices: [{ fr: "$y(x,t)=Ae^{j(\\omega t-kx)}+Be^{j(\\omega t+kx)}$", ar: "$y(x,t)=Ae^{j(\\omega t-kx)}+Be^{j(\\omega t+kx)}$" }, { fr: "$y(x,t)=A \\cos(kx)$", ar: "$y(x,t)=A \\cos(kx)$" }, { fr: "$y(x,t)=Ae^{-kx}$", ar: "$y(x,t)=Ae^{-kx}$" }, { fr: "$y(x,t)=Ae^{j\\omega t}+Bt$", ar: "$y(x,t)=Ae^{j\\omega t}+Bt$" }], answer: 0, explanation: { fr: "Le terme $e^{j(\\omega t-kx)}$ correspond à une onde incidente progressive ; $e^{j(\\omega t+kx)}$ correspond à une onde réfléchie.", ar: "الحد $e^{j(\\omega t-kx)}$ يمثل موجة ساقطة متقدمة، أما $e^{j(\\omega t+kx)}$ فيمثل موجة منعكسة." } },
    { id: 'q-ch5-2', chapterId: 'ch5', needsReview: false, prompt: { fr: 'Dans le cas α = Zc, que devient le coefficient de réflexion de déplacement selon le corrigé ?', ar: 'عندما α = Zc، ماذا يصبح معامل انعكاس الإزاحة وفق التصحيح؟' }, choices: [{ fr: 'Le coefficient est nul : r = 0', ar: 'المعامل يساوي صفراً: r = 0' }, { fr: 'Le coefficient vaut 1', ar: 'المعامل يساوي 1' }, { fr: 'Le coefficient vaut -1', ar: 'المعامل يساوي -1' }, { fr: 'Le coefficient est infini', ar: 'المعامل غير منتهٍ' }], answer: 0, explanation: { fr: 'Avec α = Zc, l’impédance terminale est adaptée et il ne reste aucune onde réfléchie dans cette configuration.', ar: 'عند α = Zc تكون الممانعة الطرفية مطابقة، ولا يبقى في هذه الحالة أي موجة منعكسة.' } },
    { id: 'q-ch5-3', chapterId: 'ch5', needsReview: false, prompt: { fr: 'Quelle relation donne le coefficient de réflexion de déplacement à partir de Zc et ZT ?', ar: 'أي علاقة تعطي معامل انعكاس الإزاحة بدلالة Zc و ZT؟' }, choices: [{ fr: "$R=(Zc-ZT)/(Zc+ZT)$", ar: "$R=(Zc-ZT)/(Zc+ZT)$" }, { fr: "$R=ZT/Zc$", ar: "$R=ZT/Zc$" }, { fr: "$R=Zc·ZT$", ar: "$R=Zc·ZT$" }, { fr: "$R=Zc+ZT$", ar: "$R=Zc+ZT$" }], answer: 0, explanation: { fr: 'Cette relation classique relie l’impédance caractéristique Zc à l’impédance terminale ZT.', ar: 'هذه العلاقة تربط الممانعة المميزة Zc بالممانعة الطرفية ZT.' } },
    makeQuestion('q-ch1-2', 'ch1',
      'Pour une masse m reliée à un ressort de raideur k, quelle est la pulsation propre ?',
      'لكتلة m موصولة بنابض صلابته k، ما النبضة الذاتية (Pulsation propre)؟',
      [['$\\sqrt{k/m}$', '$\\sqrt{k/m}$'], ['$\\sqrt{m/k}$', '$\\sqrt{m/k}$'], ['$k/m$', '$k/m$'], ['$2\\pi\\sqrt{k/m}$', '$2\\pi\\sqrt{k/m}$']], 0,
      'La linéarisation autour de l’équilibre donne $\\omega_0^2=k/m$, donc $\\omega_0=\\sqrt{k/m}$.',
      'يعطي خطيّ النظام حول التوازن $\\omega_0^2=k/m$، لذلك $\\omega_0=\\sqrt{k/m}$.'),
    makeQuestion('q-ch1-3', 'ch1',
      'Quelle période correspond à un oscillateur masse–ressort idéal ?',
      'ما الدور الموافق لمذبذب كتلة ونابض مثالي؟',
      [['$T_0=2\\pi\\sqrt{m/k}$', '$T_0=2\\pi\\sqrt{m/k}$'], ['$T_0=2\\pi\\sqrt{k/m}$', '$T_0=2\\pi\\sqrt{k/m}$'], ['$T_0=\\sqrt{mk}$', '$T_0=\\sqrt{mk}$'], ['$T_0=k/m$', '$T_0=k/m$']], 0,
      'Comme $T_0=2\\pi/\\omega_0$ et $\\omega_0=\\sqrt{k/m}$, on obtient $T_0=2\\pi\\sqrt{m/k}$.',
      'بما أن $T_0=2\\pi/\\omega_0$ و $\\omega_0=\\sqrt{k/m}$، نحصل على $T_0=2\\pi\\sqrt{m/k}$.'),
    makeQuestion('q-ch1-4', 'ch1',
      'Quelle est la pulsation propre d’un pendule simple aux petits angles ?',
      'ما النبضة الذاتية للبندول البسيط عند الزوايا الصغيرة؟',
      [['$\\sqrt{g/l}$', '$\\sqrt{g/l}$'], ['$\\sqrt{l/g}$', '$\\sqrt{l/g}$'], ['$g/l$', '$g/l$'], ['$\\sqrt{gl}$', '$\\sqrt{gl}$']], 0,
      'Avec l’approximation des petits angles, l’équation est $\\ddot\\theta+(g/l)\\theta=0$.',
      'باستخدام تقريب الزوايا الصغيرة تكون المعادلة $\\ddot\\theta+(g/l)\\theta=0$.'),
    makeQuestion('q-ch1-5', 'ch1',
      'Dans un circuit LC idéal, quelle pulsation caractérise les oscillations libres de la charge ?',
      'في دارة LC مثالية، ما النبضة التي تميز التذبذبات الحرة للشحنة؟',
      [['$1/\\sqrt{LC}$', '$1/\\sqrt{LC}$'], ['$\\sqrt{LC}$', '$\\sqrt{LC}$'], ['$L/C$', '$L/C$'], ['$1/(LC)$', '$1/(LC)$']], 0,
      'L’équation $\\ddot q+q/(LC)=0$ donne $\\omega_0^2=1/(LC)$.',
      'تعطي المعادلة $\\ddot q+q/(LC)=0$ العلاقة $\\omega_0^2=1/(LC)$.'),
    makeQuestion('q-ch1-6', 'ch1',
      'Quelle quantité reste constante pour un oscillateur libre sans amortissement ?',
      'ما الكمية التي تبقى ثابتة لمذبذب حر غير مخمد؟',
      [['L’énergie mécanique totale', 'الطاقة الميكانيكية الكلية'], ['L’énergie cinétique seule', 'الطاقة الحركية وحدها'], ['L’énergie potentielle seule', 'الطاقة الكامنة وحدها'], ['La vitesse à tout instant', 'السرعة في كل لحظة']], 0,
      'L’énergie cinétique et l’énergie potentielle s’échangent; leur somme reste constante en l’absence de dissipation.',
      'تتبادل الطاقة الحركية والطاقة الكامنة؛ ويبقى مجموعهما ثابتًا عند غياب التبديد.'),
    makeQuestion('q-ch1-7', 'ch1',
      'Deux ressorts de raideurs k₁ et k₂ sont montés en série. Quelle relation donne leur raideur équivalente ?',
      'وُصل نابضان صلابتهما k₁ و k₂ على التوالي. ما علاقة الصلابة المكافئة؟',
      [['$1/k_{eq}=1/k_1+1/k_2$', '$1/k_{eq}=1/k_1+1/k_2$'], ['$k_{eq}=k_1+k_2$', '$k_{eq}=k_1+k_2$'], ['$k_{eq}=k_1k_2$', '$k_{eq}=k_1k_2$'], ['$k_{eq}=k_1-k_2$', '$k_{eq}=k_1-k_2$']], 0,
      'En série, les allongements s’additionnent sous la même force, d’où $1/k_{eq}=1/k_1+1/k_2$.',
      'في التوصيل على التوالي، تجمع الاستطالات تحت القوة نفسها، لذلك $1/k_{eq}=1/k_1+1/k_2$.'),
    makeQuestion('q-ch2-2', 'ch2',
      'Comment s’écrit la force d’un amortisseur visqueux de coefficient α ?',
      'كيف تكتب قوة مخمد لزج معاملُه α؟',
      [['$F_{fr}=-\\alpha\\dot q$', '$F_{fr}=-\\alpha\\dot q$'], ['$F_{fr}=+\\alpha\\dot q$', '$F_{fr}=+\\alpha\\dot q$'], ['$F_{fr}=-\\alpha q$', '$F_{fr}=-\\alpha q$'], ['$F_{fr}=kq$', '$F_{fr}=kq$']], 0,
      'Le frottement visqueux est proportionnel à la vitesse et de sens opposé au mouvement.',
      'يتناسب الاحتكاك اللزج مع السرعة ويكون اتجاهه معاكسًا للحركة.'),
    makeQuestion('q-ch2-3', 'ch2',
      'Dans $\\ddot q+2\\delta\\dot q+\\omega_0^2q=0$, quel lien relie δ au coefficient visqueux α pour une masse m ?',
      'في المعادلة $\\ddot q+2\\delta\\dot q+\\omega_0^2q=0$، ما العلاقة بين δ ومعامل اللزوجة α لكتلة m؟',
      [['$2\\delta=\\alpha/m$', '$2\\delta=\\alpha/m$'], ['$\\delta=\\alpha m$', '$\\delta=\\alpha m$'], ['$2\\delta=m/\\alpha$', '$2\\delta=m/\\alpha$'], ['$\\delta=\\alpha/m^2$', '$\\delta=\\alpha/m^2$']], 0,
      'En divisant $m\\ddot q+\\alpha\\dot q+kq=0$ par m, le coefficient de $\\dot q$ devient $\\alpha/m=2\\delta$.',
      'بقسمة $m\\ddot q+\\alpha\\dot q+kq=0$ على m يصبح معامل $\\dot q$ هو $\\alpha/m=2\\delta$.'),
    makeQuestion('q-ch2-4', 'ch2',
      'Quelle condition correspond au régime pseudopériodique (sous-amorti) ?',
      'ما الشرط الموافق للنظام شبه الدوري (الخمود الضعيف)؟',
      [['$\\delta<\\omega_0$', '$\\delta<\\omega_0$'], ['$\\delta=\\omega_0$', '$\\delta=\\omega_0$'], ['$\\delta>\\omega_0$', '$\\delta>\\omega_0$'], ['$\\delta=0$ uniquement', '$\\delta=0$ فقط']], 0,
      'Lorsque $\\delta<\\omega_0$, les racines sont complexes conjuguées et la réponse oscille avec une enveloppe décroissante.',
      'عندما $\\delta<\\omega_0$ تكون الجذور مركبة مترافقة وتكون الاستجابة متذبذبة بسعة متناقصة.'),
    makeQuestion('q-ch2-5', 'ch2',
      'Quelle pulsation décrit les oscillations dans le régime pseudopériodique ?',
      'ما النبضة التي تصف التذبذبات في النظام شبه الدوري؟',
      [['$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$', '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$'], ['$\\omega_d=\\sqrt{\\omega_0^2+\\delta^2}$', '$\\omega_d=\\sqrt{\\omega_0^2+\\delta^2}$'], ['$\\omega_d=\\omega_0+\\delta$', '$\\omega_d=\\omega_0+\\delta$'], ['$\\omega_d=\\delta-\\omega_0$', '$\\omega_d=\\delta-\\omega_0$']], 0,
      'La pulsation amortie est la partie imaginaire des racines: $\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.',
      'النبضة المخمدة هي الجزء التخيلي للجذور: $\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.'),
    makeQuestion('q-ch2-6', 'ch2',
      'Comment définit-on le décrément logarithmique à partir de deux maxima successifs de même signe ?',
      'كيف يُعرّف التناقص اللوغاريتمي انطلاقًا من قيمتين عظميين متتاليتين لهما الإشارة نفسها؟',
      [['$\\Lambda=\\ln(x_n/x_{n+1})$', '$\\Lambda=\\ln(x_n/x_{n+1})$'], ['$\\Lambda=x_n-x_{n+1}$', '$\\Lambda=x_n-x_{n+1}$'], ['$\\Lambda=x_{n+1}/x_n$', '$\\Lambda=x_{n+1}/x_n$'], ['$\\Lambda=\\ln(x_n+x_{n+1})$', '$\\Lambda=\\ln(x_n+x_{n+1})$']], 0,
      'Le décrément est le logarithme du rapport de deux amplitudes successives mesurées au même point de phase.',
      'التناقص هو لوغاريتم نسبة سعتين متتاليتين مقاستين عند الطور نفسه.'),
    makeQuestion('q-ch2-7', 'ch2',
      'Quelle fonction de dissipation de Rayleigh correspond à un amortisseur visqueux de coefficient α ?',
      'ما دالة تبديد رايلي الموافقة لمخمد لزج معامله α؟',
      [['$D=\\frac12\\alpha\\dot q^2$', '$D=\\frac12\\alpha\\dot q^2$'], ['$D=\\frac12\\alpha q^2$', '$D=\\frac12\\alpha q^2$'], ['$D=\\alpha\\dot q$', '$D=\\alpha\\dot q$'], ['$D=\\frac12kq^2$', '$D=\\frac12kq^2$']], 0,
      'La fonction de dissipation est la moitié de la puissance visqueuse $\\alpha\\dot q^2$.',
      'دالة التبديد تساوي نصف الاستطاعة اللزجة $\\alpha\\dot q^2$.'),
    makeQuestion('q-ch3-2', 'ch3',
      'Quelle équation décrit une masse–ressort–amortisseur soumis à une force harmonique $F_0\\cos(\\Omega t)$ ?',
      'ما المعادلة التي تصف كتلة ونابضًا ومخمدًا تحت تأثير قوة توافقية $F_0\\cos(\\Omega t)$؟',
      [['$m\\ddot q+\\alpha\\dot q+kq=F_0\\cos(\\Omega t)$', '$m\\ddot q+\\alpha\\dot q+kq=F_0\\cos(\\Omega t)$'], ['$m\\ddot q+k\\dot q+\\alpha q=0$', '$m\\ddot q+k\\dot q+\\alpha q=0$'], ['$m\\dot q+\\alpha q+k\\ddot q=F_0$', '$m\\dot q+\\alpha q+k\\ddot q=F_0$'], ['$m\\ddot q+\\alpha q=F_0t$', '$m\\ddot q+\\alpha q=F_0t$']], 0,
      'La loi de Newton rassemble l’inertie, l’amortissement, le rappel élastique et la force appliquée.',
      'يجمع قانون نيوتن العطالة والتخميد والقوة المرنة والقوة المطبقة.'),
    makeQuestion('q-ch3-3', 'ch3',
      'Quelle expression donne l’amplitude permanente d’un oscillateur harmonique amorti forcé ?',
      'ما التعبير الذي يعطي سعة النظام الدائمة لمذبذب توافقي مخمد وقسري؟',
      [['$\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}$', '$\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}$'], ['$F_0/(m\\omega_0)$', '$F_0/(m\\omega_0)$'], ['$F_0/(k-m\\Omega)$', '$F_0/(k-m\\Omega)$'], ['$F_0\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}$', '$F_0\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}$']], 0,
      'La réponse harmonique permanente s’obtient en divisant $F_0/m$ par le module de la raideur dynamique.',
      'تُستخرج الاستجابة التوافقية الدائمة بقسمة $F_0/m$ على مقدار الصلابة الديناميكية.'),
    makeQuestion('q-ch3-4', 'ch3',
      'Pour un amortissement visqueux faible, quelle pulsation maximise l’amplitude de déplacement ?',
      'عند الخمود اللزج الضعيف، ما النبضة التي تجعل سعة الإزاحة عظمى؟',
      [['$\\Omega_R=\\sqrt{\\omega_0^2-2\\delta^2}$', '$\\Omega_R=\\sqrt{\\omega_0^2-2\\delta^2}$'], ['$\\Omega_R=\\omega_0+2\\delta$', '$\\Omega_R=\\omega_0+2\\delta$'], ['$\\Omega_R=\\sqrt{\\omega_0^2+2\\delta^2}$', '$\\Omega_R=\\sqrt{\\omega_0^2+2\\delta^2}$'], ['$\\Omega_R=\\delta/\\omega_0$', '$\\Omega_R=\\delta/\\omega_0$']], 0,
      'En annulant la dérivée de l’amplitude par rapport à Ω, on trouve $\\Omega_R^2=\\omega_0^2-2\\delta^2$; cette formule exige une racine réelle.',
      'بجعل مشتقة السعة بالنسبة إلى Ω صفرًا نحصل على $\\Omega_R^2=\\omega_0^2-2\\delta^2$؛ ويجب أن يكون ما تحت الجذر غير سالب.'),
    makeQuestion('q-ch3-5', 'ch3',
      'À faible amortissement, comment s’exprime approximativement le facteur de qualité Q ?',
      'عند الخمود الضعيف، كيف يُعبّر تقريبًا عن عامل الجودة Q؟',
      [['$Q\\approx\\omega_0/(2\\delta)$', '$Q\\approx\\omega_0/(2\\delta)$'], ['$Q\\approx2\\delta/\\omega_0$', '$Q\\approx2\\delta/\\omega_0$'], ['$Q\\approx\\omega_0\\delta$', '$Q\\approx\\omega_0\\delta$'], ['$Q\\approx1/(\\omega_0+\\delta)$', '$Q\\approx1/(\\omega_0+\\delta)$']], 0,
      'Pour $\\delta\\ll\\omega_0$, le facteur de qualité est inversement proportionnel à l’amortissement.',
      'عندما $\\delta\\ll\\omega_0$ يكون عامل الجودة متناسبًا عكسيًا مع الخمود.'),
    makeQuestion('q-ch3-6', 'ch3',
      'Quelle impédance mécanique terminale correspond à une masse m, un amortisseur α et un ressort k ?',
      'ما الممانعة الميكانيكية الطرفية الموافقة لكتلة m ومخمد α ونابض k؟',
      [['$Z_T=\\alpha+j(m\\Omega-k/\\Omega)$', '$Z_T=\\alpha+j(m\\Omega-k/\\Omega)$'], ['$Z_T=m+\\alpha+k$', '$Z_T=m+\\alpha+k$'], ['$Z_T=\\alpha+j(k\\Omega-m/\\Omega)$', '$Z_T=\\alpha+j(k\\Omega-m/\\Omega)$'], ['$Z_T=k/(m\\Omega)$', '$Z_T=k/(m\\Omega)$']], 0,
      'En régime sinusoïdal, le terme d’inertie vaut $jm\\Omega$, le ressort $-jk/\\Omega$ et l’amortisseur α.',
      'في النظام الجيبي يكون حد العطالة $jm\\Omega$ وحد النابض $-jk/\\Omega$ وحد المخمد α.'),
    makeQuestion('q-ch3-7', 'ch3',
      'Quelle équation décrit une masse dont le support se déplace selon y(t), avec amortissement visqueux ?',
      'ما المعادلة التي تصف كتلة يتحرك حاملها وفق y(t) مع وجود تخميد لزج؟',
      [['$m\\ddot x+\\alpha\\dot x+kx=\\alpha\\dot y+ky$', '$m\\ddot x+\\alpha\\dot x+kx=\\alpha\\dot y+ky$'], ['$m\\ddot x+\\alpha\\dot x+kx=ky$', '$m\\ddot x+\\alpha\\dot x+kx=ky$'], ['$m\\ddot x+kx=\\alpha y$', '$m\\ddot x+kx=\\alpha y$'], ['$m\\dot x+\\alpha x=ky$', '$m\\dot x+\\alpha x=ky$']], 0,
      'Les déformations relatives du ressort et de l’amortisseur sont $x-y$ et $\\dot x-\\dot y$; leur déplacement à droite donne cette équation.',
      'تشوه النابض النسبي هو $x-y$ وسرعة المخمد النسبية $\\dot x-\\dot y$؛ ونقلهما إلى الطرف الأيمن يعطي هذه المعادلة.'),
    makeQuestion('q-ch4-2', 'ch4',
      'Combien de coordonnées généralisées indépendantes faut-il pour décrire deux masses couplées se déplaçant chacune sur un axe ?',
      'كم إحداثيًا معمّمًا مستقلًا نحتاج لوصف كتلتين مقترنتين تتحرك كل منهما على محور؟',
      [['Deux', 'اثنان'], ['Un', 'واحد'], ['Trois', 'ثلاثة'], ['Aucun', 'لا شيء']], 0,
      'Chaque masse possède ici un déplacement indépendant; le système a donc deux degrés de liberté.',
      'لكل كتلة هنا إزاحة مستقلة؛ لذلك للنظام درجتا حرية.'),
    makeQuestion('q-ch4-3', 'ch4',
      'Quelle condition caractéristique détermine les fréquences propres d’un système linéaire non amorti ?',
      'ما الشرط المميز الذي يحدد الترددات الذاتية لنظام خطي غير مخمد؟',
      [['$\\det(K-\\omega^2M)=0$', '$\\det(K-\\omega^2M)=0$'], ['$\\det(K+\\omega M)=1$', '$\\det(K+\\omega M)=1$'], ['$K=M\\omega$', '$K=M\\omega$'], ['$\\operatorname{tr}(K)=0$', '$\\operatorname{tr}(K)=0$']], 0,
      'Une solution modale non nulle existe lorsque la matrice dynamique $K-\\omega^2M$ est singulière.',
      'توجد استجابة نمطية غير صفرية عندما تكون المصفوفة الديناميكية $K-\\omega^2M$ منفردة.'),
    makeQuestion('q-ch4-4', 'ch4',
      'Dans deux oscillateurs identiques reliés par un ressort central kc, quelle pulsation correspond au mode en phase ?',
      'في مذبذبين متماثلين موصولين بنابض مركزي kc، ما النبضة الموافقة لنمط الطور المتوافق؟',
      [['$\\omega_1=\\sqrt{k/m}$', '$\\omega_1=\\sqrt{k/m}$'], ['$\\omega_1=\\sqrt{(k+2k_c)/m}$', '$\\omega_1=\\sqrt{(k+2k_c)/m}$'], ['$\\omega_1=\\sqrt{k_c/m}$', '$\\omega_1=\\sqrt{k_c/m}$'], ['$\\omega_1=\\sqrt{m/k}$', '$\\omega_1=\\sqrt{m/k}$']], 0,
      'En phase, les deux extrémités du ressort de couplage se déplacent ensemble; il ne contribue pas au rappel modal.',
      'في نمط الطور المتوافق تتحرك نهايتا نابض الاقتران معًا؛ لذلك لا يساهم في قوة الإرجاع لهذا النمط.'),
    makeQuestion('q-ch4-5', 'ch4',
      'Dans le même système symétrique, quelle pulsation correspond au mode en opposition de phase ?',
      'في النظام المتناظر نفسه، ما النبضة الموافقة لنمط الطور المتعاكس؟',
      [['$\\omega_2=\\sqrt{(k+2k_c)/m}$', '$\\omega_2=\\sqrt{(k+2k_c)/m}$'], ['$\\omega_2=\\sqrt{k/m}$', '$\\omega_2=\\sqrt{k/m}$'], ['$\\omega_2=\\sqrt{(k+k_c)/m}$', '$\\omega_2=\\sqrt{(k+k_c)/m}$'], ['$\\omega_2=\\sqrt{m/(k+2k_c)}$', '$\\omega_2=\\sqrt{m/(k+2k_c)}$']], 0,
      'En opposition de phase, le ressort central s’étire de deux fois le déplacement modal; la raideur modale devient $k+2k_c$.',
      'في نمط الطور المتعاكس يتمدد النابض المركزي بمقدار ضعف الإزاحة النمطية؛ فتصبح الصلابة النمطية $k+2k_c$.'),
    makeQuestion('q-ch4-6', 'ch4',
      'Dans quelles conditions observe-t-on le phénomène de battements décrit dans le cours ?',
      'في أي ظروف تُلاحظ ظاهرة النبضات (Battements) كما يصفها الدرس؟',
      [['Deux oscillations de fréquences voisines se superposent', 'تتراكب ذبذبتان بترددين متقاربين'], ['Une seule fréquence est présente', 'يوجد تردد واحد فقط'], ['Les fréquences sont très éloignées', 'الترددان متباعدان جدًا'], ['Le système est statique', 'النظام ساكن']], 0,
      'La superposition de deux pulsations proches produit une modulation lente de l’amplitude.',
      'يؤدي تراكب نبضتين متقاربتين إلى تغير بطيء في السعة.'),
    makeQuestion('q-ch4-7', 'ch4',
      'Quel élément réalise un couplage élastique entre deux oscillateurs mécaniques ?',
      'أي عنصر يحقق اقترانًا مرنًا بين مذبذبين ميكانيكيين؟',
      [['Un ressort reliant les sous-systèmes', 'نابض يصل بين النظامين الفرعيين'], ['Un amortisseur fixé uniquement au bâti', 'مخمد مثبت بالهيكل فقط'], ['Une masse immobile isolée', 'كتلة ساكنة معزولة'], ['Une source lumineuse', 'مصدر ضوئي']], 0,
      'Le cours distingue les couplages élastique (ressort), inertiel (masse) et visqueux (amortisseur).',
      'يميز الدرس بين الاقتران المرن (نابض) والقصوري (كتلة) واللزج (مخمد).'),
    makeQuestion('q-ch5-4', 'ch5',
      'Quelle célérité décrit une onde transversale sur une corde de tension T et de masse linéique μ ?',
      'ما سرعة انتشار الموجة المستعرضة على وتر شدّه T وكثافته الخطية μ؟',
      [['$V=\\sqrt{T/\\mu}$', '$V=\\sqrt{T/\\mu}$'], ['$V=\\sqrt{\\mu/T}$', '$V=\\sqrt{\\mu/T}$'], ['$V=T\\mu$', '$V=T\\mu$'], ['$V=T/\\mu$', '$V=T/\\mu$']], 0,
      'Pour une corde idéale, la célérité est la racine du rapport entre la tension et la masse linéique.',
      'في الوتر المثالي تكون سرعة الانتشار الجذر التربيعي لنسبة الشد إلى الكثافة الخطية.'),
    makeQuestion('q-ch5-5', 'ch5',
      'Quelle impédance caractéristique correspond à cette corde tendue ?',
      'ما الممانعة المميزة الموافقة لهذا الوتر المشدود؟',
      [['$Z_c=\\sqrt{\\mu T}$', '$Z_c=\\sqrt{\\mu T}$'], ['$Z_c=\\sqrt{T/\\mu}$', '$Z_c=\\sqrt{T/\\mu}$'], ['$Z_c=T+\\mu$', '$Z_c=T+\\mu$'], ['$Z_c=\\mu/T$', '$Z_c=\\mu/T$']], 0,
      'L’impédance caractéristique d’une corde est $Z_c=\\mu V$; en substituant $V=\\sqrt{T/\\mu}$, on obtient $\\sqrt{\\mu T}$.',
      'الممانعة المميزة للوتر هي $Z_c=\\mu V$؛ وبالتعويض عن $V=\\sqrt{T/\\mu}$ نحصل على $\\sqrt{\\mu T}$.'),
    makeQuestion('q-ch5-6', 'ch5',
      'Pour une onde stationnaire avec $|R|<1$, quelle expression donne le rapport des amplitudes maximale et minimale ?',
      'لموجة واقفة مع $|R|<1$، ما العلاقة التي تعطي نسبة السعة العظمى إلى الصغرى؟',
      [['$\\tau=(1+|R|)/(1-|R|)$', '$\\tau=(1+|R|)/(1-|R|)$'], ['$\\tau=1-|R|$', '$\\tau=1-|R|$'], ['$\\tau=|R|/(1+|R|)$', '$\\tau=|R|/(1+|R|)$'], ['$\\tau=1+|R|^2$', '$\\tau=1+|R|^2$']], 0,
      'Les enveloppes sont $Y_{max}=1+|R|$ et $Y_{min}=1-|R|$, d’où leur rapport.',
      'غلافا السعة هما $Y_{max}=1+|R|$ و $Y_{min}=1-|R|$، ومنهما نحصل على النسبة.'),
    makeQuestion('q-ch5-7', 'ch5',
      'Dans le corrigé acoustique ENSH, quel coefficient de réflexion de pression obtient-on à l’extrémité amortie ?',
      'وفق التصحيح الصوتي لـ ENSH، ما معامل انعكاس الضغط عند الطرف المخمد؟',
      [['$R_p=(\\alpha-\\rho VS)/(\\alpha+\\rho VS)$', '$R_p=(\\alpha-\\rho VS)/(\\alpha+\\rho VS)$'], ['$R_p=(\\alpha+\\rho VS)/(\\alpha-\\rho VS)$', '$R_p=(\\alpha+\\rho VS)/(\\alpha-\\rho VS)$'], ['$R_p=\\rho V/\\alpha$', '$R_p=\\rho V/\\alpha$'], ['$R_p=\\alpha+\\rho V$', '$R_p=\\alpha+\\rho V$']], 0,
      'La condition dynamique au bord donne le rapport des pressions réfléchie et incidente sous cette forme.',
      'يعطي شرط الحركة عند الحد نسبة الضغط المنعكس إلى الساقط بهذه الصيغة.')
    ,
    {
      id: 'q-ch1-builder-ec',
      moduleId: 'physique_03',
      chapterId: 'ch1',
      type: 'equation_builder',
      needsReview: false,
      prompt: { fr: 'Construire Ec pour une masse–ressort.', ar: 'ركّب Ec لنظام كتلة ونابض.', en: 'Build Ec for a mass–spring system.' },
      equationPrompt: { fr: 'Énergie cinétique Ec', ar: 'الطاقة الحركية Ec', en: 'Kinetic energy Ec' },
      choices: [],
      chipPool: ['\\frac12 m \\dot{x}^{2}', '\\frac12 k x^{2}', '\\frac12 J \\dot{\\theta}^{2}', '-mgl\\cos\\theta'],
      distractors: ['+', '-', '\\frac12 m x^{2}', '\\frac12 k \\dot{x}^{2}'],
      acceptedAnswers: ['\\frac12 m \\dot{x}^{2}'],
      answer: 0,
      diagramId: 'mass-spring-damper',
      explanation: { fr: 'Pour une masse m animée d’une vitesse $\\dot{x}$, $E_c=\\frac12m\\dot{x}^{2}$.', ar: 'لكتلة m سرعتها $\\dot{x}$، $E_c=\\frac12m\\dot{x}^{2}$.', en: 'For a mass m with velocity $\\dot{x}$, $E_c=\\frac12m\\dot{x}^{2}$.' }
    },
    {
      id: 'q-ch1-builder-ep',
      moduleId: 'physique_03',
      chapterId: 'ch1',
      type: 'equation_builder',
      needsReview: false,
      prompt: { fr: 'Construire Ep pour un ressort linéaire.', ar: 'ركّب Ep لنابض خطي.', en: 'Build Ep for a linear spring.' },
      equationPrompt: { fr: 'Énergie potentielle Ep', ar: 'الطاقة الكامنة Ep', en: 'Potential energy Ep' },
      choices: [],
      chipPool: ['\\frac12 k x^{2}', '\\frac12 m \\dot{x}^{2}', '\\frac12 J \\dot{\\theta}^{2}', '-mgl\\cos\\theta'],
      distractors: ['+', '-', '\\frac12 k \\dot{x}^{2}', 'k x'],
      acceptedAnswers: ['\\frac12 k x^{2}'],
      answer: 0,
      diagramId: 'mass-spring-damper',
      explanation: { fr: 'Pour un ressort de raideur k, $E_p=\\frac12kx^2$.', ar: 'لنابض صلابته k، $E_p=\\frac12kx^2$.', en: 'For a spring of stiffness k, $E_p=\\frac12kx^2$.' }
    },
    {
      id: 'q-ch1-builder-pendulum',
      moduleId: 'physique_03',
      chapterId: 'ch1',
      type: 'equation_builder',
      needsReview: false,
      prompt: { fr: 'Construire Ep pour un pendule simple.', ar: 'ركّب Ep لبندول بسيط.', en: 'Build Ep for a simple pendulum.' },
      equationPrompt: { fr: 'Énergie potentielle Ep', ar: 'الطاقة الكامنة Ep', en: 'Potential energy Ep' },
      choices: [],
      chipPool: ['-mgl\\cos\\theta', '\\frac12 J \\dot{\\theta}^{2}', '\\frac12 m \\dot{x}^{2}', 'mgl(1-\\cos\\theta)'],
      distractors: ['+', '-', '+mgl\\cos\\theta', '\\frac12 k x^{2}'],
      acceptedAnswers: ['-mgl\\cos\\theta', 'mgl(1-\\cos\\theta)'],
      answer: 0,
      diagramId: 'simple-pendulum',
      explanation: { fr: 'Deux conventions sont équivalentes à une constante additive près: $-mgl\\cos\\theta$ ou $mgl(1-\\cos\\theta)$.', ar: 'اتفاقيتان متكافئتان باستثناء ثابت جمعي: $-mgl\\cos\\theta$ أو $mgl(1-\\cos\\theta)$.', en: 'Two conventions differ only by an additive constant: $-mgl\\cos\\theta$ or $mgl(1-\\cos\\theta)$.' }
    },
    // --- True/False items ---
    { id: 'tf-ch1-1', chapterId: 'ch1', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : pour un oscillateur libre non amorti, la pulsation propre $\\omega_0$ dépend de l’amplitude initiale.', ar: 'صح أم خطأ: بالنسبة لمذبذب حر غير مخمد، تعتمد النبضة الذاتية $\\omega_0$ على السعة الابتدائية.', en: 'True or false: for a free undamped oscillator, the natural frequency $\\omega_0$ depends on the initial amplitude.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : $\\omega_0$ ne dépend que des paramètres du système ($\\sqrt{k/m}$), pas des conditions initiales.', ar: 'خطأ: $\\omega_0$ يعتمد فقط على معاملات النظام ($\\sqrt{k/m}$) وليس على الشروط الابتدائية.', en: 'False: $\\omega_0$ depends only on system parameters ($\\sqrt{k/m}$), not on initial conditions.' } },
    { id: 'tf-ch1-2', chapterId: 'ch1', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : le lagrangien d’un système conservatif est $\\mathcal{L}=E_c-E_p$.', ar: 'صح أم خطأ: لاغرانجيان نظام محافظ هو $\\mathcal{L}=E_c-E_p$.', en: 'True or false: the Lagrangian of a conservative system is $\\mathcal{L}=E_c-E_p$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : c’est la définition du lagrangien pour forces conservatives.', ar: 'صح: هذا هو تعريف اللاغرانجيان عند وجود قوى محافظة.', en: 'True: this is the definition of the Lagrangian for conservative forces.' } },
    { id: 'tf-ch2-1', chapterId: 'ch2', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : en régime pseudopériodique, l’amplitude décroît exponentiellement comme $e^{-\\delta t}$.', ar: 'صح أم خطأ: في النظام شبه الدوري، تتناقص السعة أسيًا مثل $e^{-\\delta t}$.', en: 'True or false: in the underdamped regime, the amplitude decays exponentially as $e^{-\\delta t}$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : la réponse contient le facteur $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.', ar: 'صح: تحتوي الاستجابة على العامل $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.', en: 'True: the response contains the factor $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.' } },
    { id: 'tf-ch2-2', chapterId: 'ch2', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : au régime critique ($\\delta=\\omega_0$), le système oscille avec une pulsation réelle.', ar: 'صح أم خطأ: عند النظام النقدي ($\\delta=\\omega_0$)، يتذبذب النظام بنبضة حقيقية.', en: 'True or false: at critical damping ($\\delta=\\omega_0$), the system oscillates with a real angular frequency.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : au régime critique le retour à l’équilibre est apériodique (racine double réelle).', ar: 'خطأ: عند النظام النقدي العودة إلى التوازن لادورية (جذر حقيقي مضاعف).', en: 'False: at critical damping the return to equilibrium is aperiodic (double real root).' } },
    { id: 'tf-ch3-1', chapterId: 'ch3', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : en régime permanent forcé, la réponse oscille à la pulsation propre $\\omega_0$.', ar: 'صح أم خطأ: في النظام الدائم القسري، تستجيب الحركة بالنبضة الذاتية $\\omega_0$.', en: 'True or false: in forced steady state, the response oscillates at the natural frequency $\\omega_0$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : la réponse permanente suit la fréquence de l’excitation $\\Omega$.', ar: 'خطأ: تستجيب الحركة الدائمة بتردد الاستثارة $\\Omega$.', en: 'False: the steady response follows the driving frequency $\\Omega$.' } },
    { id: 'tf-ch3-2', chapterId: 'ch3', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : sans amortissement, l’amplitude à la résonance devient infinie.', ar: 'صح أم خطأ: من دون خمود، تصبح السعة عند الرنين لا نهائية.', en: 'True or false: without damping, the amplitude at resonance becomes infinite.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : le dénominateur s’annule à $\\Omega=\\omega_0$ si $\\delta=0$.', ar: 'صح: ينعدم المقام عند $\\Omega=\\omega_0$ إذا كان $\\delta=0$.', en: 'True: the denominator vanishes at $\\Omega=\\omega_0$ when $\\delta=0$.' } },
    { id: 'tf-ch4-1', chapterId: 'ch4', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : un système à deux DDL possède deux pulsations propres.', ar: 'صح أم خطأ: نظام درجتي حرية له نبضتان ذاتيتان.', en: 'True or false: a 2-DOF system has two natural frequencies.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : l’équation caractéristique $\\det(K-\\omega^2M)=0$ est du second degré en $\\omega^2$.', ar: 'صح: المعادلة المميزة $\\det(K-\\omega^2M)=0$ من الدرجة الثانية في $\\omega^2$.', en: 'True: the characteristic equation $\\det(K-\\omega^2M)=0$ is quadratic in $\\omega^2$.' } },
    { id: 'tf-ch4-2', chapterId: 'ch4', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : les battements exigent deux pulsations très éloignées.', ar: 'صح أم خطأ: تتطلب ظاهرة النبضات نبضتين متباعدتين جدًا.', en: 'True or false: beats require two very distant frequencies.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : les battements naissent de deux pulsations voisines.', ar: 'خطأ: تنشأ النبضات عن نبضتين متقاربتين.', en: 'False: beats arise from two nearby frequencies.' } },
    { id: 'tf-ch5-1', chapterId: 'ch5', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : la célérité sur une corde vaut $V=\\sqrt{T/\\mu}$.', ar: 'صح أم خطأ: سرعة الانتشار على وتر هي $V=\\sqrt{T/\\mu}$.', en: 'True or false: the wave speed on a string is $V=\\sqrt{T/\\mu}$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : c’est la célérité d’une onde transversale sur une corde idéale.', ar: 'صح: هذه سرعة الموجة المستعرضة على وتر مثالي.', en: 'True: this is the speed of a transverse wave on an ideal string.' } },
    { id: 'tf-ch5-2', chapterId: 'ch5', type: 'true_false', needsReview: false, prompt: { fr: 'Vrai ou faux : si l’impédance terminale est adaptée ($Z_T=Z_c$), la réflexion est totale.', ar: 'صح أم خطأ: إذا كانت الممانعة الطرفية مطابقة ($Z_T=Z_c$)، يكون الانعكاس كليًا.', en: 'True or false: if the terminal impedance is matched ($Z_T=Z_c$), reflection is total.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : $R=0$ en adaptation parfaite, il n’y a aucune onde réfléchie.', ar: 'خطأ: مع التطابق التام $R=0$، لا توجد موجة منعكسة.', en: 'False: with perfect matching $R=0$, there is no reflected wave.' } },
    // --- Multi-step EMD-style boss items (grounded in exam2023 & RCVER exercises) ---
    {
      id: 'boss-ch2-exam2023', chapterId: 'ch2', type: 'multi_step', needsReview: false, diagramId: 'mass-spring-damper',
      prompt: { fr: 'EMD — Tige avec masses m₁, m₂ aux extrémités, ressort k et amortisseur α, pivot O. Étapes : Ec → Ep → D → équation.', ar: 'امتحان — قضيب بكتلتين m₁ و m₂ في الطرفين ونابض k ومخمد α ومحور O. الخطوات: Ec ← Ep ← D ← المعادلة.', en: 'EMD — Rod with masses m₁, m₂ at the ends, spring k, damper α, pivot O. Steps: Ec → Ep → D → equation.' },
      choices: [], answer: 0,
      explanation: { fr: 'On applique Lagrange : $\\mathcal{L}=E_c-E_p$, puis la dissipation de Rayleigh.', ar: 'نطبق لاغرانج: $\\mathcal{L}=E_c-E_p$، ثم تبديد رايلي.', en: 'Apply Lagrange: $\\mathcal{L}=E_c-E_p$, then Rayleigh dissipation.' },
      steps: [
        { id: 's1', prompt: { fr: '1) L’énergie cinétique de rotation s’écrit :', ar: '1) تُكتب الطاقة الحركية الدورانية:', en: '1) The rotational kinetic energy is:' }, choices: [{ fr: '$E_c=\\frac12 J_O\\dot{\\theta}^2$', ar: '$E_c=\\frac12 J_O\\dot{\\theta}^2$', en: '$E_c=\\frac12 J_O\\dot{\\theta}^2$' }, { fr: '$E_c=\\frac12 m\\dot{\\theta}^2$', ar: '$E_c=\\frac12 m\\dot{\\theta}^2$', en: '$E_c=\\frac12 m\\dot{\\theta}^2$' }, { fr: '$E_c=J_O\\ddot{\\theta}$', ar: '$E_c=J_O\\ddot{\\theta}$', en: '$E_c=J_O\\ddot{\\theta}$' }], answer: 0, explanation: { fr: 'Rotation autour de O : $E_c=\\frac12J_O\\dot\\theta^2$.', ar: 'دوران حول O: $E_c=\\frac12J_O\\dot\\theta^2$.', en: 'Rotation about O: $E_c=\\frac12J_O\\dot\\theta^2$.' } },
        { id: 's2', prompt: { fr: '2) La fonction de dissipation de l’amortisseur α (en rotation) :', ar: '2) دالة تبديد المخمد α (دورانيًا):', en: '2) The dissipation function of damper α (rotational):' }, choices: [{ fr: '$D=\\frac12\\alpha\\dot{\\theta}^2$', ar: '$D=\\frac12\\alpha\\dot{\\theta}^2$', en: '$D=\\frac12\\alpha\\dot{\\theta}^2$' }, { fr: '$D=\\alpha\\dot{\\theta}$', ar: '$D=\\alpha\\dot{\\theta}$', en: '$D=\\alpha\\dot{\\theta}$' }, { fr: '$D=\\frac12k\\theta^2$', ar: '$D=\\frac12k\\theta^2$', en: '$D=\\frac12k\\theta^2$' }], answer: 0, explanation: { fr: 'Rayleigh : moitié de la puissance dissipée $\\alpha\\dot\\theta^2$.', ar: 'رايلي: نصف الاستطاعة المبددة $\\alpha\\dot\\theta^2$.', en: 'Rayleigh: half the dissipated power $\\alpha\\dot\\theta^2$.' } },
        { id: 's3', prompt: { fr: '3) L’équation du mouvement (équilibre θ=0 non déformé) :', ar: '3) معادلة الحركة (التوازن θ=0 غير مشوه):', en: '3) The equation of motion (θ=0 undeformed equilibrium):' }, choices: [{ fr: '$J_O\\ddot{\\theta}+\\alpha\\dot{\\theta}+K_{eff}\\theta=0$', ar: '$J_O\\ddot{\\theta}+\\alpha\\dot{\\theta}+K_{eff}\\theta=0$', en: '$J_O\\ddot{\\theta}+\\alpha\\dot{\\theta}+K_{eff}\\theta=0$' }, { fr: '$J_O\\dot{\\theta}+K_{eff}\\theta=0$', ar: '$J_O\\dot{\\theta}+K_{eff}\\theta=0$', en: '$J_O\\dot{\\theta}+K_{eff}\\theta=0$' }, { fr: '$\\ddot{\\theta}=\\alpha\\theta$', ar: '$\\ddot{\\theta}=\\alpha\\theta$', en: '$\\ddot{\\theta}=\\alpha\\theta$' }], answer: 0, explanation: { fr: 'Forme canonique amortie généralisée.', ar: 'الشكل القانوني المخمد المعمم.', en: 'Generalized damped canonical form.' } },
        { id: 's4', prompt: { fr: '4) Condition pour que le système oscille (régime pseudopériodique) :', ar: '4) شرط تذبذب النظام (نظام شبه دوري):', en: '4) Condition for oscillation (underdamped regime):' }, choices: [{ fr: '$\\alpha^2<4J_OK_{eff}$', ar: '$\\alpha^2<4J_OK_{eff}$', en: '$\\alpha^2<4J_OK_{eff}$' }, { fr: '$\\alpha^2>4J_OK_{eff}$', ar: '$\\alpha^2>4J_OK_{eff}$', en: '$\\alpha^2>4J_OK_{eff}$' }, { fr: '$\\alpha=0$', ar: '$\\alpha=0$', en: '$\\alpha=0$' }], answer: 0, explanation: { fr: 'Discriminant négatif : $\\alpha^2-4J_OK_{eff}<0$.', ar: 'المميز سالب: $\\alpha^2-4J_OK_{eff}<0$.', en: 'Negative discriminant: $\\alpha^2-4J_OK_{eff}<0$.' } }
      ]
    },
    {
      id: 'boss-ch3-forced', chapterId: 'ch3', type: 'multi_step', needsReview: false, diagramId: 'resonance-curves',
      prompt: { fr: 'EMD — Oscillateur forcé amorti. Étapes : équation → ω₀ → amplitude permanente.', ar: 'امتحان — مذبذب قسري مخمد. الخطوات: المعادلة ← ω₀ ← السعة الدائمة.', en: 'EMD — Damped forced oscillator. Steps: equation → ω₀ → steady amplitude.' },
      choices: [], answer: 0,
      explanation: { fr: 'Méthode : Newton puis réponse harmonique permanente.', ar: 'الطريقة: نيوتن ثم الاستجابة التوافقية الدائمة.', en: 'Method: Newton, then steady harmonic response.' },
      steps: [
        { id: 's1', prompt: { fr: '1) L’équation sous force $F_0\\cos(\\Omega t)$ :', ar: '1) المعادلة تحت القوة $F_0\\cos(\\Omega t)$:', en: '1) The equation under force $F_0\\cos(\\Omega t)$:' }, choices: [{ fr: '$m\\ddot q+\\alpha\\dot q+kq=F_0\\cos(\\Omega t)$', ar: '$m\\ddot q+\\alpha\\dot q+kq=F_0\\cos(\\Omega t)$', en: '$m\\ddot q+\\alpha\\dot q+kq=F_0\\cos(\\Omega t)$' }, { fr: '$m\\ddot q+k\\dot q+\\alpha q=0$', ar: '$m\\ddot q+k\\dot q+\\alpha q=0$', en: '$m\\ddot q+k\\dot q+\\alpha q=0$' }, { fr: '$\\ddot q=F_0\\cos(\\Omega t)$', ar: '$\\ddot q=F_0\\cos(\\Omega t)$', en: '$\\ddot q=F_0\\cos(\\Omega t)$' }], answer: 0, explanation: { fr: 'Inertie + amortissement + rappel = excitation.', ar: 'عطالة + خمود + إرجاع = استثارة.', en: 'Inertia + damping + restoring = excitation.' } },
        { id: 's2', prompt: { fr: '2) La pulsation propre et le coefficient d’amortissement :', ar: '2) النبضة الذاتية ومعامل الخمود:', en: '2) Natural frequency and damping coefficient:' }, choices: [{ fr: '$\\omega_0=\\sqrt{k/m},\\ 2\\delta=\\alpha/m$', ar: '$\\omega_0=\\sqrt{k/m},\\ 2\\delta=\\alpha/m$', en: '$\\omega_0=\\sqrt{k/m},\\ 2\\delta=\\alpha/m$' }, { fr: '$\\omega_0=m/k,\\ \\delta=\\alpha k$', ar: '$\\omega_0=m/k,\\ \\delta=\\alpha k$', en: '$\\omega_0=m/k,\\ \\delta=\\alpha k$' }, { fr: '$\\omega_0=\\sqrt{m/k},\\ 2\\delta=k/\\alpha$', ar: '$\\omega_0=\\sqrt{m/k},\\ 2\\delta=k/\\alpha$', en: '$\\omega_0=\\sqrt{m/k},\\ 2\\delta=k/\\alpha$' }], answer: 0, explanation: { fr: 'Division par m.', ar: 'القسمة على m.', en: 'Divide by m.' } },
        { id: 's3', prompt: { fr: '3) L’amplitude permanente vaut :', ar: '3) السعة الدائمة تساوي:', en: '3) The steady amplitude is:' }, choices: [{ fr: '$A(\\Omega)=\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}$', ar: '$A(\\Omega)=\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}$', en: '$A(\\Omega)=\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\Omega^2)^2+4\\delta^2\\Omega^2}}$' }, { fr: '$A=F_0m$', ar: '$A=F_0m$', en: '$A=F_0m$' }, { fr: '$A=F_0/(k-m\\Omega)$', ar: '$A=F_0/(k-m\\Omega)$', en: '$A=F_0/(k-m\\Omega)$' }], answer: 0, explanation: { fr: 'Module de la raideur dynamique.', ar: 'مقدار الصلابة الديناميكية.', en: 'Magnitude of dynamic stiffness.' } }
      ]
    },
    {
      id: 'boss-ch4-coupled', chapterId: 'ch4', type: 'multi_step', needsReview: false, diagramId: 'coupled-oscillators',
      prompt: { fr: 'EMD — Deux masses identiques m, ressorts k, couplage central k_c. Étapes : équations → modes → pulsations.', ar: 'امتحان — كتلتان متماثلتان m ونوابض k واقتران مركزي k_c. الخطوات: المعادلات ← الأوضاع ← النبضات.', en: 'EMD — Two identical masses m, springs k, central coupling k_c. Steps: equations → modes → frequencies.' },
      choices: [], answer: 0,
      explanation: { fr: 'Coordonnées x₁, x₂ et découplage modal.', ar: 'الإحداثيان x₁ وx₂ وفك الاقتران النمطي.', en: 'Coordinates x₁, x₂ and modal decoupling.' },
      steps: [
        { id: 's1', prompt: { fr: '1) Le système libre non amorti s’écrit :', ar: '1) يُكتب النظام الحر غير المخمد:', en: '1) The free undamped system is:' }, choices: [{ fr: '$m\\ddot x_1+kx_1+k_c(x_1-x_2)=0$', ar: '$m\\ddot x_1+kx_1+k_c(x_1-x_2)=0$', en: '$m\\ddot x_1+kx_1+k_c(x_1-x_2)=0$' }, { fr: '$m\\ddot x_1=kx_2$', ar: '$m\\ddot x_1=kx_2$', en: '$m\\ddot x_1=kx_2$' }, { fr: '$\\ddot x_1+\\ddot x_2=0$', ar: '$\\ddot x_1+\\ddot x_2=0$', en: '$\\ddot x_1+\\ddot x_2=0$' }], answer: 0, explanation: { fr: 'Le couplage dépend de l’allongement relatif.', ar: 'يعتمد الاقتران على الاستطالة النسبية.', en: 'Coupling depends on relative stretch.' } },
        { id: 's2', prompt: { fr: '2) Les pulsations propres se déduisent de :', ar: '2) تُستنتج النبضات الذاتية من:', en: '2) Natural frequencies come from:' }, choices: [{ fr: '$\\det(K-\\omega^2M)=0$', ar: '$\\det(K-\\omega^2M)=0$', en: '$\\det(K-\\omega^2M)=0$' }, { fr: '$E_c=E_p$', ar: '$E_c=E_p$', en: '$E_c=E_p$' }, { fr: '$\\omega_1=\\omega_2$', ar: '$\\omega_1=\\omega_2$', en: '$\\omega_1=\\omega_2$' }], answer: 0, explanation: { fr: 'Problème aux valeurs propres.', ar: 'مسألة القيم الذاتية.', en: 'Eigenvalue problem.' } },
        { id: 's3', prompt: { fr: '3) Mode en opposition de phase :', ar: '3) نمط الطور المتعاكس:', en: '3) Out-of-phase mode:' }, choices: [{ fr: '$\\omega_2=\\sqrt{(k+2k_c)/m}$', ar: '$\\omega_2=\\sqrt{(k+2k_c)/m}$', en: '$\\omega_2=\\sqrt{(k+2k_c)/m}$' }, { fr: '$\\omega_2=\\sqrt{k/m}$', ar: '$\\omega_2=\\sqrt{k/m}$', en: '$\\omega_2=\\sqrt{k/m}$' }, { fr: '$\\omega_2=\\sqrt{k_cm}$', ar: '$\\omega_2=\\sqrt{k_cm}$', en: '$\\omega_2=\\sqrt{k_cm}$' }], answer: 0, explanation: { fr: 'Le ressort central travaille deux fois.', ar: 'يعمل النابض المركزي مرتين.', en: 'The central spring works twice.' } }
      ]
    },
    {
      id: 'boss-ch5-string', chapterId: 'ch5', type: 'multi_step', needsReview: false, diagramId: 'wave-propagation',
      prompt: { fr: 'EMD — Corde semi-infinie (μ, T) terminée par m, K, α. Étapes : ondes → Zc → ZT → R.', ar: 'امتحان — وتر نصف لا نهائي (μ, T) منتهٍ بـ m وK وα. الخطوات: الموجات ← Zc ← ZT ← R.', en: 'EMD — Semi-infinite string (μ, T) terminated by m, K, α. Steps: waves → Zc → ZT → R.' },
      choices: [], answer: 0,
      explanation: { fr: 'D’après le corrigé ENSH 2026.', ar: 'وفق تصحيح ENSH 2026.', en: 'Per the ENSH 2026 answer key.' },
      steps: [
        { id: 's1', prompt: { fr: '1) Déplacement incident et réfléchi en x<0 :', ar: '1) إزاحة ساقطة ومنعكسة عند x<0:', en: '1) Incident and reflected displacement for x<0:' }, choices: [{ fr: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$', ar: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$', en: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$' }, { fr: '$y=Ae^{-kx}$', ar: '$y=Ae^{-kx}$', en: '$y=Ae^{-kx}$' }, { fr: '$y=A\\cos(kx)$', ar: '$y=A\\cos(kx)$', en: '$y=A\\cos(kx)$' }], answer: 0, explanation: { fr: 'Termes progressifs incident et réfléchi.', ar: 'حدان متقدمان: ساقط ومنعكس.', en: 'Incident and reflected progressive terms.' } },
        { id: 's2', prompt: { fr: '2) Célérité et impédance caractéristique :', ar: '2) السرعة والممانعة المميزة:', en: '2) Speed and characteristic impedance:' }, choices: [{ fr: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$', ar: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$', en: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$' }, { fr: '$V=T/\\mu,\\ Z_c=\\mu T$', ar: '$V=T/\\mu,\\ Z_c=\\mu T$', en: '$V=T/\\mu,\\ Z_c=\\mu T$' }, { fr: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$', ar: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$', en: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$' }], answer: 0, explanation: { fr: 'Corde idéale sous tension T.', ar: 'وتر مثالي تحت الشد T.', en: 'Ideal string under tension T.' } },
        { id: 's3', prompt: { fr: '3) Coefficient de réflexion en déplacement :', ar: '3) معامل انعكاس الإزاحة:', en: '3) Displacement reflection coefficient:' }, choices: [{ fr: '$R=(Z_c-Z_T)/(Z_c+Z_T)$', ar: '$R=(Z_c-Z_T)/(Z_c+Z_T)$', en: '$R=(Z_c-Z_T)/(Z_c+Z_T)$' }, { fr: '$R=Z_T/Z_c$', ar: '$R=Z_T/Z_c$', en: '$R=Z_T/Z_c$' }, { fr: '$R=Z_cZ_T$', ar: '$R=Z_cZ_T$', en: '$R=Z_cZ_T$' }], answer: 0, explanation: { fr: 'Adaptation d’impédance au bord.', ar: 'مطابقة الممانعة عند الحد.', en: 'Impedance matching at the boundary.' } }
      ]
    },
{
      id: 'q-ch1-3',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'énergie cinétique d\'une masse $m$ en translation de vitesse $\\dot x$ vaut :',
        ar: 'الطاقة الحركية لكتلة $m$ بسرعة $\\dot x$ هي:',
        en: 'The kinetic energy of a mass $m$ translating at speed $\\dot x$ is:'
      },
      choices: [
        {
          fr: '$E_c=\\tfrac{1}{2}m\\dot x^2$',
          ar: '$E_c=\\tfrac{1}{2}m\\dot x^2$',
          en: '$E_c=\\tfrac{1}{2}m\\dot x^2$'
        },
        {
          fr: '$E_c=m\\dot x$',
          ar: '$E_c=m\\dot x$',
          en: '$E_c=m\\dot x$'
        },
        {
          fr: '$E_c=\\tfrac{1}{2}k x^2$',
          ar: '$E_c=\\tfrac{1}{2}k x^2$',
          en: '$E_c=\\tfrac{1}{2}k x^2$'
        },
        {
          fr: '$E_c=mgh$',
          ar: '$E_c=mgh$',
          en: '$E_c=mgh$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'En translation $E_c=\\tfrac{1}{2}m\\dot x^2$.',
        ar: 'في الانتقال $E_c=\\tfrac{1}{2}m\\dot x^2$.',
        en: 'For translation $E_c=\\tfrac{1}{2}m\\dot x^2$.'
      }
    },
{
      id: 'q-ch1-4',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'énergie potentielle élastique d\'un ressort $k$ étiré de $x$ vaut :',
        ar: 'الطاقة الكامنة المرونية لنابض $k$ ومطاله $x$ هي:',
        en: 'Elastic potential energy of a spring $k$ stretched by $x$ is:'
      },
      choices: [
        {
          fr: '$E_p=\\tfrac{1}{2}k x^2$',
          ar: '$E_p=\\tfrac{1}{2}k x^2$',
          en: '$E_p=\\tfrac{1}{2}k x^2$'
        },
        {
          fr: '$E_p=k x$',
          ar: '$E_p=k x$',
          en: '$E_p=k x$'
        },
        {
          fr: '$E_p=\\tfrac{1}{2}m x^2$',
          ar: '$E_p=\\tfrac{1}{2}m x^2$',
          en: '$E_p=\\tfrac{1}{2}m x^2$'
        },
        {
          fr: '$E_p=m g x$',
          ar: '$E_p=m g x$',
          en: '$E_p=m g x$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Pour un ressort linéaire $E_p=\\tfrac{1}{2}k x^2$.',
        ar: 'لنابض خطي $E_p=\\tfrac{1}{2}k x^2$.',
        en: 'For a linear spring $E_p=\\tfrac{1}{2}k x^2$.'
      }
    },
{
      id: 'q-ch1-5',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour un système masse-ressort ($m,k$), la pulsation propre vaut :',
        ar: 'لنظام كتلة-نابض ($m,k$) النبض الذاتي هو:',
        en: 'For a mass-spring system ($m,k$), the natural angular frequency is:'
      },
      choices: [
        {
          fr: '$\\omega_0=\\sqrt{k/m}$',
          ar: '$\\omega_0=\\sqrt{k/m}$',
          en: '$\\omega_0=\\sqrt{k/m}$'
        },
        {
          fr: '$\\omega_0=k/m$',
          ar: '$\\omega_0=k/m$',
          en: '$\\omega_0=k/m$'
        },
        {
          fr: '$\\omega_0=\\sqrt{m/k}$',
          ar: '$\\omega_0=\\sqrt{m/k}$',
          en: '$\\omega_0=\\sqrt{m/k}$'
        },
        {
          fr: '$\\omega_0=2\\pi k$',
          ar: '$\\omega_0=2\\pi k$',
          en: '$\\omega_0=2\\pi k$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'On obtient $\\omega_0=\\sqrt{k/m}$.',
        ar: '$\\omega_0=\\sqrt{k/m}$.',
        en: 'We get $\\omega_0=\\sqrt{k/m}$.'
      }
    },
{
      id: 'q-ch1-6',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La période propre $T_0$ est liée à $\\omega_0$ par :',
        ar: 'الدور الذاتي $T_0$ مرتبط بـ $\\omega_0$ بـ:',
        en: 'The natural period $T_0$ is related to $\\omega_0$ by:'
      },
      choices: [
        {
          fr: '$T_0=2\\pi/\\omega_0$',
          ar: '$T_0=2\\pi/\\omega_0$',
          en: '$T_0=2\\pi/\\omega_0$'
        },
        {
          fr: '$T_0=\\omega_0/2\\pi$',
          ar: '$T_0=\\omega_0/2\\pi$',
          en: '$T_0=\\omega_0/2\\pi$'
        },
        {
          fr: '$T_0=2\\pi\\omega_0$',
          ar: '$T_0=2\\pi\\omega_0$',
          en: '$T_0=2\\pi\\omega_0$'
        },
        {
          fr: '$T_0=1/\\omega_0$',
          ar: '$T_0=1/\\omega_0$',
          en: '$T_0=1/\\omega_0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Par définition $T_0=2\\pi/\\omega_0$.',
        ar: 'بالتعريف $T_0=2\\pi/\\omega_0$.',
        en: 'By definition $T_0=2\\pi/\\omega_0$.'
      }
    },
{
      id: 'q-ch1-7',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le Lagrangien $\\mathcal{L}$ d\'un système conservatif est :',
        ar: 'لاغرانج نظام محافظ هو:',
        en: 'The Lagrangian $\\mathcal{L}$ of a conservative system is:'
      },
      choices: [
        {
          fr: '$\\mathcal{L}=E_c-E_p$',
          ar: '$\\mathcal{L}=E_c-E_p$',
          en: '$\\mathcal{L}=E_c-E_p$'
        },
        {
          fr: '$\\mathcal{L}=E_c+E_p$',
          ar: '$\\mathcal{L}=E_c+E_p$',
          en: '$\\mathcal{L}=E_c+E_p$'
        },
        {
          fr: '$\\mathcal{L}=E_p-E_c$',
          ar: '$\\mathcal{L}=E_p-E_c$',
          en: '$\\mathcal{L}=E_p-E_c$'
        },
        {
          fr: '$\\mathcal{L}=E_c\\,E_p$',
          ar: '$\\mathcal{L}=E_c\\,E_p$',
          en: '$\\mathcal{L}=E_c\\,E_p$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le lagrangien est $E_c-E_p$.',
        ar: 'اللاغرانجي هو $E_c-E_p$.',
        en: 'The Lagrangian is $E_c-E_p$.'
      }
    },
{
      id: 'q-ch1-8',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'équation d\'Euler-Lagrange pour $q$ s\'écrit :',
        ar: 'معادلة أويلر-لاغرانج لـ $q$ تكتب:',
        en: 'The Euler-Lagrange equation for $q$ is:'
      },
      choices: [
        {
          fr: '$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$',
          ar: '$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$',
          en: '$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$'
        },
        {
          fr: '$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$',
          ar: '$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$',
          en: '$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$'
        },
        {
          fr: '$\\frac{d}{dt}(\\mathcal{L})=0$',
          ar: '$\\frac{d}{dt}(\\mathcal{L})=0$',
          en: '$\\frac{d}{dt}(\\mathcal{L})=0$'
        },
        {
          fr: '$m\\ddot q=0$',
          ar: '$m\\ddot q=0$',
          en: '$m\\ddot q=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Forme standard d\'Euler-Lagrange.',
        ar: 'صيغة أويلر-لاغرانج القياسية.',
        en: 'Standard Euler-Lagrange form.'
      }
    },
{
      id: 'q-ch1-9',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour un oscillateur harmonique libre, l\'énergie mécanique totale $E_m$ est :',
        ar: 'لمذبذب توافقي حر، الطاقة الميكانيكية الكلية $E_m$ تكون:',
        en: 'For a free harmonic oscillator, total mechanical energy $E_m$ is:'
      },
      choices: [
        {
          fr: 'Constante',
          ar: 'ثابتة',
          en: 'Constant'
        },
        {
          fr: 'Nulle',
          ar: 'معدومة',
          en: 'Zero'
        },
        {
          fr: 'Croissante',
          ar: 'متزايدة',
          en: 'Increasing'
        },
        {
          fr: 'Aléatoire',
          ar: 'عشوائية',
          en: 'Random'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Sans dissipation, $E_m=E_c+E_p$ se conserve.',
        ar: 'بدون تبدد تُحفظ $E_m$.',
        en: 'Without dissipation, $E_m$ is conserved.'
      }
    },
{
      id: 'q-ch1-10',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La solution générale de $\\ddot q+\\omega_0^2 q=0$ est :',
        ar: 'الحل العام لـ $\\ddot q+\\omega_0^2 q=0$ هو:',
        en: 'The general solution of $\\ddot q+\\omega_0^2 q=0$ is:'
      },
      choices: [
        {
          fr: '$q(t)=A\\cos(\\omega_0 t+\\varphi)$',
          ar: '$q(t)=A\\cos(\\omega_0 t+\\varphi)$',
          en: '$q(t)=A\\cos(\\omega_0 t+\\varphi)$'
        },
        {
          fr: '$q(t)=A e^{\\omega_0 t}$',
          ar: '$q(t)=A e^{\\omega_0 t}$',
          en: '$q(t)=A e^{\\omega_0 t}$'
        },
        {
          fr: '$q(t)=A t+B$',
          ar: '$q(t)=A t+B$',
          en: '$q(t)=A t+B$'
        },
        {
          fr: '$q(t)=A e^{-\\delta t}$',
          ar: '$q(t)=A e^{-\\delta t}$',
          en: '$q(t)=A e^{-\\delta t}$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Mouvement libre non amorti sinusoïdal.',
        ar: 'حركة حرة غير مخمدة جيبية.',
        en: 'Free undamped motion is sinusoidal.'
      }
    },
{
      id: 'q-ch1-11',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le nombre de degrés de liberté (DDL) est :',
        ar: 'عدد درجات الحرية هو:',
        en: 'The number of degrees of freedom (DOF) is:'
      },
      choices: [
        {
          fr: 'Le nombre de coordonnées indépendantes nécessaires',
          ar: 'عدد الإحداثيات المستقلة اللازمة',
          en: 'The number of independent coordinates needed'
        },
        {
          fr: 'Le nombre de ressorts',
          ar: 'عدد النوابض',
          en: 'The number of springs'
        },
        {
          fr: 'La masse totale',
          ar: 'الكتلة الكلية',
          en: 'The total mass'
        },
        {
          fr: 'Le nombre de forces',
          ar: 'عدد القوى',
          en: 'The number of forces'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Un DDL = une coordonnée généralisée indépendante.',
        ar: 'درجة حرية = إحداثي معمم مستقل.',
        en: 'One DOF = one independent generalized coordinate.'
      }
    },
{
      id: 'q-ch1-12',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour un pendule simple de longueur $l$ (petites oscillations), $\\omega_0$ vaut :',
        ar: 'لنواس بسيط طوله $l$ (ذبذبات صغيرة) $\\omega_0$ تساوي:',
        en: 'For a simple pendulum of length $l$ (small oscillations), $\\omega_0$ is:'
      },
      choices: [
        {
          fr: '$\\omega_0=\\sqrt{g/l}$',
          ar: '$\\omega_0=\\sqrt{g/l}$',
          en: '$\\omega_0=\\sqrt{g/l}$'
        },
        {
          fr: '$\\omega_0=\\sqrt{l/g}$',
          ar: '$\\omega_0=\\sqrt{l/g}$',
          en: '$\\omega_0=\\sqrt{l/g}$'
        },
        {
          fr: '$\\omega_0=g/l$',
          ar: '$\\omega_0=g/l$',
          en: '$\\omega_0=g/l$'
        },
        {
          fr: '$\\omega_0=mgl$',
          ar: '$\\omega_0=mgl$',
          en: '$\\omega_0=mgl$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Linéarisé: $\\ddot\\theta+(g/l)\\theta=0$.',
        ar: 'بالمقاربة الخطية: $\\ddot\\theta+(g/l)\\theta=0$.',
        en: 'Linearized: $\\ddot\\theta+(g/l)\\theta=0$.'
      }
    },
{
      id: 'q-ch1-13',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'énergie cinétique d\'un corps en rotation d\'inertie $J$ et vitesse $\\dot\\theta$ est :',
        ar: 'طاقة حركية لجسم دوراني عطالته $J$ وسرعته $\\dot\\theta$ هي:',
        en: 'Kinetic energy of a rotating body with inertia $J$ and speed $\\dot\\theta$ is:'
      },
      choices: [
        {
          fr: '$E_c=\\tfrac{1}{2}J\\dot\\theta^2$',
          ar: '$E_c=\\tfrac{1}{2}J\\dot\\theta^2$',
          en: '$E_c=\\tfrac{1}{2}J\\dot\\theta^2$'
        },
        {
          fr: '$E_c=J\\dot\\theta$',
          ar: '$E_c=J\\dot\\theta$',
          en: '$E_c=J\\dot\\theta$'
        },
        {
          fr: '$E_c=\\tfrac{1}{2}m\\dot\\theta^2$',
          ar: '$E_c=\\tfrac{1}{2}m\\dot\\theta^2$',
          en: '$E_c=\\tfrac{1}{2}m\\dot\\theta^2$'
        },
        {
          fr: '$E_c=\\tfrac{1}{2}J\\theta^2$',
          ar: '$E_c=\\tfrac{1}{2}J\\theta^2$',
          en: '$E_c=\\tfrac{1}{2}J\\theta^2$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'En rotation $E_c=\\tfrac{1}{2}J\\dot\\theta^2$.',
        ar: 'في الدوران $E_c=\\tfrac{1}{2}J\\dot\\theta^2$.',
        en: 'In rotation $E_c=\\tfrac{1}{2}J\\dot\\theta^2$.'
      }
    },
{
      id: 'q-ch1-14',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La condition d\'équilibre statique s\'obtient en annulant :',
        ar: 'شرط التوازن الساكن يحصل بإعدام:',
        en: 'The static equilibrium condition is obtained by setting to zero:'
      },
      choices: [
        {
          fr: '$dE_p/dq$',
          ar: '$dE_p/dq$',
          en: '$dE_p/dq$'
        },
        {
          fr: 'La vitesse',
          ar: 'السرعة',
          en: 'The velocity'
        },
        {
          fr: 'L\'énergie cinétique',
          ar: 'الطاقة الحركية',
          en: 'Kinetic energy'
        },
        {
          fr: 'La masse',
          ar: 'الكتلة',
          en: 'The mass'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'À l\'équilibre $dE_p/dq=0$.',
        ar: 'عند التوازن $dE_p/dq=0$.',
        en: 'At equilibrium $dE_p/dq=0$.'
      }
    },
{
      id: 'q-ch1-15',
      chapterId: 'ch1',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Un système à 1 degré de liberté est décrit par :',
        ar: 'نظام بدرجة حرية واحدة يوصف بـ:',
        en: 'A 1-DOF system is described by:'
      },
      choices: [
        {
          fr: 'Une seule coordonnée généralisée',
          ar: 'إحداثي معمم واحد',
          en: 'One generalized coordinate'
        },
        {
          fr: 'Deux coordonnées indépendantes',
          ar: 'إحداثيين مستقلين',
          en: 'Two independent coordinates'
        },
        {
          fr: 'Aucune coordonnée',
          ar: 'لا إحداثي',
          en: 'No coordinate'
        },
        {
          fr: 'Trois masses',
          ar: 'ثلاث كتل',
          en: 'Three masses'
        }
      ],
      answer: 0,
      explanation: {
        fr: '1 DDL = 1 coordonnée généralisée.',
        ar: 'درجة حرية واحدة = إحداثي معمم واحد.',
        en: '1 DOF = 1 generalized coordinate.'
      }
    },
{
      id: 'q-ch2-2',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'équation d\'un oscillateur amorti libre (1 DDL) est :',
        ar: 'معادلة مهتز مخمد حر هي:',
        en: 'The equation of a free damped oscillator (1 DOF) is:'
      },
      choices: [
        {
          fr: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q=0$',
          ar: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q=0$',
          en: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q=0$'
        },
        {
          fr: '$\\ddot q+\\omega_0^2 q=0$',
          ar: '$\\ddot q+\\omega_0^2 q=0$',
          en: '$\\ddot q+\\omega_0^2 q=0$'
        },
        {
          fr: '$\\ddot q+2\\delta q=0$',
          ar: '$\\ddot q+2\\delta q=0$',
          en: '$\\ddot q+2\\delta q=0$'
        },
        {
          fr: '$\\dot q+\\omega_0 q=0$',
          ar: '$\\dot q+\\omega_0 q=0$',
          en: '$\\dot q+\\omega_0 q=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le terme $2\\delta\\dot q$ modélise l\'amortissement visqueux.',
        ar: 'الحد $2\\delta\\dot q$ يمثل التخميد اللزج.',
        en: '$2\\delta\\dot q$ models viscous damping.'
      }
    },
{
      id: 'q-ch2-3',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le régime pseudo-périodique correspond à :',
        ar: 'النظام شبه الدوري يوافق:',
        en: 'The underdamped regime corresponds to:'
      },
      choices: [
        {
          fr: '$\\delta < \\omega_0$',
          ar: '$\\delta < \\omega_0$',
          en: '$\\delta < \\omega_0$'
        },
        {
          fr: '$\\delta = \\omega_0$',
          ar: '$\\delta = \\omega_0$',
          en: '$\\delta = \\omega_0$'
        },
        {
          fr: '$\\delta > \\omega_0$',
          ar: '$\\delta > \\omega_0$',
          en: '$\\delta > \\omega_0$'
        },
        {
          fr: '$\\delta = 0$ seulement',
          ar: '$\\delta = 0$ فقط',
          en: '$\\delta = 0$ only'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\delta<\\omega_0$ donne des oscillations amorties.',
        ar: '$\\delta<\\omega_0$ يعطي تذبذبات مخمدة.',
        en: '$\\delta<\\omega_0$ gives damped oscillations.'
      }
    },
{
      id: 'q-ch2-4',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le régime critique correspond à :',
        ar: 'النظام الحرج يوافق:',
        en: 'Critical damping corresponds to:'
      },
      choices: [
        {
          fr: '$\\delta = \\omega_0$',
          ar: '$\\delta = \\omega_0$',
          en: '$\\delta = \\omega_0$'
        },
        {
          fr: '$\\delta < \\omega_0$',
          ar: '$\\delta < \\omega_0$',
          en: '$\\delta < \\omega_0$'
        },
        {
          fr: '$\\delta > \\omega_0$',
          ar: '$\\delta > \\omega_0$',
          en: '$\\delta > \\omega_0$'
        },
        {
          fr: '$\\omega_0=0$',
          ar: '$\\omega_0=0$',
          en: '$\\omega_0=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Seuil critique: $\\delta=\\omega_0$.',
        ar: 'العتبة الحرجة: $\\delta=\\omega_0$.',
        en: 'Critical threshold: $\\delta=\\omega_0$.'
      }
    },
{
      id: 'q-ch2-5',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le régime apériodique correspond à :',
        ar: 'النظام اللا دوري يوافق:',
        en: 'Overdamped regime corresponds to:'
      },
      choices: [
        {
          fr: '$\\delta > \\omega_0$',
          ar: '$\\delta > \\omega_0$',
          en: '$\\delta > \\omega_0$'
        },
        {
          fr: '$\\delta < \\omega_0$',
          ar: '$\\delta < \\omega_0$',
          en: '$\\delta < \\omega_0$'
        },
        {
          fr: '$\\delta = \\omega_0$',
          ar: '$\\delta = \\omega_0$',
          en: '$\\delta = \\omega_0$'
        },
        {
          fr: '$\\delta=0$',
          ar: '$\\delta=0$',
          en: '$\\delta=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\delta>\\omega_0$: retour sans oscillation.',
        ar: '$\\delta>\\omega_0$: عودة بدون تذبذب.',
        en: 'Overdamped: no oscillation.'
      }
    },
{
      id: 'q-ch2-6',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La pseudo-pulsation $\\omega_d$ vaut :',
        ar: 'النبض شبه الدوري $\\omega_d$ يساوي:',
        en: 'The damped pseudo-frequency $\\omega_d$ is:'
      },
      choices: [
        {
          fr: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$',
          ar: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$',
          en: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$'
        },
        {
          fr: '$\\omega_d=\\omega_0+\\delta$',
          ar: '$\\omega_d=\\omega_0+\\delta$',
          en: '$\\omega_d=\\omega_0+\\delta$'
        },
        {
          fr: '$\\omega_d=\\sqrt{\\delta^2-\\omega_0^2}$',
          ar: '$\\omega_d=\\sqrt{\\delta^2-\\omega_0^2}$',
          en: '$\\omega_d=\\sqrt{\\delta^2-\\omega_0^2}$'
        },
        {
          fr: '$\\omega_d=\\omega_0/\\delta$',
          ar: '$\\omega_d=\\omega_0/\\delta$',
          en: '$\\omega_d=\\omega_0/\\delta$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.',
        ar: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.',
        en: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.'
      }
    },
{
      id: 'q-ch2-7',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le décrément logarithmique $\\Lambda$ mesure :',
        ar: 'اللوغاريتم التناقصي $\\Lambda$ يقيس:',
        en: 'The logarithmic decrement $\\Lambda$ measures:'
      },
      choices: [
        {
          fr: 'La décroissance d\'amplitude entre deux maxima successifs',
          ar: 'تناقص السعة بين قمتين متتاليتين',
          en: 'Amplitude decay between two successive maxima'
        },
        {
          fr: 'La période propre',
          ar: 'الدور الذاتي',
          en: 'The natural period'
        },
        {
          fr: 'La masse du système',
          ar: 'كتلة النظام',
          en: 'System mass'
        },
        {
          fr: 'La fréquence d\'excitation',
          ar: 'تردد الإثارة',
          en: 'Excitation frequency'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\Lambda=\\delta T_d$.',
        ar: '$\\Lambda=\\delta T_d$.',
        en: '$\\Lambda=\\delta T_d$.'
      }
    },
{
      id: 'q-ch2-8',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le facteur de qualité $Q$ vaut :',
        ar: 'عامل الجودة $Q$ يساوي:',
        en: 'The quality factor $Q$ is:'
      },
      choices: [
        {
          fr: '$Q=\\omega_0/(2\\delta)$',
          ar: '$Q=\\omega_0/(2\\delta)$',
          en: '$Q=\\omega_0/(2\\delta)$'
        },
        {
          fr: '$Q=2\\delta/\\omega_0$',
          ar: '$Q=2\\delta/\\omega_0$',
          en: '$Q=2\\delta/\\omega_0$'
        },
        {
          fr: '$Q=\\delta\\omega_0$',
          ar: '$Q=\\delta\\omega_0$',
          en: '$Q=\\delta\\omega_0$'
        },
        {
          fr: '$Q=\\omega_0-\\delta$',
          ar: '$Q=\\omega_0-\\delta$',
          en: '$Q=\\omega_0-\\delta$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Q=\\omega_0/(2\\delta)$.',
        ar: '$Q=\\omega_0/(2\\delta)$.',
        en: '$Q=\\omega_0/(2\\delta)$.'
      }
    },
{
      id: 'q-ch2-9',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour un amortissement visqueux de coefficient $c$, $2\\delta$ vaut :',
        ar: 'لتخميد لزج معامله $c$ فإن $2\\delta$ تساوي:',
        en: 'For viscous damping coefficient $c$, $2\\delta$ equals:'
      },
      choices: [
        {
          fr: '$c/m$',
          ar: '$c/m$',
          en: '$c/m$'
        },
        {
          fr: '$m/c$',
          ar: '$m/c$',
          en: '$m/c$'
        },
        {
          fr: '$c k$',
          ar: '$c k$',
          en: '$c k$'
        },
        {
          fr: '$k/m$',
          ar: '$k/m$',
          en: '$k/m$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Par identification $2\\delta=c/m$.',
        ar: 'بالمطابقة $2\\delta=c/m$.',
        en: 'By identification $2\\delta=c/m$.'
      }
    },
{
      id: 'q-ch2-10',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'En régime pseudo-périodique, l\'enveloppe est :',
        ar: 'في النظام شبه الدوري، الغلاف هو:',
        en: 'In the underdamped regime, the envelope is:'
      },
      choices: [
        {
          fr: '$e^{-\\delta t}$ décroissante',
          ar: '$e^{-\\delta t}$ متناقص',
          en: 'A decaying $e^{-\\delta t}$'
        },
        {
          fr: 'Une droite',
          ar: 'مستقيم',
          en: 'A straight line'
        },
        {
          fr: 'Constante',
          ar: 'ثابت',
          en: 'Constant'
        },
        {
          fr: 'Croissante',
          ar: 'متزايد',
          en: 'Growing'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'L\'amplitude décroît comme $e^{-\\delta t}$.',
        ar: 'السعة تتناقص كـ $e^{-\\delta t}$.',
        en: 'Amplitude decays as $e^{-\\delta t}$.'
      }
    },
{
      id: 'q-ch2-11',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La pseudo-période $T_d$ s\'exprime par :',
        ar: 'شبه الدور $T_d$ يعبر عنه بـ:',
        en: 'The damped period $T_d$ is given by:'
      },
      choices: [
        {
          fr: '$T_d=2\\pi/\\omega_d$',
          ar: '$T_d=2\\pi/\\omega_d$',
          en: '$T_d=2\\pi/\\omega_d$'
        },
        {
          fr: '$T_d=2\\pi/\\omega_0$',
          ar: '$T_d=2\\pi/\\omega_0$',
          en: '$T_d=2\\pi/\\omega_0$'
        },
        {
          fr: '$T_d=\\omega_d/2\\pi$',
          ar: '$T_d=\\omega_d/2\\pi$',
          en: '$T_d=\\omega_d/2\\pi$'
        },
        {
          fr: '$T_d=2\\pi\\delta$',
          ar: '$T_d=2\\pi\\delta$',
          en: '$T_d=2\\pi\\delta$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$T_d=2\\pi/\\omega_d$.',
        ar: '$T_d=2\\pi/\\omega_d$.',
        en: '$T_d=2\\pi/\\omega_d$.'
      }
    },
{
      id: 'q-ch2-12',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Quand $\\delta$ augmente (sous-critique), $\\omega_d$ :',
        ar: 'عندما تزداد $\\delta$ (تحت الحرج)، $\\omega_d$:',
        en: 'When $\\delta$ increases (underdamped), $\\omega_d$:'
      },
      choices: [
        {
          fr: 'Diminue',
          ar: 'تنقص',
          en: 'Decreases'
        },
        {
          fr: 'Augmente',
          ar: 'تزداد',
          en: 'Increases'
        },
        {
          fr: 'Reste constante',
          ar: 'تبقى ثابتة',
          en: 'Stays constant'
        },
        {
          fr: 'Devient nulle immédiatement',
          ar: 'تنعدم فوراً',
          en: 'Becomes zero immediately'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$ diminue.',
        ar: '$\\omega_d$ تنقص.',
        en: '$\\omega_d$ decreases.'
      }
    },
{
      id: 'q-ch2-13',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Au régime critique, la solution contient un terme en :',
        ar: 'في النظام الحرج، الحل يحتوي حداً بـ:',
        en: 'At critical damping, the solution contains a term in:'
      },
      choices: [
        {
          fr: '$(A+Bt)e^{-\\delta t}$',
          ar: '$(A+Bt)e^{-\\delta t}$',
          en: '$(A+Bt)e^{-\\delta t}$'
        },
        {
          fr: '$A\\cos(\\omega_d t)$',
          ar: '$A\\cos(\\omega_d t)$',
          en: '$A\\cos(\\omega_d t)$'
        },
        {
          fr: '$A e^{+\\delta t}$',
          ar: '$A e^{+\\delta t}$',
          en: '$A e^{+\\delta t}$'
        },
        {
          fr: 'Constante uniquement',
          ar: 'ثابت فقط',
          en: 'Constant only'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Racine double: $(A+Bt)e^{-\\omega_0 t}$.',
        ar: 'جذر مزدوج: $(A+Bt)e^{-\\omega_0 t}$.',
        en: 'Double root: $(A+Bt)e^{-\\omega_0 t}$.'
      }
    },
{
      id: 'q-ch2-14',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Un amortissement plus fort (mais sous-critique) rend le retour à l\'équilibre :',
        ar: 'تخميد أقوى (لكن تحت الحرج) يجعل العودة إلى التوازن:',
        en: 'Stronger (but underdamped) damping makes return to equilibrium:'
      },
      choices: [
        {
          fr: 'Plus rapide en amplitude',
          ar: 'أسرع من حيث السعة',
          en: 'Faster in amplitude'
        },
        {
          fr: 'Plus lent toujours',
          ar: 'أبطأ دائماً',
          en: 'Always slower'
        },
        {
          fr: 'Impossible',
          ar: 'مستحيلاً',
          en: 'Impossible'
        },
        {
          fr: 'Sans effet',
          ar: 'بلا تأثير',
          en: 'No effect'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Plus $\\delta$ est grand, plus l\'enveloppe décroît vite.',
        ar: 'كلما زاد $\\delta$ تناقص الغلاف أسرع.',
        en: 'Larger $\\delta$ means faster envelope decay.'
      }
    },
{
      id: 'q-ch2-15',
      chapterId: 'ch2',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'En régime apériodique, le système :',
        ar: 'في النظام اللا دوري، النظام:',
        en: 'In overdamped regime, the system:'
      },
      choices: [
        {
          fr: 'Revient à l\'équilibre sans osciller',
          ar: 'يعود إلى التوازن بدون تذبذب',
          en: 'Returns to equilibrium without oscillating'
        },
        {
          fr: 'Oscille indéfiniment',
          ar: 'يتذبذب بلا نهاية',
          en: 'Oscillates forever'
        },
        {
          fr: 'Diverge',
          ar: 'يتباعد',
          en: 'Diverges'
        },
        {
          fr: 'Oscille à $\\omega_0$',
          ar: 'يتذبذب عند $\\omega_0$',
          en: 'Oscillates at $\\omega_0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Pas d\'oscillation en régime apériodique.',
        ar: 'لا تذبذب في النظام اللا دوري.',
        en: 'No oscillation in overdamped regime.'
      }
    },
{
      id: 'q-ch3-2',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'équation d\'un oscillateur forcé amorti s\'écrit :',
        ar: 'معادلة مهتز قسري مخمد تكتب:',
        en: 'The equation of a forced damped oscillator is:'
      },
      choices: [
        {
          fr: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q = F(t)/m$',
          ar: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q = F(t)/m$',
          en: '$\\ddot q+2\\delta\\dot q+\\omega_0^2 q = F(t)/m$'
        },
        {
          fr: '$\\ddot q+\\omega_0^2 q=0$',
          ar: '$\\ddot q+\\omega_0^2 q=0$',
          en: '$\\ddot q+\\omega_0^2 q=0$'
        },
        {
          fr: '$\\ddot q+2\\delta q=F$',
          ar: '$\\ddot q+2\\delta q=F$',
          en: '$\\ddot q+2\\delta q=F$'
        },
        {
          fr: '$\\dot q+\\omega_0^2 q=F$',
          ar: '$\\dot q+\\omega_0^2 q=F$',
          en: '$\\dot q+\\omega_0^2 q=F$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'On ajoute le second membre d\'excitation.',
        ar: 'نضيف طرف الإثارة.',
        en: 'Add the forcing term.'
      }
    },
{
      id: 'q-ch3-3',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'En régime permanent, la réponse oscille à :',
        ar: 'في النظام الدائم، الاستجابة تتذبذب عند:',
        en: 'In steady state, the response oscillates at:'
      },
      choices: [
        {
          fr: 'La pulsation d\'excitation $\\Omega$',
          ar: 'نبض الإثارة $\\Omega$',
          en: 'The excitation frequency $\\Omega$'
        },
        {
          fr: 'La pulsation propre $\\omega_0$',
          ar: 'النبض الذاتي $\\omega_0$',
          en: 'The natural frequency $\\omega_0$'
        },
        {
          fr: '$\\omega_d$',
          ar: '$\\omega_d$',
          en: '$\\omega_d$'
        },
        {
          fr: 'Zéro',
          ar: 'صفر',
          en: 'Zero'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le régime permanent suit l\'excitation.',
        ar: 'النظام الدائم يتبع الإثارة.',
        en: 'Steady state follows the excitation.'
      }
    },
{
      id: 'q-ch3-4',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La résonance d\'amplitude (amortissement faible) se produit près de :',
        ar: 'رنين السعة (تخميد ضعيف) يحدث قرب:',
        en: 'Amplitude resonance (light damping) occurs near:'
      },
      choices: [
        {
          fr: '$\\Omega \\approx \\omega_0$',
          ar: '$\\Omega \\approx \\omega_0$',
          en: '$\\Omega \\approx \\omega_0$'
        },
        {
          fr: '$\\Omega = 0$',
          ar: '$\\Omega = 0$',
          en: '$\\Omega = 0$'
        },
        {
          fr: '$\\Omega = 2\\omega_0$',
          ar: '$\\Omega = 2\\omega_0$',
          en: '$\\Omega = 2\\omega_0$'
        },
        {
          fr: '$\\Omega \\gg \\omega_0$',
          ar: '$\\Omega \\gg \\omega_0$',
          en: '$\\Omega \\gg \\omega_0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Près de $\\omega_0$ l\'amplitude est maximale.',
        ar: 'قرب $\\omega_0$ السعة أعظمية.',
        en: 'Near $\\omega_0$ amplitude is maximal.'
      }
    },
{
      id: 'q-ch3-5',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le facteur de qualité $Q$ est lié à la largeur de résonance par :',
        ar: 'عامل الجودة $Q$ مرتبط بعرض الرنين بـ:',
        en: 'Quality factor $Q$ relates to resonance width by:'
      },
      choices: [
        {
          fr: '$Q=\\omega_0/\\Delta\\omega$',
          ar: '$Q=\\omega_0/\\Delta\\omega$',
          en: '$Q=\\omega_0/\\Delta\\omega$'
        },
        {
          fr: '$Q=\\Delta\\omega/\\omega_0$',
          ar: '$Q=\\Delta\\omega/\\omega_0$',
          en: '$Q=\\Delta\\omega/\\omega_0$'
        },
        {
          fr: '$Q=\\Delta\\omega\\cdot\\omega_0$',
          ar: '$Q=\\Delta\\omega\\cdot\\omega_0$',
          en: '$Q=\\Delta\\omega\\cdot\\omega_0$'
        },
        {
          fr: '$Q=\\omega_0+\\Delta\\omega$',
          ar: '$Q=\\omega_0+\\Delta\\omega$',
          en: '$Q=\\omega_0+\\Delta\\omega$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Q=\\omega_0/\\Delta\\omega$.',
        ar: '$Q=\\omega_0/\\Delta\\omega$.',
        en: '$Q=\\omega_0/\\Delta\\omega$.'
      }
    },
{
      id: 'q-ch3-6',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'À très basse fréquence ($\\Omega \\ll \\omega_0$), l\'amplitude tend vers :',
        ar: 'عند تردد منخفض جداً ($\\Omega \\ll \\omega_0$) السعة تؤول إلى:',
        en: 'At very low frequency ($\\Omega \\ll \\omega_0$), amplitude tends to:'
      },
      choices: [
        {
          fr: '$F_0/k$',
          ar: '$F_0/k$',
          en: '$F_0/k$'
        },
        {
          fr: '0',
          ar: '0',
          en: '0'
        },
        {
          fr: '$F_0/m$',
          ar: '$F_0/m$',
          en: '$F_0/m$'
        },
        {
          fr: 'Infini',
          ar: 'ما لا نهاية',
          en: 'Infinity'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Réponse quasi-statique $F_0/k$.',
        ar: 'استجابة شبه ساكنة $F_0/k$.',
        en: 'Quasi-static response $F_0/k$.'
      }
    },
{
      id: 'q-ch3-7',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'À très haute fréquence ($\\Omega \\gg \\omega_0$), l\'amplitude tend vers :',
        ar: 'عند تردد عالي جداً ($\\Omega \\gg \\omega_0$) السعة تؤول إلى:',
        en: 'At very high frequency ($\\Omega \\gg \\omega_0$), amplitude tends to:'
      },
      choices: [
        {
          fr: '0',
          ar: '0',
          en: '0'
        },
        {
          fr: '$F_0/k$',
          ar: '$F_0/k$',
          en: '$F_0/k$'
        },
        {
          fr: 'Infini',
          ar: 'ما لا نهاية',
          en: 'Infinity'
        },
        {
          fr: '$F_0/c$',
          ar: '$F_0/c$',
          en: '$F_0/c$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'L\'inertie empêche de suivre l\'excitation rapide.',
        ar: 'القصور يمنع مواكبة الإثارة السريعة.',
        en: 'Inertia prevents following fast excitation.'
      }
    },
{
      id: 'q-ch3-8',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'impédance mécanique d\'une masse $m$ est :',
        ar: 'الممانعة الميكانيكية لكتلة $m$ هي:',
        en: 'Mechanical impedance of a mass $m$ is:'
      },
      choices: [
        {
          fr: '$Z_m = j\\Omega m$',
          ar: '$Z_m = j\\Omega m$',
          en: '$Z_m = j\\Omega m$'
        },
        {
          fr: '$Z_m = m/ j\\Omega$',
          ar: '$Z_m = m/ j\\Omega$',
          en: '$Z_m = m/ j\\Omega$'
        },
        {
          fr: '$Z_m = k$',
          ar: '$Z_m = k$',
          en: '$Z_m = k$'
        },
        {
          fr: '$Z_m = c$',
          ar: '$Z_m = c$',
          en: '$Z_m = c$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Z_m=j\\Omega m$.',
        ar: '$Z_m=j\\Omega m$.',
        en: '$Z_m=j\\Omega m$.'
      }
    },
{
      id: 'q-ch3-9',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'impédance d\'un ressort de raideur $k$ est :',
        ar: 'ممانعة نابض صلابته $k$ هي:',
        en: 'Impedance of a spring $k$ is:'
      },
      choices: [
        {
          fr: '$Z_k = k/(j\\Omega)$',
          ar: '$Z_k = k/(j\\Omega)$',
          en: '$Z_k = k/(j\\Omega)$'
        },
        {
          fr: '$Z_k = j\\Omega k$',
          ar: '$Z_k = j\\Omega k$',
          en: '$Z_k = j\\Omega k$'
        },
        {
          fr: '$Z_k = k\\Omega$',
          ar: '$Z_k = k\\Omega$',
          en: '$Z_k = k\\Omega$'
        },
        {
          fr: '$Z_k = m$',
          ar: '$Z_k = m$',
          en: '$Z_k = m$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Z_k=k/(j\\Omega)$.',
        ar: '$Z_k=k/(j\\Omega)$.',
        en: '$Z_k=k/(j\\Omega)$.'
      }
    },
{
      id: 'q-ch3-10',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'impédance d\'un amortisseur visqueux $c$ est :',
        ar: 'ممانعة مخمد لزج $c$ هي:',
        en: 'Impedance of a viscous damper $c$ is:'
      },
      choices: [
        {
          fr: '$Z_c = c$',
          ar: '$Z_c = c$',
          en: '$Z_c = c$'
        },
        {
          fr: '$Z_c = j\\Omega c$',
          ar: '$Z_c = j\\Omega c$',
          en: '$Z_c = j\\Omega c$'
        },
        {
          fr: '$Z_c = c/j\\Omega$',
          ar: '$Z_c = c/j\\Omega$',
          en: '$Z_c = c/j\\Omega$'
        },
        {
          fr: '$Z_c = c\\Omega$',
          ar: '$Z_c = c\\Omega$',
          en: '$Z_c = c\\Omega$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Amortisseur visqueux: impédance réelle $c$.',
        ar: 'المخمد اللزج: ممانعة حقيقية $c$.',
        en: 'Viscous damper: real impedance $c$.'
      }
    },
{
      id: 'q-ch3-11',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La puissance moyenne dissipée est maximale à :',
        ar: 'القدرة المتوسطة المبددة أعظمية عند:',
        en: 'Average dissipated power is maximal at:'
      },
      choices: [
        {
          fr: 'La résonance de vitesse',
          ar: 'رنين السرعة',
          en: 'Velocity resonance'
        },
        {
          fr: '$\\Omega=0$',
          ar: '$\\Omega=0$',
          en: '$\\Omega=0$'
        },
        {
          fr: '$\\Omega\\to\\infty$',
          ar: '$\\Omega\\to\\infty$',
          en: '$\\Omega\\to\\infty$'
        },
        {
          fr: 'Jamais',
          ar: 'أبداً',
          en: 'Never'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$P=c\\dot x^2$ max à la résonance de vitesse.',
        ar: '$P=c\\dot x^2$ أعظمية عند رنين السرعة.',
        en: '$P=c\\dot x^2$ max at velocity resonance.'
      }
    },
{
      id: 'q-ch3-12',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le déphasage à la résonance ($\\Omega=\\omega_0$) vaut :',
        ar: 'فرق الطور عند الرنين ($\\Omega=\\omega_0$) يساوي:',
        en: 'Phase lag at resonance ($\\Omega=\\omega_0$) is:'
      },
      choices: [
        {
          fr: '$-\\pi/2$',
          ar: '$-\\pi/2$',
          en: '$-\\pi/2$'
        },
        {
          fr: '0',
          ar: '0',
          en: '0'
        },
        {
          fr: '$-\\pi$',
          ar: '$-\\pi$',
          en: '$-\\pi$'
        },
        {
          fr: '$+\\pi/2$',
          ar: '$+\\pi/2$',
          en: '$+\\pi/2$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'À résonance le déphasage est $-90^\\circ$.',
        ar: 'عند الرنين فرق الطور $-90^\\circ$.',
        en: 'At resonance phase lag is $-90^\\circ$.'
      }
    },
{
      id: 'q-ch3-13',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'isolation vibratoire est efficace lorsque :',
        ar: 'العزل الاهتزازي يكون فعالاً عندما:',
        en: 'Vibration isolation is effective when:'
      },
      choices: [
        {
          fr: '$\\Omega > \\sqrt{2}\\,\\omega_0$',
          ar: '$\\Omega > \\sqrt{2}\\,\\omega_0$',
          en: '$\\Omega > \\sqrt{2}\\,\\omega_0$'
        },
        {
          fr: '$\\Omega < \\omega_0$',
          ar: '$\\Omega < \\omega_0$',
          en: '$\\Omega < \\omega_0$'
        },
        {
          fr: '$\\Omega=\\omega_0$',
          ar: '$\\Omega=\\omega_0$',
          en: '$\\Omega=\\omega_0$'
        },
        {
          fr: 'Toujours',
          ar: 'دائماً',
          en: 'Always'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Isolation efficace pour $\\Omega>\\sqrt{2}\\omega_0$.',
        ar: 'العزل فعال لـ $\\Omega>\\sqrt{2}\\omega_0$.',
        en: 'Isolation effective for $\\Omega>\\sqrt{2}\\omega_0$.'
      }
    },
{
      id: 'q-ch3-14',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'En augmentant l\'amortissement, le pic de résonance :',
        ar: 'بزيادة التخميد، ذروة الرنين:',
        en: 'Increasing damping makes the resonance peak:'
      },
      choices: [
        {
          fr: 'Diminue',
          ar: 'تنخفض',
          en: 'Decrease'
        },
        {
          fr: 'Augmente',
          ar: 'ترتفع',
          en: 'Increase'
        },
        {
          fr: 'Reste identique',
          ar: 'تبقى نفسها',
          en: 'Stay the same'
        },
        {
          fr: 'Se décale à 0',
          ar: 'تنتقل إلى 0',
          en: 'Shift to 0'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Plus d\'amortissement réduit le pic.',
        ar: 'زيادة التخميد تقلل الذروة.',
        en: 'More damping reduces the peak.'
      }
    },
{
      id: 'q-ch3-15',
      chapterId: 'ch3',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La pulsation de résonance d\'amplitude (faible amortissement) est :',
        ar: 'نبض رنين السعة (تخميد ضعيف) هو:',
        en: 'Amplitude resonance frequency (light damping) is:'
      },
      choices: [
        {
          fr: '$\\Omega_r=\\omega_0\\sqrt{1-2\\xi^2}$',
          ar: '$\\Omega_r=\\omega_0\\sqrt{1-2\\xi^2}$',
          en: '$\\Omega_r=\\omega_0\\sqrt{1-2\\xi^2}$'
        },
        {
          fr: '$\\Omega_r=2\\omega_0$',
          ar: '$\\Omega_r=2\\omega_0$',
          en: '$\\Omega_r=2\\omega_0$'
        },
        {
          fr: '$\\Omega_r=\\omega_0/2$',
          ar: '$\\Omega_r=\\omega_0/2$',
          en: '$\\Omega_r=\\omega_0/2$'
        },
        {
          fr: '$\\Omega_r=0$',
          ar: '$\\Omega_r=0$',
          en: '$\\Omega_r=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Pour amortissement faible $\\Omega_r$ est légèrement sous $\\omega_0$.',
        ar: 'لتخميد ضعيف $\\Omega_r$ أقل قليلاً من $\\omega_0$.',
        en: 'For light damping $\\Omega_r$ is slightly below $\\omega_0$.'
      }
    },
{
      id: 'q-ch4-2',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Un système à 2 degrés de liberté possède :',
        ar: 'نظام بدرجتي حرية يملك:',
        en: 'A 2-DOF system has:'
      },
      choices: [
        {
          fr: '2 pulsations propres et 2 modes propres',
          ar: 'نبضين ذاتيين ونمطين ذاتيين',
          en: '2 natural frequencies and 2 mode shapes'
        },
        {
          fr: '1 seule pulsation',
          ar: 'نبض واحد فقط',
          en: 'Only 1 frequency'
        },
        {
          fr: '3 pulsations propres',
          ar: '3 أنباض ذاتية',
          en: '3 natural frequencies'
        },
        {
          fr: 'Aucun mode propre',
          ar: 'لا نمط ذاتي',
          en: 'No mode shape'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$n$ DDL => $n$ modes propres.',
        ar: '$n$ درجات حرية => $n$ أنماط.',
        en: '$n$ DOF => $n$ modes.'
      }
    },
{
      id: 'q-ch4-3',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Les pulsations propres sont solutions de :',
        ar: 'الأنباض الذاتية هي حلول:',
        en: 'Natural frequencies are solutions of:'
      },
      choices: [
        {
          fr: '$\\det(K-\\omega^2 M)=0$',
          ar: '$\\det(K-\\omega^2 M)=0$',
          en: '$\\det(K-\\omega^2 M)=0$'
        },
        {
          fr: '$\\det(K+M)=0$',
          ar: '$\\det(K+M)=0$',
          en: '$\\det(K+M)=0$'
        },
        {
          fr: '$K=0$',
          ar: '$K=0$',
          en: '$K=0$'
        },
        {
          fr: '$M=0$',
          ar: '$M=0$',
          en: '$M=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Condition de solutions non triviales.',
        ar: 'شرط حلول غير تافهة.',
        en: 'Condition for non-trivial solutions.'
      }
    },
{
      id: 'q-ch4-4',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Un mode propre est :',
        ar: 'النمط الذاتي هو:',
        en: 'A mode shape is:'
      },
      choices: [
        {
          fr: 'Une forme de vibration associée à une pulsation propre',
          ar: 'شكل اهتزاز مرتبط بنبض ذاتي',
          en: 'A vibration pattern associated with a natural frequency'
        },
        {
          fr: 'Une force extérieure',
          ar: 'قوة خارجية',
          en: 'An external force'
        },
        {
          fr: 'Un amortissement',
          ar: 'تخميد',
          en: 'A damping'
        },
        {
          fr: 'Une masse ajoutée',
          ar: 'كتلة مضافة',
          en: 'An added mass'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Chaque pulsation propre a son mode.',
        ar: 'كل نبض ذاتي له نمطه.',
        en: 'Each natural frequency has its mode.'
      }
    },
{
      id: 'q-ch4-5',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le mode fondamental correspond à :',
        ar: 'النمط الأساسي يوافق:',
        en: 'The fundamental mode corresponds to:'
      },
      choices: [
        {
          fr: 'La plus petite pulsation propre',
          ar: 'أصغر نبض ذاتي',
          en: 'The smallest natural frequency'
        },
        {
          fr: 'La plus grande pulsation',
          ar: 'أكبر نبض',
          en: 'The largest frequency'
        },
        {
          fr: '$\\omega=0$ uniquement',
          ar: '$\\omega=0$ فقط',
          en: '$\\omega=0$ only'
        },
        {
          fr: 'La pulsation d\'excitation',
          ar: 'نبض الإثارة',
          en: 'The excitation frequency'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le 1er mode a la fréquence la plus basse.',
        ar: 'النمط الأول له أدنى تردد.',
        en: 'The 1st mode has the lowest frequency.'
      }
    },
{
      id: 'q-ch4-6',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Dans un mode en phase, les deux masses :',
        ar: 'في نمط على طور واحد، الكتلتان:',
        en: 'In an in-phase mode, the two masses:'
      },
      choices: [
        {
          fr: 'Se déplacent dans le même sens',
          ar: 'تتحركان في نفس الاتجاه',
          en: 'Move in the same direction'
        },
        {
          fr: 'En sens opposés',
          ar: 'في اتجاهين متعاكسين',
          en: 'In opposite directions'
        },
        {
          fr: 'Restent immobiles',
          ar: 'تبقيان ساكنتين',
          en: 'Stay still'
        },
        {
          fr: 'Tournent',
          ar: 'تدوران',
          en: 'Rotate'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'En phase = même sens.',
        ar: 'على طور واحد = نفس الاتجاه.',
        en: 'In-phase = same direction.'
      }
    },
{
      id: 'q-ch4-7',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Dans un mode en opposition de phase, les deux masses :',
        ar: 'في نمط متعاكس الطور، الكتلتان:',
        en: 'In an out-of-phase mode, the two masses:'
      },
      choices: [
        {
          fr: 'Se déplacent en sens opposés',
          ar: 'تتحركان في اتجاهين متعاكسين',
          en: 'Move in opposite directions'
        },
        {
          fr: 'Dans le même sens',
          ar: 'في نفس الاتجاه',
          en: 'In the same direction'
        },
        {
          fr: 'S\'arrêtent',
          ar: 'تتوقفان',
          en: 'Stop'
        },
        {
          fr: 'Amplitude nulle',
          ar: 'سعة معدومة',
          en: 'Zero amplitude'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Opposition de phase = sens opposés.',
        ar: 'تعاكس الطور = اتجاهان متعاكسان.',
        en: 'Out-of-phase = opposite directions.'
      }
    },
{
      id: 'q-ch4-8',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le couplage entre deux oscillateurs permet :',
        ar: 'الاقتران بين مهتزين يسمح بـ:',
        en: 'Coupling between two oscillators allows:'
      },
      choices: [
        {
          fr: 'Un échange d\'énergie entre eux',
          ar: 'تبادل الطاقة بينهما',
          en: 'Energy exchange between them'
        },
        {
          fr: 'D\'annuler la masse',
          ar: 'إلغاء الكتلة',
          en: 'Canceling mass'
        },
        {
          fr: 'De supprimer les ressorts',
          ar: 'حذف النوابض',
          en: 'Removing springs'
        },
        {
          fr: 'Aucune interaction',
          ar: 'لا تفاعل',
          en: 'No interaction'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le couplage transmet l\'énergie.',
        ar: 'الاقتران ينقل الطاقة.',
        en: 'Coupling transfers energy.'
      }
    },
{
      id: 'q-ch4-9',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Les battements apparaissent lorsque :',
        ar: 'تظهر الضربات عندما:',
        en: 'Beats appear when:'
      },
      choices: [
        {
          fr: 'Deux fréquences propres sont proches',
          ar: 'ترددان ذاتيان متقاربان',
          en: 'Two natural frequencies are close'
        },
        {
          fr: 'Les fréquences sont très éloignées',
          ar: 'الترددات متباعدة جداً',
          en: 'Frequencies are very far apart'
        },
        {
          fr: 'Il n\'y a pas de couplage',
          ar: 'لا يوجد اقتران',
          en: 'There is no coupling'
        },
        {
          fr: 'Le système est à 1 DDL',
          ar: 'النظام بدرجة حرية واحدة',
          en: 'The system is 1-DOF'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Fréquences voisines => battements.',
        ar: 'ترددات متقاربة => ضربات.',
        en: 'Nearby frequencies => beats.'
      }
    },
{
      id: 'q-ch4-10',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La matrice de masse $M$ d\'un système à 2 DDL est de taille :',
        ar: 'مصفوفة الكتلة $M$ لنظام بدرجتي حرية أبعادها:',
        en: 'The mass matrix $M$ of a 2-DOF system has size:'
      },
      choices: [
        {
          fr: '$2\\times 2$',
          ar: '$2\\times 2$',
          en: '$2\\times 2$'
        },
        {
          fr: '$1\\times 1$',
          ar: '$1\\times 1$',
          en: '$1\\times 1$'
        },
        {
          fr: '$3\\times 3$',
          ar: '$3\\times 3$',
          en: '$3\\times 3$'
        },
        {
          fr: '$2\\times 1$',
          ar: '$2\\times 1$',
          en: '$2\\times 1$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '2 DDL => matrices 2x2.',
        ar: 'درجتا حرية => مصفوفات 2x2.',
        en: '2 DOF => 2x2 matrices.'
      }
    },
{
      id: 'q-ch4-11',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La matrice de raideur $K$ contient :',
        ar: 'مصفوفة الصلابة $K$ تحتوي:',
        en: 'The stiffness matrix $K$ contains:'
      },
      choices: [
        {
          fr: 'Les coefficients de raideur (et couplage)',
          ar: 'معاملات الصلابة والاقتران',
          en: 'Stiffness (and coupling) coefficients'
        },
        {
          fr: 'Les masses',
          ar: 'الكتل',
          en: 'Masses'
        },
        {
          fr: 'Les vitesses',
          ar: 'السرعات',
          en: 'Velocities'
        },
        {
          fr: 'Les fréquences',
          ar: 'الترددات',
          en: 'Frequencies'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$K$ regroupe les termes de raideur.',
        ar: '$K$ تجمع حدود الصلابة.',
        en: '$K$ collects stiffness terms.'
      }
    },
{
      id: 'q-ch4-12',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour deux masses identiques couplées, le 1er mode a généralement :',
        ar: 'لكتلتين متماثلتين مقترنتين، النمط الأول عادة:',
        en: 'For two identical coupled masses, the 1st mode generally has:'
      },
      choices: [
        {
          fr: 'Les masses en phase',
          ar: 'الكتلتان على نفس الطور',
          en: 'Masses in phase'
        },
        {
          fr: 'Les masses en opposition',
          ar: 'الكتلتان متعاكستا الطور',
          en: 'Masses out of phase'
        },
        {
          fr: 'Une seule masse qui bouge',
          ar: 'كتلة واحدة تتحرك',
          en: 'Only one mass moving'
        },
        {
          fr: 'Amplitude nulle',
          ar: 'سعة معدومة',
          en: 'Zero amplitude'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Le mode fondamental est en phase.',
        ar: 'النمط الأساسي على نفس الطور.',
        en: 'Fundamental mode is in-phase.'
      }
    },
{
      id: 'q-ch4-13',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'équation matricielle du mouvement libre non amorti est :',
        ar: 'المعادلة المصفوفية للحركة الحرة غير المخمدة هي:',
        en: 'The matrix equation of free undamped motion is:'
      },
      choices: [
        {
          fr: '$M\\ddot X + KX = 0$',
          ar: '$M\\ddot X + KX = 0$',
          en: '$M\\ddot X + KX = 0$'
        },
        {
          fr: '$M X = K$',
          ar: '$M X = K$',
          en: '$M X = K$'
        },
        {
          fr: '$\\dot X + KX=0$',
          ar: '$\\dot X + KX=0$',
          en: '$\\dot X + KX=0$'
        },
        {
          fr: '$K\\ddot X + MX=0$',
          ar: '$K\\ddot X + MX=0$',
          en: '$K\\ddot X + MX=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$M\\ddot X+KX=0$.',
        ar: '$M\\ddot X+KX=0$.',
        en: '$M\\ddot X+KX=0$.'
      }
    },
{
      id: 'q-ch4-14',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'anti-résonance d\'un sous-système forcé correspond à :',
        ar: 'مضاد الرنين لنظام فرعي قسري يوافق:',
        en: 'Anti-resonance of a forced subsystem corresponds to:'
      },
      choices: [
        {
          fr: 'Un minimum d\'amplitude sur une masse',
          ar: 'حد أدنى للسعة على كتلة',
          en: 'A minimum amplitude on a mass'
        },
        {
          fr: 'Un maximum toujours',
          ar: 'حد أعظم دائماً',
          en: 'Always a maximum'
        },
        {
          fr: 'La destruction du système',
          ar: 'تدمير النظام',
          en: 'System destruction'
        },
        {
          fr: '$\\Omega=0$',
          ar: '$\\Omega=0$',
          en: '$\\Omega=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Anti-résonance = minimum d\'amplitude.',
        ar: 'مضاد الرنين = حد أدنى للسعة.',
        en: 'Anti-resonance = amplitude minimum.'
      }
    },
{
      id: 'q-ch4-15',
      chapterId: 'ch4',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour un système à 2 DDL, on obtient combien de fréquences propres ?',
        ar: 'لنظام بدرجتي حرية، كم نحصل من تردد ذاتي؟',
        en: 'For a 2-DOF system, how many natural frequencies are obtained?'
      },
      choices: [
        {
          fr: '2',
          ar: '2',
          en: '2'
        },
        {
          fr: '1',
          ar: '1',
          en: '1'
        },
        {
          fr: '4',
          ar: '4',
          en: '4'
        },
        {
          fr: '0',
          ar: '0',
          en: '0'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Deux degrés de liberté => deux fréquences propres.',
        ar: 'درجتا حرية => ترددان ذاتيان.',
        en: 'Two DOF => two natural frequencies.'
      }
    },
{
      id: 'q-ch5-4',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'équation de propagation sur une corde est :',
        ar: 'معادلة الانتشار على وتر هي:',
        en: 'The wave propagation equation on a string is:'
      },
      choices: [
        {
          fr: '$\\frac{\\partial^2 y}{\\partial x^2}=\\frac{1}{V^2}\\frac{\\partial^2 y}{\\partial t^2}$',
          ar: '$\\frac{\\partial^2 y}{\\partial x^2}=\\frac{1}{V^2}\\frac{\\partial^2 y}{\\partial t^2}$',
          en: '$\\frac{\\partial^2 y}{\\partial x^2}=\\frac{1}{V^2}\\frac{\\partial^2 y}{\\partial t^2}$'
        },
        {
          fr: '$\\frac{\\partial y}{\\partial t}=V y$',
          ar: '$\\frac{\\partial y}{\\partial t}=V y$',
          en: '$\\frac{\\partial y}{\\partial t}=V y$'
        },
        {
          fr: '$\\ddot y+\\omega_0^2 y=0$',
          ar: '$\\ddot y+\\omega_0^2 y=0$',
          en: '$\\ddot y+\\omega_0^2 y=0$'
        },
        {
          fr: '$\\nabla^2 y=0$',
          ar: '$\\nabla^2 y=0$',
          en: '$\\nabla^2 y=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Équation de d\'Alembert 1D.',
        ar: 'معادلة دالمبير أحادية البعد.',
        en: '1D d\'Alembert equation.'
      }
    },
{
      id: 'q-ch5-5',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La célérité $V$ sur une corde de tension $T$ et masse linéique $\\mu$ vaut :',
        ar: 'سرعة الانتشار $V$ على وتر توتره $T$ وكتلته الخطية $\\mu$ تساوي:',
        en: 'Wave speed $V$ on a string with tension $T$ and linear mass $\\mu$ is:'
      },
      choices: [
        {
          fr: '$V=\\sqrt{T/\\mu}$',
          ar: '$V=\\sqrt{T/\\mu}$',
          en: '$V=\\sqrt{T/\\mu}$'
        },
        {
          fr: '$V=T/\\mu$',
          ar: '$V=T/\\mu$',
          en: '$V=T/\\mu$'
        },
        {
          fr: '$V=\\sqrt{\\mu/T}$',
          ar: '$V=\\sqrt{\\mu/T}$',
          en: '$V=\\sqrt{\\mu/T}$'
        },
        {
          fr: '$V=T\\mu$',
          ar: '$V=T\\mu$',
          en: '$V=T\\mu$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$V=\\sqrt{T/\\mu}$.',
        ar: '$V=\\sqrt{T/\\mu}$.',
        en: '$V=\\sqrt{T/\\mu}$.'
      }
    },
{
      id: 'q-ch5-6',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La relation entre $\\omega$, $k$ et $V$ est :',
        ar: 'العلاقة بين $\\omega$ و $k$ و $V$ هي:',
        en: 'The relation between $\\omega$, $k$ and $V$ is:'
      },
      choices: [
        {
          fr: '$V=\\omega/k$',
          ar: '$V=\\omega/k$',
          en: '$V=\\omega/k$'
        },
        {
          fr: '$V=\\omega k$',
          ar: '$V=\\omega k$',
          en: '$V=\\omega k$'
        },
        {
          fr: '$V=k/\\omega$',
          ar: '$V=k/\\omega$',
          en: '$V=k/\\omega$'
        },
        {
          fr: '$V=\\omega+k$',
          ar: '$V=\\omega+k$',
          en: '$V=\\omega+k$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$\\omega=kV$.',
        ar: '$\\omega=kV$.',
        en: '$\\omega=kV$.'
      }
    },
{
      id: 'q-ch5-7',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Une onde progressive vers les $x$ croissants s\'écrit :',
        ar: 'موجة متقدمة نحو $x$ المتزايدة تكتب:',
        en: 'A progressive wave toward increasing $x$ is written as:'
      },
      choices: [
        {
          fr: '$y=A e^{j(\\omega t-kx)}$',
          ar: '$y=A e^{j(\\omega t-kx)}$',
          en: '$y=A e^{j(\\omega t-kx)}$'
        },
        {
          fr: '$y=A e^{j(\\omega t+kx)}$',
          ar: '$y=A e^{j(\\omega t+kx)}$',
          en: '$y=A e^{j(\\omega t+kx)}$'
        },
        {
          fr: '$y=A e^{-kx}$',
          ar: '$y=A e^{-kx}$',
          en: '$y=A e^{-kx}$'
        },
        {
          fr: '$y=A\\cos(kx)$',
          ar: '$y=A\\cos(kx)$',
          en: '$y=A\\cos(kx)$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Signe $-kx$ vers les $x$ croissants.',
        ar: 'الإشارة $-kx$ نحو $x$ المتزايدة.',
        en: 'Sign $-kx$ toward increasing $x$.'
      }
    },
{
      id: 'q-ch5-8',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Une onde réfléchie vers les $x$ décroissants s\'écrit :',
        ar: 'موجة منعكسة نحو $x$ المتناقصة تكتب:',
        en: 'A reflected wave toward decreasing $x$ is written as:'
      },
      choices: [
        {
          fr: '$y=B e^{j(\\omega t+kx)}$',
          ar: '$y=B e^{j(\\omega t+kx)}$',
          en: '$y=B e^{j(\\omega t+kx)}$'
        },
        {
          fr: '$y=B e^{j(\\omega t-kx)}$',
          ar: '$y=B e^{j(\\omega t-kx)}$',
          en: '$y=B e^{j(\\omega t-kx)}$'
        },
        {
          fr: '$y=B e^{-kx}$',
          ar: '$y=B e^{-kx}$',
          en: '$y=B e^{-kx}$'
        },
        {
          fr: '$y=B k x$',
          ar: '$y=B k x$',
          en: '$y=B k x$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Signe $+kx$ vers les $x$ décroissants.',
        ar: 'الإشارة $+kx$ نحو $x$ المتناقصة.',
        en: 'Sign $+kx$ toward decreasing $x$.'
      }
    },
{
      id: 'q-ch5-9',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'L\'impédance caractéristique d\'une corde vaut :',
        ar: 'الممانعة المميزة لوتر تساوي:',
        en: 'The characteristic impedance of a string is:'
      },
      choices: [
        {
          fr: '$Z_c=\\mu V=\\sqrt{T\\mu}$',
          ar: '$Z_c=\\mu V=\\sqrt{T\\mu}$',
          en: '$Z_c=\\mu V=\\sqrt{T\\mu}$'
        },
        {
          fr: '$Z_c=T/\\mu$',
          ar: '$Z_c=T/\\mu$',
          en: '$Z_c=T/\\mu$'
        },
        {
          fr: '$Z_c=V/\\mu$',
          ar: '$Z_c=V/\\mu$',
          en: '$Z_c=V/\\mu$'
        },
        {
          fr: '$Z_c=1$',
          ar: '$Z_c=1$',
          en: '$Z_c=1$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Z_c=\\mu V=\\sqrt{T\\mu}$.',
        ar: '$Z_c=\\mu V=\\sqrt{T\\mu}$.',
        en: '$Z_c=\\mu V=\\sqrt{T\\mu}$.'
      }
    },
{
      id: 'q-ch5-10',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Le coefficient de réflexion en amplitude $R$ vaut :',
        ar: 'معامل الانعكاس في السعة $R$ يساوي:',
        en: 'The amplitude reflection coefficient $R$ is:'
      },
      choices: [
        {
          fr: '$R=(Z_c-Z_T)/(Z_c+Z_T)$',
          ar: '$R=(Z_c-Z_T)/(Z_c+Z_T)$',
          en: '$R=(Z_c-Z_T)/(Z_c+Z_T)$'
        },
        {
          fr: '$R=Z_T/Z_c$',
          ar: '$R=Z_T/Z_c$',
          en: '$R=Z_T/Z_c$'
        },
        {
          fr: '$R=Z_c Z_T$',
          ar: '$R=Z_c Z_T$',
          en: '$R=Z_c Z_T$'
        },
        {
          fr: '$R=Z_c-Z_T$',
          ar: '$R=Z_c-Z_T$',
          en: '$R=Z_c-Z_T$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$R=(Z_c-Z_T)/(Z_c+Z_T)$.',
        ar: '$R=(Z_c-Z_T)/(Z_c+Z_T)$.',
        en: '$R=(Z_c-Z_T)/(Z_c+Z_T)$.'
      }
    },
{
      id: 'q-ch5-11',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Adaptation d\'impédance ($Z_T=Z_c$) implique :',
        ar: 'تكييف الممانعة ($Z_T=Z_c$) يعني:',
        en: 'Impedance matching ($Z_T=Z_c$) implies:'
      },
      choices: [
        {
          fr: 'Aucune onde réfléchie ($R=0$)',
          ar: 'لا موجة منعكسة ($R=0$)',
          en: 'No reflected wave ($R=0$)'
        },
        {
          fr: 'Réflexion totale',
          ar: 'انعكاس تام',
          en: 'Total reflection'
        },
        {
          fr: 'Onde stationnaire',
          ar: 'موجة مستقرة',
          en: 'Standing wave'
        },
        {
          fr: 'Amplitude infinie',
          ar: 'سعة لا نهائية',
          en: 'Infinite amplitude'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$Z_T=Z_c => R=0$.',
        ar: '$Z_T=Z_c => R=0$.',
        en: '$Z_T=Z_c => R=0$.'
      }
    },
{
      id: 'q-ch5-12',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Une extrémité fixe impose :',
        ar: 'طرف ثابت يفرض:',
        en: 'A fixed end imposes:'
      },
      choices: [
        {
          fr: '$y=0$ au bord',
          ar: '$y=0$ عند الطرف',
          en: '$y=0$ at the boundary'
        },
        {
          fr: '$\\partial y/\\partial x=0$',
          ar: '$\\partial y/\\partial x=0$',
          en: '$\\partial y/\\partial x=0$'
        },
        {
          fr: '$y$ maximal',
          ar: '$y$ أعظمي',
          en: '$y$ maximal'
        },
        {
          fr: '$V=0$ partout',
          ar: '$V=0$ في كل مكان',
          en: '$V=0$ everywhere'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Extrémité fixe : déplacement nul.',
        ar: 'طرف ثابت: إزاحة منعدمة.',
        en: 'Fixed end: zero displacement.'
      }
    },
{
      id: 'q-ch5-13',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Une extrémité libre impose :',
        ar: 'طرف حر يفرض:',
        en: 'A free end imposes:'
      },
      choices: [
        {
          fr: '$\\partial y/\\partial x=0$',
          ar: '$\\partial y/\\partial x=0$',
          en: '$\\partial y/\\partial x=0$'
        },
        {
          fr: '$y=0$',
          ar: '$y=0$',
          en: '$y=0$'
        },
        {
          fr: '$Z_T=Z_c$',
          ar: '$Z_T=Z_c$',
          en: '$Z_T=Z_c$'
        },
        {
          fr: '$R=0$',
          ar: '$R=0$',
          en: '$R=0$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Extrémité libre: pente nulle.',
        ar: 'طرف حر: ميل منعدم.',
        en: 'Free end: zero slope.'
      }
    },
{
      id: 'q-ch5-14',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La longueur d\'onde $\\lambda$ est liée à $k$ par :',
        ar: 'طول الموجة $\\lambda$ مرتبط بـ $k$ بـ:',
        en: 'Wavelength $\\lambda$ is related to $k$ by:'
      },
      choices: [
        {
          fr: '$\\lambda=2\\pi/k$',
          ar: '$\\lambda=2\\pi/k$',
          en: '$\\lambda=2\\pi/k$'
        },
        {
          fr: '$\\lambda=k/2\\pi$',
          ar: '$\\lambda=k/2\\pi$',
          en: '$\\lambda=k/2\\pi$'
        },
        {
          fr: '$\\lambda=2\\pi k$',
          ar: '$\\lambda=2\\pi k$',
          en: '$\\lambda=2\\pi k$'
        },
        {
          fr: '$\\lambda=k$',
          ar: '$\\lambda=k$',
          en: '$\\lambda=k$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$k=2\\pi/\\lambda$.',
        ar: '$k=2\\pi/\\lambda$.',
        en: '$k=2\\pi/\\lambda$.'
      }
    },
{
      id: 'q-ch5-15',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Une onde stationnaire résulte de :',
        ar: 'الموجة المستقرة تنتج عن:',
        en: 'A standing wave results from:'
      },
      choices: [
        {
          fr: 'La superposition de deux ondes de sens opposés',
          ar: 'تراكب موجتين في اتجاهين متعاكسين',
          en: 'Superposition of two opposite-traveling waves'
        },
        {
          fr: 'Une seule onde',
          ar: 'موجة واحدة',
          en: 'A single wave'
        },
        {
          fr: 'L\'absence d\'onde',
          ar: 'غياب موجة',
          en: 'No wave'
        },
        {
          fr: 'Une onde à fréquence nulle',
          ar: 'موجة بتردد معدوم',
          en: 'A zero-frequency wave'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Incident + réfléchi => onde stationnaire.',
        ar: 'الواردة + المنعكسة => موجة مستقرة.',
        en: 'Incident + reflected => standing wave.'
      }
    },
{
      id: 'q-ch5-16',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'Pour une corde fixée aux deux bouts de longueur $L$, les modes propres vérifient :',
        ar: 'لوتر مثبت الطرفين طوله $L$ الأنماط الذاتية تحقق:',
        en: 'For a string fixed at both ends of length $L$, normal modes satisfy:'
      },
      choices: [
        {
          fr: '$k_n=n\\pi/L$',
          ar: '$k_n=n\\pi/L$',
          en: '$k_n=n\\pi/L$'
        },
        {
          fr: '$k_n=n\\pi/(2L)$',
          ar: '$k_n=n\\pi/(2L)$',
          en: '$k_n=n\\pi/(2L)$'
        },
        {
          fr: '$k_n=2n\\pi L$',
          ar: '$k_n=2n\\pi L$',
          en: '$k_n=2n\\pi L$'
        },
        {
          fr: '$k_n=L/n$',
          ar: '$k_n=L/n$',
          en: '$k_n=L/n$'
        }
      ],
      answer: 0,
      explanation: {
        fr: '$y(0)=y(L)=0 => k_n=n\\pi/L$.',
        ar: '$y(0)=y(L)=0 => k_n=n\\pi/L$.',
        en: '$y(0)=y(L)=0 => k_n=n\\pi/L$.'
      }
    },
{
      id: 'q-ch5-17',
      chapterId: 'ch5',
      moduleId: 'physique_03',
      type: 'choice',
      needsReview: false,
      prompt: {
        fr: 'La fréquence fondamentale d\'une corde de longueur $L$ fixée aux deux bouts est :',
        ar: 'التردد الأساسي لوتر طوله $L$ مثبت الطرفين هو:',
        en: 'The fundamental frequency of a string of length $L$ fixed at both ends is:'
      },
      choices: [
        {
          fr: '$f_1=V/(2L)$',
          ar: '$f_1=V/(2L)$',
          en: '$f_1=V/(2L)$'
        },
        {
          fr: '$f_1=V/L$',
          ar: '$f_1=V/L$',
          en: '$f_1=V/L$'
        },
        {
          fr: '$f_1=2V/L$',
          ar: '$f_1=2V/L$',
          en: '$f_1=2V/L$'
        },
        {
          fr: '$f_1=L/V$',
          ar: '$f_1=L/V$',
          en: '$f_1=L/V$'
        }
      ],
      answer: 0,
      explanation: {
        fr: 'Mode 1: $\\lambda_1=2L$ donc $f_1=V/2L$.',
        ar: 'النمط 1: $\\lambda_1=2L$ إذن $f_1=V/2L$.',
        en: 'Mode 1: $\\lambda_1=2L$ so $f_1=V/2L$.'
      }
    }
  ]
}

// The expanded bank supersedes older seed entries that reused question IDs.
const seenQuestionIds = new Set<string>()
seedData.questions = [...seedData.questions].reverse().filter((question) => {
  if (seenQuestionIds.has(question.id)) return false
  seenQuestionIds.add(question.id)
  return true
}).reverse()

const englishLessonSummaries: Record<string, string> = {
      lagrange: 'Write the Lagrangian as kinetic energy Ec minus potential energy Ep, then apply Lagrange’s equations.',
      harmonique: 'For a conservative one-degree-of-freedom oscillator, the natural angular frequency depends on the system’s stiffness and inertia.',
      'ressort-masse': 'For a mass m attached to a spring of stiffness k, the natural angular frequency sets the period of free oscillation.',
      'energie-conservation': 'Without damping or external excitation, kinetic and potential energy exchange while their sum remains constant.',
      'pendule-simple': 'At small amplitudes, sin θ ≈ θ, so a simple pendulum behaves like a harmonic oscillator.',
      'circuit-lc': 'In an ideal LC circuit, charge q oscillates freely between the capacitor and the inductor.',
      'ressorts-equivalents': 'Series and parallel spring arrangements change the system’s equivalent stiffness.',
      amorti: 'In the underdamped regime, motion combines exponential decay with a pseudo-periodic oscillation.',
      regimes: 'Comparing δ with ω₀ distinguishes the three damping regimes.',
      'amortissement-visqueux': 'Viscous friction acts opposite to velocity and is proportional to it.',
      'pulsation-amortie': 'In the underdamped regime, oscillation has a real angular frequency below the natural frequency.',
      'decrement-logarithmique': 'The logarithmic decrement compares successive same-sign amplitudes separated by one pseudo-period.',
      'facteur-qualite': 'With weak damping, the quality factor increases as energy dissipation decreases.',
      'fonction-dissipation': 'Rayleigh’s dissipation function represents half the instantaneous power dissipated by a viscous damper.',
      forcee: 'In steady sinusoidal operation, amplitude depends on excitation frequency, damping, and natural frequency.',
      impedance: 'The terminal impedance relates force to velocity at the excitation point.',
      'regime-permanent': 'Once the transient has decayed, the sinusoidal response has the excitation frequency and an amplitude set by impedance.',
      'phase-forcee': 'A forced response is generally out of phase with the applied force; the phase lag depends on frequency and damping.',
      'pulsation-resonance': 'For a viscously damped oscillator, the amplitude peaks below the natural frequency when damping permits a resonance peak.',
      'bande-passante': 'With weak damping, resonance bandwidth is related to damping and the quality factor.',
      'excitation-support': 'An imposed support displacement acts as a generalized force that depends on its displacement and velocity.',
      modes: 'Natural angular frequencies are found from the characteristic determinant for a two-degree-of-freedom system.',
      battement: 'Beats occur when two nearby angular frequencies are superposed.',
      'coordonnees-couplees': 'A two-degree-of-freedom system requires two independent coordinates and two coupled equations of motion.',
      'modes-propres': 'Natural frequencies are obtained by setting the dynamic determinant of the undamped system to zero.',
      'couplage-elastique': 'For two identical masses attached to identical springs and coupled by a central spring, the modes are in phase and out of phase.',
      'echange-energie': 'In two weakly coupled oscillators with nearby frequencies, energy periodically transfers between the oscillators.',
      corde: 'An incident sinusoidal wave differs from its reflected wave by its direction of propagation.',
      reflexion: 'The reflection coefficient compares incident and reflected amplitudes and depends on characteristic impedance and terminal loading.',
      'ondes-stationnaires': 'Total reflection can produce fixed nodes and antinodes on a string or inside a waveguide.',
      'corde-impedance': 'The wave speed and characteristic impedance of a stretched string depend on tension T and linear mass density μ.',
      'extrema-reflexion': 'The phase of the reflection coefficient determines the locations of maxima and minima in the resulting amplitude.',
      'ondes-acoustiques': 'In a tube, pressure and particle velocity each have incident and reflected components; their ratio characterizes acoustic impedance.'
    }

    const englishQuestionTranslations: Record<string, { prompt: string; explanation: string; choices?: string[] }> = {
      'q-ch1-1': {
        prompt: 'Which equation describes the motion of a conservative harmonic oscillator?',
        explanation: 'In the conservative case there is neither damping nor excitation: acceleration is proportional to the negative of displacement.'
      },
      'q-ch2-1': {
        prompt: 'For which regime should δ be compared with ω₀?',
        explanation: 'δ is the damping coefficient and ω₀ the natural angular frequency; comparing them determines the regime.',
        choices: ['Free damped oscillations', 'Electromagnetic waves', 'Static equilibrium', 'Forced resonance']
      },
      'q-ch3-1': {
        prompt: 'In the ENSH 2026 solution, when ω = √(K/m), what is the terminal impedance in the case shown?',
        explanation: 'At ω = √(K/m), the mass and stiffness terms in the impedance cancel, leaving ZT = α.'
      },
      'q-ch4-1': {
        prompt: 'How are the natural angular frequencies of a two-degree-of-freedom system obtained?',
        explanation: 'The eigenvalue problem uses the stiffness matrix K and inertia matrix M.',
        choices: ['From det(K − ω²M) = 0', 'From Ec = Ep', 'From R = 1', 'From v = λf']
      },
      'q-ch5-1': {
        prompt: 'For a string under tension T, how can an incident wave traveling toward decreasing x and a reflected wave be written?',
        explanation: 'The term eʲ(ωt−kx) represents a progressive incident wave; eʲ(ωt+kx) represents a reflected wave.'
      },
      'q-ch5-2': {
        prompt: 'When α = Zc, what is the displacement reflection coefficient according to the solution?',
        explanation: 'With α = Zc, the terminal impedance is matched and there is no reflected wave in this configuration.',
        choices: ['The coefficient is zero: r = 0', 'The coefficient is 1', 'The coefficient is −1', 'The coefficient is infinite']
      },
      'q-ch5-3': {
        prompt: 'Which relation gives the displacement reflection coefficient in terms of Zc and ZT?',
        explanation: 'This standard relation connects characteristic impedance Zc to terminal impedance ZT.'
      },
      'q-ch1-2': {
        prompt: 'For a mass m connected to a spring of stiffness k, what is the natural angular frequency?',
        explanation: 'Linearizing around equilibrium gives ω₀² = k/m, so ω₀ = √(k/m).'
      },
      'q-ch1-3': {
        prompt: 'What is the period of an ideal mass–spring oscillator?',
        explanation: 'Since T₀ = 2π/ω₀ and ω₀ = √(k/m), T₀ = 2π√(m/k).'
      },
      'q-ch1-4': {
        prompt: 'What is the natural angular frequency of a simple pendulum at small angles?',
        explanation: 'Using the small-angle approximation, the equation is θ̈ + (g/l)θ = 0.'
      },
      'q-ch1-5': {
        prompt: 'In an ideal LC circuit, which angular frequency characterizes the free oscillation of charge?',
        explanation: 'The equation q̈ + q/(LC) = 0 gives ω₀² = 1/(LC).'
      },
      'q-ch1-6': {
        prompt: 'Which quantity remains constant for an undamped free oscillator?',
        explanation: 'Kinetic and potential energy exchange; their sum remains constant when there is no dissipation.',
        choices: ['Total mechanical energy', 'Kinetic energy alone', 'Potential energy alone', 'Velocity at every instant']
      },
      'q-ch1-7': {
        prompt: 'Two springs with stiffnesses k₁ and k₂ are connected in series. What is their equivalent stiffness?',
        explanation: 'In series, extensions add under the same force, so 1/keq = 1/k₁ + 1/k₂.'
      },
      'q-ch2-2': {
        prompt: 'What is the force exerted by a viscous damper with coefficient α?',
        explanation: 'Viscous friction is proportional to velocity and acts opposite to the motion.'
      },
      'q-ch2-3': {
        prompt: 'In q̈ + 2δq̇ + ω₀²q = 0, how is δ related to viscous coefficient α for a mass m?',
        explanation: 'Dividing m q̈ + αq̇ + kq = 0 by m gives α/m = 2δ as the coefficient of q̇.'
      },
      'q-ch2-4': {
        prompt: 'Which condition corresponds to the underdamped (pseudo-periodic) regime?',
        explanation: 'When δ < ω₀, the roots are complex conjugates and the response oscillates with a decaying envelope.'
      },
      'q-ch2-5': {
        prompt: 'Which angular frequency describes oscillations in the underdamped regime?',
        explanation: 'The damped angular frequency is the imaginary part of the roots: ωd = √(ω₀² − δ²).'
      },
      'q-ch2-6': {
        prompt: 'How is logarithmic decrement defined from two successive maxima with the same sign?',
        explanation: 'The decrement is the logarithm of the ratio of successive amplitudes measured at the same phase.'
      },
      'q-ch2-7': {
        prompt: 'Which Rayleigh dissipation function corresponds to a viscous damper with coefficient α?',
        explanation: 'The dissipation function is half the viscous power αq̇².'
      },
      'q-ch3-2': {
        prompt: 'Which equation describes a mass–spring–damper driven by a harmonic force F₀ cos(Ωt)?',
        explanation: 'Newton’s law combines inertia, damping, elastic restoring force, and the applied force.'
      },
      'q-ch3-3': {
        prompt: 'Which expression gives the steady-state amplitude of a forced, damped harmonic oscillator?',
        explanation: 'The steady harmonic response is obtained by dividing F₀/m by the magnitude of the dynamic stiffness.'
      },
      'q-ch3-4': {
        prompt: 'With weak viscous damping, which angular frequency maximizes displacement amplitude?',
        explanation: 'Setting the derivative of amplitude with respect to Ω to zero gives ΩR² = ω₀² − 2δ²; the radicand must be non-negative.'
      },
      'q-ch3-5': {
        prompt: 'How is the quality factor Q approximated for weak damping?',
        explanation: 'When δ ≪ ω₀, the quality factor is inversely proportional to damping.'
      },
      'q-ch3-6': {
        prompt: 'Which terminal mechanical impedance corresponds to a mass m, damper α, and spring k?',
        explanation: 'For sinusoidal motion, inertia contributes jmΩ, the spring −jk/Ω, and the damper α.'
      },
      'q-ch3-7': {
        prompt: 'Which equation describes a mass whose support moves as y(t), with viscous damping?',
        explanation: 'The relative spring deformation is x−y and the relative damper velocity is ẋ−ẏ; moving these terms to the right gives this equation.'
      },
      'q-ch4-2': {
        prompt: 'How many independent generalized coordinates describe two coupled masses, each moving along one axis?',
        explanation: 'Each mass has an independent displacement here, so the system has two degrees of freedom.',
        choices: ['Two', 'One', 'Three', 'None']
      },
      'q-ch4-3': {
        prompt: 'Which characteristic condition determines the natural frequencies of an undamped linear system?',
        explanation: 'A nonzero modal solution exists when the dynamic matrix K − ω²M is singular.'
      },
      'q-ch4-4': {
        prompt: 'For two identical oscillators connected by a central spring kc, which angular frequency corresponds to the in-phase mode?',
        explanation: 'In phase, both ends of the coupling spring move together, so it adds no restoring force to this mode.'
      },
      'q-ch4-5': {
        prompt: 'In the same symmetric system, which angular frequency corresponds to the out-of-phase mode?',
        explanation: 'Out of phase, the central spring stretches by twice the modal displacement; modal stiffness becomes k + 2kc.'
      },
      'q-ch4-6': {
        prompt: 'Under which conditions does the beat phenomenon described in the course occur?',
        explanation: 'Superposing two nearby angular frequencies produces a slow modulation of amplitude.',
        choices: ['Two oscillations with nearby frequencies are superposed', 'Only one frequency is present', 'The frequencies are far apart', 'The system is static']
      },
      'q-ch4-7': {
        prompt: 'Which element creates elastic coupling between two mechanical oscillators?',
        explanation: 'The course distinguishes elastic (spring), inertial (mass), and viscous (damper) coupling.',
        choices: ['A spring connecting the subsystems', 'A damper attached only to the frame', 'An isolated stationary mass', 'A light source']
      },
      'q-ch5-4': {
        prompt: 'What is the speed of a transverse wave on a string with tension T and linear mass density μ?',
        explanation: 'For an ideal string, wave speed is the square root of tension divided by linear mass density.'
      },
      'q-ch5-5': {
        prompt: 'What is the characteristic impedance of this stretched string?',
        explanation: 'For a string, Zc = μV; substituting V = √(T/μ) gives √(μT).'
      },
      'q-ch5-6': {
        prompt: 'For a standing wave with |R| < 1, which expression gives the ratio of maximum to minimum amplitude?',
        explanation: 'The amplitude envelopes are Ymax = 1 + |R| and Ymin = 1 − |R|, which gives this ratio.'
      },
      'q-ch5-7': {
        prompt: 'In the ENSH acoustics solution, which pressure reflection coefficient is obtained at the damped end?',
        explanation: 'The dynamic boundary condition gives the reflected-to-incident pressure ratio in this form.'
      }
    }

    for (const chapter of seedData.chapters) {
      for (const lesson of chapter.lessons) {
        const summary = englishLessonSummaries[lesson.id]
        if (summary && !lesson.summary.en) lesson.summary.en = summary
      }
    }

    for (const question of seedData.questions) {
      const translation = englishQuestionTranslations[question.id]
      if (!translation) continue
      if (!question.prompt.en) question.prompt.en = translation.prompt
      if (!question.explanation.en) question.explanation.en = translation.explanation
      question.choices.forEach((choice, index) => {
        if (choice.en) return
        const french = choice.fr ?? ''
        choice.en = translation.choices?.[index] ?? (french.trim().startsWith('$') ? french : '')
      })
    }
