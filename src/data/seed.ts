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
    needsReview: true,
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
      id: 'ch1', icon: '◉', needsReview: true,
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
      id: 'ch2', icon: '↗', needsReview: true,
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
      id: 'ch3', icon: '⌁', needsReview: true,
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
      id: 'ch4', icon: '⛓', needsReview: true,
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
      id: 'ch5', icon: '〰', needsReview: true,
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
    { id: 'q-ch1-1', chapterId: 'ch1', needsReview: true, prompt: { fr: 'Pour un oscillateur harmonique conservatif, quelle équation décrit son mouvement ?', ar: 'بالنسبة لمذبذب توافقي محافظ، أي معادلة تصف حركته؟' }, choices: [{ fr: "$\\ddot{q}+\\omega_0^2 q=0$", ar: "$\\ddot{q}+\\omega_0^2 q=0$" }, { fr: "$\\ddot{q}+2\\delta\\dot{q}=F(t)$", ar: "$\\ddot{q}+2\\delta\\dot{q}=F(t)$" }, { fr: "$\\dot{q}=\\omega_0 q$", ar: "$\\dot{q}=\\omega_0 q$" }, { fr: "$\\ddot{q}-\\omega_0^2 q=0$", ar: "$\\ddot{q}-\\omega_0^2 q=0$" }], answer: 0, explanation: { fr: 'Dans le cas conservatif, il n’y a ni amortissement ni excitation : l’accélération est proportionnelle à l’opposée du déplacement.', ar: 'في الحالة المحافظة لا يوجد خمود ولا استثارة: التسارع يتناسب عكسياً مع الإزاحة.' } },
    { id: 'q-ch2-1', chapterId: 'ch2', needsReview: true, prompt: { fr: "Pour quel régime faut-il comparer $\\delta$ à $\\omega_0$ ?", ar: "لمعرفة أي نظام يجب مقارنة $\\delta$ بـ $\\omega_0$؟" }, choices: [{ fr: 'Oscillations libres amorties', ar: 'التذبذبات الحرة المخمدة' }, { fr: 'Ondes électromagnétiques', ar: 'الموجات الكهرومغناطيسية' }, { fr: 'Équilibre statique', ar: 'التوازن الساكن' }, { fr: 'Résonance forcée', ar: 'الرنين القسري' }], answer: 0, explanation: { fr: "$\\delta$ est le coefficient d’amortissement (damping) et $\\omega_0$ la pulsation propre ; leur comparaison détermine le régime.", ar: "$\\delta$ هو معامل التخميد (Amortissement) و $\\omega_0$ النبضة الذاتية (Pulsation propre)، والمقارنة بينهما تحدد النظام." } },
    { id: 'q-ch3-1', chapterId: 'ch3', needsReview: true, prompt: { fr: "Dans le corrigé ENSH 2026, lorsque $\\omega=\\sqrt{\\frac{K}{m}}$, que vaut l’impédance terminale dans le cas présenté ?", ar: "وفق تصحيح ENSH لعام 2026، عندما $\\omega=\\sqrt{\\frac{K}{m}}$، ما قيمة الممانعة الطرفية في الحالة المقدمة؟" }, choices: [{ fr: "$Z_T = \\alpha $", ar: "$Z_T = \\alpha $" }, { fr: "$Z_T = Z_c$", ar: "$Z_T = Z_c$" }, { fr: "$Z_T = j\\omega m$", ar: "$Z_T = j\\omega m$" }, { fr: "$Z_T = -jK/\\omega $", ar: "$Z_T = -jK/\\omega $" }], answer: 0, explanation: { fr: "À $\\omega=\\sqrt{\\frac{K}{m}}$, les parties de masse et de raideur de l’impédance s’annulent, laissant $Z_T=\\alpha$.", ar: "عند $\\omega=\\sqrt{\\frac{K}{m}}$، تلغي مكونات الكتلة والمرونة في الممانعة بعضها، فتصبح $Z_T=\\alpha$." } },
    { id: 'q-ch4-1', chapterId: 'ch4', needsReview: true, prompt: { fr: 'Comment obtient-on les pulsations propres d’un système à deux degrés de liberté ?', ar: 'كيف نحصل على النبضات الذاتية لنظام يحتوي على درجتي حرية؟' }, choices: [{ fr: "À partir de $\\det(K - \\omega^2M)=0$", ar: "من $\\det(K - \\omega^2M)=0$" }, { fr: "À partir de $E_c = E_p$", ar: "من $E_c = E_p$" }, { fr: "À partir de $R = 1$", ar: "من $R = 1$" }, { fr: "À partir de $v = \\lambda f$", ar: "من $v = \\lambda f$" }], answer: 0, explanation: { fr: 'Le problème aux valeurs propres utilise les matrices de raideur K et d’inertie M.', ar: 'مسألة القيم الذاتية تستخدم مصفوفتي الجساءة K والعطالة M.' } },
    { id: 'q-ch5-1', chapterId: 'ch5', needsReview: true, prompt: { fr: 'Pour une corde sous tension T, comment peut-on écrire une onde incidente vers les x décroissants et une onde réfléchie ?', ar: 'لوتر مشدود بقوة T، كيف نكتب موجة ساقطة وموجة منعكسة؟' }, choices: [{ fr: "$y(x,t)=Ae^{j(\\omega t-kx)}+Be^{j(\\omega t+kx)}$", ar: "$y(x,t)=Ae^{j(\\omega t-kx)}+Be^{j(\\omega t+kx)}$" }, { fr: "$y(x,t)=A \\cos(kx)$", ar: "$y(x,t)=A \\cos(kx)$" }, { fr: "$y(x,t)=Ae^{-kx}$", ar: "$y(x,t)=Ae^{-kx}$" }, { fr: "$y(x,t)=Ae^{j\\omega t}+Bt$", ar: "$y(x,t)=Ae^{j\\omega t}+Bt$" }], answer: 0, explanation: { fr: "Le terme $e^{j(\\omega t-kx)}$ correspond à une onde incidente progressive ; $e^{j(\\omega t+kx)}$ correspond à une onde réfléchie.", ar: "الحد $e^{j(\\omega t-kx)}$ يمثل موجة ساقطة متقدمة، أما $e^{j(\\omega t+kx)}$ فيمثل موجة منعكسة." } },
    { id: 'q-ch5-2', chapterId: 'ch5', needsReview: true, prompt: { fr: 'Dans le cas α = Zc, que devient le coefficient de réflexion de déplacement selon le corrigé ?', ar: 'عندما α = Zc، ماذا يصبح معامل انعكاس الإزاحة وفق التصحيح؟' }, choices: [{ fr: 'Le coefficient est nul : r = 0', ar: 'المعامل يساوي صفراً: r = 0' }, { fr: 'Le coefficient vaut 1', ar: 'المعامل يساوي 1' }, { fr: 'Le coefficient vaut -1', ar: 'المعامل يساوي -1' }, { fr: 'Le coefficient est infini', ar: 'المعامل غير منتهٍ' }], answer: 0, explanation: { fr: 'Avec α = Zc, l’impédance terminale est adaptée et il ne reste aucune onde réfléchie dans cette configuration.', ar: 'عند α = Zc تكون الممانعة الطرفية مطابقة، ولا يبقى في هذه الحالة أي موجة منعكسة.' } },
    { id: 'q-ch5-3', chapterId: 'ch5', needsReview: true, prompt: { fr: 'Quelle relation donne le coefficient de réflexion de déplacement à partir de Zc et ZT ?', ar: 'أي علاقة تعطي معامل انعكاس الإزاحة بدلالة Zc و ZT؟' }, choices: [{ fr: "$R=(Zc-ZT)/(Zc+ZT)$", ar: "$R=(Zc-ZT)/(Zc+ZT)$" }, { fr: "$R=ZT/Zc$", ar: "$R=ZT/Zc$" }, { fr: "$R=Zc·ZT$", ar: "$R=Zc·ZT$" }, { fr: "$R=Zc+ZT$", ar: "$R=Zc+ZT$" }], answer: 0, explanation: { fr: 'Cette relation classique relie l’impédance caractéristique Zc à l’impédance terminale ZT.', ar: 'هذه العلاقة تربط الممانعة المميزة Zc بالممانعة الطرفية ZT.' } },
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
      needsReview: true,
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
      needsReview: true,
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
      needsReview: true,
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
    { id: 'tf-ch1-1', chapterId: 'ch1', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : pour un oscillateur libre non amorti, la pulsation propre $\\omega_0$ dépend de l’amplitude initiale.', ar: 'صح أم خطأ: بالنسبة لمذبذب حر غير مخمد، تعتمد النبضة الذاتية $\\omega_0$ على السعة الابتدائية.', en: 'True or false: for a free undamped oscillator, the natural frequency $\\omega_0$ depends on the initial amplitude.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : $\\omega_0$ ne dépend que des paramètres du système ($\\sqrt{k/m}$), pas des conditions initiales.', ar: 'خطأ: $\\omega_0$ يعتمد فقط على معاملات النظام ($\\sqrt{k/m}$) وليس على الشروط الابتدائية.', en: 'False: $\\omega_0$ depends only on system parameters ($\\sqrt{k/m}$), not on initial conditions.' } },
    { id: 'tf-ch1-2', chapterId: 'ch1', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : le lagrangien d’un système conservatif est $\\mathcal{L}=E_c-E_p$.', ar: 'صح أم خطأ: لاغرانجيان نظام محافظ هو $\\mathcal{L}=E_c-E_p$.', en: 'True or false: the Lagrangian of a conservative system is $\\mathcal{L}=E_c-E_p$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : c’est la définition du lagrangien pour forces conservatives.', ar: 'صح: هذا هو تعريف اللاغرانجيان عند وجود قوى محافظة.', en: 'True: this is the definition of the Lagrangian for conservative forces.' } },
    { id: 'tf-ch2-1', chapterId: 'ch2', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : en régime pseudopériodique, l’amplitude décroît exponentiellement comme $e^{-\\delta t}$.', ar: 'صح أم خطأ: في النظام شبه الدوري، تتناقص السعة أسيًا مثل $e^{-\\delta t}$.', en: 'True or false: in the underdamped regime, the amplitude decays exponentially as $e^{-\\delta t}$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : la réponse contient le facteur $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.', ar: 'صح: تحتوي الاستجابة على العامل $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.', en: 'True: the response contains the factor $e^{-\\delta t}\\cos(\\omega_dt+\\varphi)$.' } },
    { id: 'tf-ch2-2', chapterId: 'ch2', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : au régime critique ($\\delta=\\omega_0$), le système oscille avec une pulsation réelle.', ar: 'صح أم خطأ: عند النظام النقدي ($\\delta=\\omega_0$)، يتذبذب النظام بنبضة حقيقية.', en: 'True or false: at critical damping ($\\delta=\\omega_0$), the system oscillates with a real angular frequency.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : au régime critique le retour à l’équilibre est apériodique (racine double réelle).', ar: 'خطأ: عند النظام النقدي العودة إلى التوازن لادورية (جذر حقيقي مضاعف).', en: 'False: at critical damping the return to equilibrium is aperiodic (double real root).' } },
    { id: 'tf-ch3-1', chapterId: 'ch3', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : en régime permanent forcé, la réponse oscille à la pulsation propre $\\omega_0$.', ar: 'صح أم خطأ: في النظام الدائم القسري، تستجيب الحركة بالنبضة الذاتية $\\omega_0$.', en: 'True or false: in forced steady state, the response oscillates at the natural frequency $\\omega_0$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : la réponse permanente suit la fréquence de l’excitation $\\Omega$.', ar: 'خطأ: تستجيب الحركة الدائمة بتردد الاستثارة $\\Omega$.', en: 'False: the steady response follows the driving frequency $\\Omega$.' } },
    { id: 'tf-ch3-2', chapterId: 'ch3', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : sans amortissement, l’amplitude à la résonance devient infinie.', ar: 'صح أم خطأ: من دون خمود، تصبح السعة عند الرنين لا نهائية.', en: 'True or false: without damping, the amplitude at resonance becomes infinite.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : le dénominateur s’annule à $\\Omega=\\omega_0$ si $\\delta=0$.', ar: 'صح: ينعدم المقام عند $\\Omega=\\omega_0$ إذا كان $\\delta=0$.', en: 'True: the denominator vanishes at $\\Omega=\\omega_0$ when $\\delta=0$.' } },
    { id: 'tf-ch4-1', chapterId: 'ch4', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : un système à deux DDL possède deux pulsations propres.', ar: 'صح أم خطأ: نظام درجتي حرية له نبضتان ذاتيتان.', en: 'True or false: a 2-DOF system has two natural frequencies.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : l’équation caractéristique $\\det(K-\\omega^2M)=0$ est du second degré en $\\omega^2$.', ar: 'صح: المعادلة المميزة $\\det(K-\\omega^2M)=0$ من الدرجة الثانية في $\\omega^2$.', en: 'True: the characteristic equation $\\det(K-\\omega^2M)=0$ is quadratic in $\\omega^2$.' } },
    { id: 'tf-ch4-2', chapterId: 'ch4', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : les battements exigent deux pulsations très éloignées.', ar: 'صح أم خطأ: تتطلب ظاهرة النبضات نبضتين متباعدتين جدًا.', en: 'True or false: beats require two very distant frequencies.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : les battements naissent de deux pulsations voisines.', ar: 'خطأ: تنشأ النبضات عن نبضتين متقاربتين.', en: 'False: beats arise from two nearby frequencies.' } },
    { id: 'tf-ch5-1', chapterId: 'ch5', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : la célérité sur une corde vaut $V=\\sqrt{T/\\mu}$.', ar: 'صح أم خطأ: سرعة الانتشار على وتر هي $V=\\sqrt{T/\\mu}$.', en: 'True or false: the wave speed on a string is $V=\\sqrt{T/\\mu}$.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 0, explanation: { fr: 'Vrai : c’est la célérité d’une onde transversale sur une corde idéale.', ar: 'صح: هذه سرعة الموجة المستعرضة على وتر مثالي.', en: 'True: this is the speed of a transverse wave on an ideal string.' } },
    { id: 'tf-ch5-2', chapterId: 'ch5', type: 'true_false', needsReview: true, prompt: { fr: 'Vrai ou faux : si l’impédance terminale est adaptée ($Z_T=Z_c$), la réflexion est totale.', ar: 'صح أم خطأ: إذا كانت الممانعة الطرفية مطابقة ($Z_T=Z_c$)، يكون الانعكاس كليًا.', en: 'True or false: if the terminal impedance is matched ($Z_T=Z_c$), reflection is total.' }, choices: [{ fr: 'Vrai', ar: 'صح', en: 'True' }, { fr: 'Faux', ar: 'خطأ', en: 'False' }], answer: 1, explanation: { fr: 'Faux : $R=0$ en adaptation parfaite, il n’y a aucune onde réfléchie.', ar: 'خطأ: مع التطابق التام $R=0$، لا توجد موجة منعكسة.', en: 'False: with perfect matching $R=0$, there is no reflected wave.' } },
    // --- Multi-step EMD-style boss items (grounded in exam2023 & RCVER exercises) ---
    {
      id: 'boss-ch2-exam2023', chapterId: 'ch2', type: 'multi_step', needsReview: true, diagramId: 'mass-spring-damper',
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
      id: 'boss-ch3-forced', chapterId: 'ch3', type: 'multi_step', needsReview: true, diagramId: 'resonance-curves',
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
      id: 'boss-ch4-coupled', chapterId: 'ch4', type: 'multi_step', needsReview: true, diagramId: 'coupled-oscillators',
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
      id: 'boss-ch5-string', chapterId: 'ch5', type: 'multi_step', needsReview: true, diagramId: 'wave-propagation',
      prompt: { fr: 'EMD — Corde semi-infinie (μ, T) terminée par m, K, α. Étapes : ondes → Zc → ZT → R.', ar: 'امتحان — وتر نصف لا نهائي (μ, T) منتهٍ بـ m وK وα. الخطوات: الموجات ← Zc ← ZT ← R.', en: 'EMD — Semi-infinite string (μ, T) terminated by m, K, α. Steps: waves → Zc → ZT → R.' },
      choices: [], answer: 0,
      explanation: { fr: 'D’après le corrigé ENSH 2026.', ar: 'وفق تصحيح ENSH 2026.', en: 'Per the ENSH 2026 answer key.' },
      steps: [
        { id: 's1', prompt: { fr: '1) Déplacement incident et réfléchi en x<0 :', ar: '1) إزاحة ساقطة ومنعكسة عند x<0:', en: '1) Incident and reflected displacement for x<0:' }, choices: [{ fr: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$', ar: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$', en: '$y_i=Ae^{j(\\omega t-kx)},\\ y_r=Be^{j(\\omega t+kx)}$' }, { fr: '$y=Ae^{-kx}$', ar: '$y=Ae^{-kx}$', en: '$y=Ae^{-kx}$' }, { fr: '$y=A\\cos(kx)$', ar: '$y=A\\cos(kx)$', en: '$y=A\\cos(kx)$' }], answer: 0, explanation: { fr: 'Termes progressifs incident et réfléchi.', ar: 'حدان متقدمان: ساقط ومنعكس.', en: 'Incident and reflected progressive terms.' } },
        { id: 's2', prompt: { fr: '2) Célérité et impédance caractéristique :', ar: '2) السرعة والممانعة المميزة:', en: '2) Speed and characteristic impedance:' }, choices: [{ fr: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$', ar: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$', en: '$V=\\sqrt{T/\\mu},\\ Z_c=\\sqrt{\\mu T}$' }, { fr: '$V=T/\\mu,\\ Z_c=\\mu T$', ar: '$V=T/\\mu,\\ Z_c=\\mu T$', en: '$V=T/\\mu,\\ Z_c=\\mu T$' }, { fr: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$', ar: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$', en: '$V=\\sqrt{\\mu/T},\\ Z_c=T/\\mu$' }], answer: 0, explanation: { fr: 'Corde idéale sous tension T.', ar: 'وتر مثالي تحت الشد T.', en: 'Ideal string under tension T.' } },
        { id: 's3', prompt: { fr: '3) Coefficient de réflexion en déplacement :', ar: '3) معامل انعكاس الإزاحة:', en: '3) Displacement reflection coefficient:' }, choices: [{ fr: '$R=(Z_c-Z_T)/(Z_c+Z_T)$', ar: '$R=(Z_c-Z_T)/(Z_c+Z_T)$', en: '$R=(Z_c-Z_T)/(Z_c+Z_T)$' }, { fr: '$R=Z_T/Z_c$', ar: '$R=Z_T/Z_c$', en: '$R=Z_T/Z_c$' }, { fr: '$R=Z_cZ_T$', ar: '$R=Z_cZ_T$', en: '$R=Z_cZ_T$' }], answer: 0, explanation: { fr: 'Adaptation d’impédance au bord.', ar: 'مطابقة الممانعة عند الحد.', en: 'Impedance matching at the boundary.' } }
      ]
    }
  ]
}

// ---------------------------------------------------------------------------
// English translations for seed questions and lesson summaries.
// Authored in the 2026-12 handoff continuation; `reviewedEN` stays false
// until the professor validates. Math-only choices keep the same expression
// in English (set from the French string when no override is listed).
// ---------------------------------------------------------------------------
interface EnEntry { prompt?: string; choices?: string[]; explanation?: string }

const EN_TRANSLATIONS: Record<string, EnEntry> = {
  'q-ch1-1': { prompt: 'For a conservative harmonic oscillator, which equation describes its motion?', explanation: 'In the conservative case there is no damping and no excitation: acceleration is proportional to the opposite of displacement.' },
  'q-ch1-2': { prompt: 'For a mass m attached to a spring of stiffness k, what is the natural angular frequency?', explanation: 'Linearisation about equilibrium gives $\\omega_0^2=k/m$, hence $\\omega_0=\\sqrt{k/m}$.' },
  'q-ch1-3': { prompt: 'What period corresponds to an ideal mass–spring oscillator?', explanation: 'Since $T_0=2\\pi/\\omega_0$ and $\\omega_0=\\sqrt{k/m}$, we get $T_0=2\\pi\\sqrt{m/k}$.' },
  'q-ch1-4': { prompt: 'What is the natural angular frequency of a simple pendulum at small angles?', explanation: 'With the small-angle approximation, the equation is $\\ddot\\theta+(g/l)\\theta=0$.' },
  'q-ch1-5': { prompt: 'In an ideal LC circuit, which angular frequency characterises the free oscillations of the charge?', explanation: 'The equation $\\ddot q+q/(LC)=0$ gives $\\omega_0^2=1/(LC)$.' },
  'q-ch1-6': { prompt: 'Which quantity remains constant for a free undamped oscillator?', choices: ['Total mechanical energy', 'Kinetic energy alone', 'Potential energy alone', 'Velocity at every instant'], explanation: 'Kinetic and potential energy exchange; their sum remains constant in the absence of dissipation.' },
  'q-ch1-7': { prompt: 'Two springs of stiffness k₁ and k₂ are mounted in series. Which relation gives their equivalent stiffness?', explanation: 'In series, the elongations add under the same force, hence $1/k_{eq}=1/k_1+1/k_2$.' },
  'q-ch2-1': { prompt: 'For which regime must $\\delta$ be compared with $\\omega_0$?', choices: ['Damped free oscillations', 'Electromagnetic waves', 'Static equilibrium', 'Forced resonance'], explanation: '$\\delta$ is the damping coefficient and $\\omega_0$ the natural angular frequency; comparing them determines the regime.' },
  'q-ch2-2': { prompt: 'How is the force of a viscous damper of coefficient α written?', explanation: 'Viscous friction is proportional to velocity and opposite to the motion.' },
  'q-ch2-3': { prompt: 'In $\\ddot q+2\\delta\\dot q+\\omega_0^2q=0$, what relation links δ to the viscous coefficient α for a mass m?', explanation: 'Dividing $m\\ddot q+\\alpha\\dot q+kq=0$ by m, the coefficient of $\\dot q$ becomes $\\alpha/m=2\\delta$.' },
  'q-ch2-4': { prompt: 'Which condition corresponds to the underdamped (pseudoperiodic) regime?', explanation: 'When $\\delta<\\omega_0$, the roots are complex conjugates and the response oscillates with a decaying envelope.' },
  'q-ch2-5': { prompt: 'Which angular frequency describes the oscillations in the underdamped regime?', explanation: 'The damped frequency is the imaginary part of the roots: $\\omega_d=\\sqrt{\\omega_0^2-\\delta^2}$.' },
  'q-ch2-6': { prompt: 'How is the logarithmic decrement defined from two successive maxima of the same sign?', explanation: 'The decrement is the logarithm of the ratio of two successive amplitudes measured at the same phase point.' },
  'q-ch2-7': { prompt: 'Which Rayleigh dissipation function corresponds to a viscous damper of coefficient α?', explanation: 'The dissipation function is half the viscous power $\\alpha\\dot q^2$.' },
  'q-ch3-1': { prompt: 'In the ENSH 2026 answer key, when $\\omega=\\sqrt{\\frac{K}{m}}$, what is the terminal impedance in the case presented?', explanation: 'At $\\omega=\\sqrt{\\frac{K}{m}}$, the mass and stiffness parts of the impedance cancel, leaving $Z_T=\\alpha$.' },
  'q-ch3-2': { prompt: 'Which equation describes a spring–mass–damper subjected to a harmonic force $F_0\\cos(\\Omega t)$?', explanation: "Newton's law gathers inertia, damping, elastic restoring force and the applied force." },
  'q-ch3-3': { prompt: 'Which expression gives the steady-state amplitude of a damped forced harmonic oscillator?', explanation: 'The steady harmonic response is obtained by dividing $F_0/m$ by the magnitude of the dynamic stiffness.' },
  'q-ch3-4': { prompt: 'For weak viscous damping, which angular frequency maximises the displacement amplitude?', explanation: 'Setting the derivative of the amplitude with respect to Ω to zero gives $\\Omega_R^2=\\omega_0^2-2\\delta^2$; this requires a real root.' },
  'q-ch3-5': { prompt: 'At weak damping, how is the quality factor Q approximately expressed?', explanation: 'For $\\delta\\ll\\omega_0$, the quality factor is inversely proportional to the damping.' },
  'q-ch3-6': { prompt: 'Which terminal mechanical impedance corresponds to a mass m, a damper α and a spring k?', explanation: 'In sinusoidal regime, the inertia term is $jm\\Omega$, the spring $-jk/\\Omega$ and the damper α.' },
  'q-ch3-7': { prompt: 'Which equation describes a mass whose support moves according to y(t), with viscous damping?', explanation: 'The relative deformations of spring and damper are $x-y$ and $\\dot x-\\dot y$; moving them to the right-hand side gives this equation.' },
  'q-ch4-1': { prompt: 'How are the natural angular frequencies of a two-degree-of-freedom system obtained?', explanation: 'The eigenvalue problem uses the stiffness matrix K and inertia matrix M.' },
  'q-ch4-2': { prompt: 'How many independent generalised coordinates are needed to describe two coupled masses each moving on one axis?', choices: ['Two', 'One', 'Three', 'None'], explanation: 'Each mass here has an independent displacement; the system therefore has two degrees of freedom.' },
  'q-ch4-3': { prompt: 'Which characteristic condition determines the natural frequencies of a linear undamped system?', explanation: 'A non-zero modal solution exists when the dynamic matrix $K-\\omega^2M$ is singular.' },
  'q-ch4-4': { prompt: 'In two identical oscillators connected by a central spring kc, which angular frequency corresponds to the in-phase mode?', explanation: 'In phase, both ends of the coupling spring move together; it does not contribute to the modal restoring force.' },
  'q-ch4-5': { prompt: 'In the same symmetric system, which angular frequency corresponds to the out-of-phase mode?', explanation: 'Out of phase, the central spring stretches by twice the modal displacement; the modal stiffness becomes $k+2k_c$.' },
  'q-ch4-6': { prompt: 'Under which conditions is the beat phenomenon described in the course observed?', choices: ['Two oscillations of nearby frequencies are superposed', 'A single frequency is present', 'The frequencies are very far apart', 'The system is static'], explanation: 'Superposing two nearby angular frequencies produces a slow modulation of the amplitude.' },
  'q-ch4-7': { prompt: 'Which element provides elastic coupling between two mechanical oscillators?', choices: ['A spring connecting the subsystems', 'A damper fixed only to the frame', 'An isolated immobile mass', 'A light source'], explanation: 'The course distinguishes elastic (spring), inertial (mass) and viscous (damper) coupling.' },
  'q-ch5-1': { prompt: 'For a string under tension T, how can an incident wave travelling toward decreasing x and a reflected wave be written?', explanation: 'The term $e^{j(\\omega t-kx)}$ corresponds to an incident progressive wave; $e^{j(\\omega t+kx)}$ to a reflected wave.' },
  'q-ch5-2': { prompt: 'In the case α = Zc, what does the displacement reflection coefficient become according to the answer key?', choices: ['The coefficient is zero: r = 0', 'The coefficient equals 1', 'The coefficient equals -1', 'The coefficient is infinite'], explanation: 'With α = Zc, the terminal impedance is matched and no reflected wave remains in this configuration.' },
  'q-ch5-3': { prompt: 'Which relation gives the displacement reflection coefficient from Zc and ZT?', explanation: 'This classic relation links the characteristic impedance Zc to the terminal impedance ZT.' },
  'q-ch5-4': { prompt: 'Which wave speed describes a transverse wave on a string of tension T and linear density μ?', explanation: 'For an ideal string, the wave speed is the square root of tension over linear density.' },
  'q-ch5-5': { prompt: 'Which characteristic impedance corresponds to this stretched string?', explanation: 'The characteristic impedance of a string is $Z_c=\\mu V$; substituting $V=\\sqrt{T/\\mu}$ gives $\\sqrt{\\mu T}$.' },
  'q-ch5-6': { prompt: 'For a standing wave with $|R|<1$, which expression gives the ratio of maximum to minimum amplitude?', explanation: 'The envelopes are $Y_{max}=1+|R|$ and $Y_{min}=1-|R|$; their ratio follows.' },
  'q-ch5-7': { prompt: 'In the ENSH acoustic answer key, which pressure reflection coefficient is obtained at the damped end?', explanation: 'The dynamic boundary condition gives the ratio of reflected to incident pressure in this form.' }
}

// English summaries for the 33 lesson cards (titles already carry `en`).
const EN_SUMMARIES: Record<string, string> = {
  lagrange: 'Write the Lagrangian as the difference between kinetic energy Ec and potential energy Ep, then apply Lagrange’s equations.',
  harmonique: 'For a conservative single-degree-of-freedom oscillator, the natural frequency depends on the stiffness and inertia parameters of the system.',
  'ressort-masse': 'For a mass m connected to a spring of stiffness k, the natural frequency sets the period of free oscillations.',
  'energie-conservation': 'Without damping or excitation, kinetic and potential energy exchange while their sum remains constant.',
  'pendule-simple': 'For small amplitudes, sin θ ≈ θ and the simple pendulum reduces to a harmonic oscillator.',
  'circuit-lc': 'In an ideal LC circuit, the charge q oscillates freely between the capacitor and the inductor.',
  'ressorts-equivalents': 'Series and parallel spring associations change the equivalent stiffness of the system.',
  amorti: 'In the underdamped regime, the motion combines exponential decay with pseudo-periodic oscillation.',
  regimes: 'Comparing δ with ω₀ distinguishes the three damping regimes.',
  'amortissement-visqueux': 'The viscous friction force is opposite to the velocity and proportional to it.',
  'pulsation-amortie': 'In the underdamped regime, the oscillation keeps a real frequency below the natural frequency.',
  'decrement-logarithmique': 'The decrement compares two successive amplitudes of the same sign separated by one pseudo-period.',
  'facteur-qualite': 'For weak damping, the quality factor increases when dissipation decreases.',
  'fonction-dissipation': "Rayleigh's function represents half the instantaneous power dissipated by a viscous damper.",
  forcee: 'In sinusoidal steady state, the amplitude depends on the excitation frequency, damping and natural frequency.',
  impedance: 'The terminal impedance relates force and velocity at the excitation point.',
  'regime-permanent': 'After the transient dies out, the sinusoidal response has the excitation frequency and an amplitude set by the impedance.',
  'phase-forcee': 'The forced response is generally not in phase with the applied force; the phase lag depends on frequency and damping.',
  'pulsation-resonance': 'For a viscously damped oscillator, the amplitude maximum lies below the natural frequency if damping allows a resonance peak.',
  'bande-passante': 'At weak damping, the bandwidth around resonance is linked to damping and the quality factor.',
  'excitation-support': 'An imposed support displacement acts as a generalised force depending on its displacement and velocity.',
  modes: 'The natural frequencies are determined from the characteristic determinant obtained for two degrees of freedom.',
  battement: 'Beats appear when two nearby frequencies are superposed.',
  'coordonnees-couplees': 'A two-degree-of-freedom system requires two independent coordinates and two coupled equations of motion.',
  'modes-propres': 'Natural frequencies are obtained by setting the dynamic determinant of the undamped system to zero.',
  'couplage-elastique': 'For two identical masses connected to identical springs and coupled by a central spring, the modes are in phase and out of phase.',
  'echange-energie': 'In two weakly coupled oscillators with nearby frequencies, energy periodically passes from one oscillator to the other.',
  corde: 'An incident sinusoidal wave differs from its reflected wave by the propagation direction.',
  reflexion: 'The reflection coefficient compares incident and reflected amplitudes and depends on the characteristic and terminal impedances.',
  'ondes-stationnaires': 'Total reflection can produce fixed nodes and antinodes on a string or in a guide.',
  'corde-impedance': 'The wave speed and characteristic impedance of a stretched string depend on tension T and linear density μ.',
  'extrema-reflexion': 'The phase of the reflection coefficient determines the positions of the maxima and minima of the resulting amplitude.',
  'ondes-acoustiques': 'In a tube, pressure and particle velocity have incident and reflected components; their ratio characterises the acoustic impedance.'
}

for (const question of seedData.questions) {
  const entry = EN_TRANSLATIONS[question.id]
  if (entry?.prompt) question.prompt.en = entry.prompt
  if (entry?.explanation) question.explanation.en = entry.explanation
  question.choices.forEach((choice, i) => {
    choice.en = entry?.choices?.[i] ?? choice.fr ?? ''
  })
  for (const step of question.steps ?? []) {
    step.choices.forEach((choice) => { choice.en = choice.en ?? choice.fr ?? '' })
  }
}
for (const chapter of seedData.chapters) {
  for (const lesson of chapter.lessons) {
    const en = EN_SUMMARIES[lesson.id]
    if (en) lesson.summary.en = en
  }
}

