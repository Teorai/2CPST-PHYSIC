import io, json, re
p='src/data/seed.ts'
t=io.open(p,'r',encoding='utf-8',errors='ignore').read()
if "id: 'q-ch5-16'" in t:
    print('already')
    raise SystemExit(0)
def q(id,ch,fr,ar,en,choices,ans,efr,ear,een):
    chs=[{'fr':c[0],'ar':c[1],'en':c[2]} for c in choices]
    return {'id':id,'chapterId':ch,'moduleId':'physique_03','type':'choice','needsReview':False,
            'prompt':{'fr':fr,'ar':ar,'en':en},'choices':chs,'answer':ans,
            'explanation':{'fr':efr,'ar':ear,'en':een}}
extras=[]
C='ch1'
extras += [
q('q-ch1-3',C,"L'énergie cinétique d'une masse $m$ en translation de vitesse $\\dot x$ vaut :","الطاقة الحركية لكتلة $m$ بسرعة $\\dot x$ هي:","The kinetic energy of a mass $m$ translating at speed $\\dot x$ is:",[["$E_c=\\tfrac{1}{2}m\\dot x^2$","$E_c=\\tfrac{1}{2}m\\dot x^2$","$E_c=\\tfrac{1}{2}m\\dot x^2$"],["$E_c=m\\dot x$","$E_c=m\\dot x$","$E_c=m\\dot x$"],["$E_c=\\tfrac{1}{2}k x^2$","$E_c=\\tfrac{1}{2}k x^2$","$E_c=\\tfrac{1}{2}k x^2$"],["$E_c=mgh$","$E_c=mgh$","$E_c=mgh$"]],0,"En translation $E_c=\\tfrac{1}{2}m\\dot x^2$.","في الانتقال $E_c=\\tfrac{1}{2}m\\dot x^2$.","For translation $E_c=\\tfrac{1}{2}m\\dot x^2$."),
q('q-ch1-4',C,"L'énergie potentielle élastique d'un ressort $k$ étiré de $x$ vaut :","الطاقة الكامنة المرونية لنابض $k$ ومطاله $x$ هي:","Elastic potential energy of a spring $k$ stretched by $x$ is:",[["$E_p=\\tfrac{1}{2}k x^2$","$E_p=\\tfrac{1}{2}k x^2$","$E_p=\\tfrac{1}{2}k x^2$"],["$E_p=k x$","$E_p=k x$","$E_p=k x$"],["$E_p=\\tfrac{1}{2}m x^2$","$E_p=\\tfrac{1}{2}m x^2$","$E_p=\\tfrac{1}{2}m x^2$"],["$E_p=m g x$","$E_p=m g x$","$E_p=m g x$"]],0,"Pour un ressort linéaire $E_p=\\tfrac{1}{2}k x^2$.","لنابض خطي $E_p=\\tfrac{1}{2}k x^2$.","For a linear spring $E_p=\\tfrac{1}{2}k x^2$."),
q('q-ch1-5',C,"Pour un système masse-ressort ($m,k$), la pulsation propre vaut :","لنظام كتلة-نابض ($m,k$) النبض الذاتي هو:","For a mass-spring system ($m,k$), the natural angular frequency is:",[["$\\omega_0=\\sqrt{k/m}$","$\\omega_0=\\sqrt{k/m}$","$\\omega_0=\\sqrt{k/m}$"],["$\\omega_0=k/m$","$\\omega_0=k/m$","$\\omega_0=k/m$"],["$\\omega_0=\\sqrt{m/k}$","$\\omega_0=\\sqrt{m/k}$","$\\omega_0=\\sqrt{m/k}$"],["$\\omega_0=2\\pi k$","$\\omega_0=2\\pi k$","$\\omega_0=2\\pi k$"]],0,"On obtient $\\omega_0=\\sqrt{k/m}$.","$\\omega_0=\\sqrt{k/m}$.","We get $\\omega_0=\\sqrt{k/m}$."),
q('q-ch1-6',C,"La période propre $T_0$ est liée à $\\omega_0$ par :","الدور الذاتي $T_0$ مرتبط بـ $\\omega_0$ بـ:","The natural period $T_0$ is related to $\\omega_0$ by:",[["$T_0=2\\pi/\\omega_0$","$T_0=2\\pi/\\omega_0$","$T_0=2\\pi/\\omega_0$"],["$T_0=\\omega_0/2\\pi$","$T_0=\\omega_0/2\\pi$","$T_0=\\omega_0/2\\pi$"],["$T_0=2\\pi\\omega_0$","$T_0=2\\pi\\omega_0$","$T_0=2\\pi\\omega_0$"],["$T_0=1/\\omega_0$","$T_0=1/\\omega_0$","$T_0=1/\\omega_0$"]],0,"Par définition $T_0=2\\pi/\\omega_0$.","بالتعريف $T_0=2\\pi/\\omega_0$.","By definition $T_0=2\\pi/\\omega_0$."),
q('q-ch1-7',C,"Le Lagrangien $\\mathcal{L}$ d'un système conservatif est :","لاغرانج نظام محافظ هو:","The Lagrangian $\\mathcal{L}$ of a conservative system is:",[["$\\mathcal{L}=E_c-E_p$","$\\mathcal{L}=E_c-E_p$","$\\mathcal{L}=E_c-E_p$"],["$\\mathcal{L}=E_c+E_p$","$\\mathcal{L}=E_c+E_p$","$\\mathcal{L}=E_c+E_p$"],["$\\mathcal{L}=E_p-E_c$","$\\mathcal{L}=E_p-E_c$","$\\mathcal{L}=E_p-E_c$"],["$\\mathcal{L}=E_c\\,E_p$","$\\mathcal{L}=E_c\\,E_p$","$\\mathcal{L}=E_c\\,E_p$"]],0,"Le lagrangien est $E_c-E_p$.","اللاغرانجي هو $E_c-E_p$.","The Lagrangian is $E_c-E_p$."),
q('q-ch1-8',C,"L'équation d'Euler-Lagrange pour $q$ s'écrit :","معادلة أويلر-لاغرانج لـ $q$ تكتب:","The Euler-Lagrange equation for $q$ is:",[["$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$","$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$","$\\frac{d}{dt}(\\frac{\\partial \\mathcal{L}}{\\partial \\dot q})-\\frac{\\partial \\mathcal{L}}{\\partial q}=0$"],["$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$","$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$","$\\frac{\\partial \\mathcal{L}}{\\partial q}=0$"],["$\\frac{d}{dt}(\\mathcal{L})=0$","$\\frac{d}{dt}(\\mathcal{L})=0$","$\\frac{d}{dt}(\\mathcal{L})=0$"],["$m\\ddot q=0$","$m\\ddot q=0$","$m\\ddot q=0$"]],0,"Forme standard d'Euler-Lagrange.","صيغة أويلر-لاغرانج القياسية.","Standard Euler-Lagrange form."),
q('q-ch1-9',C,"Pour un oscillateur harmonique libre, l'énergie mécanique totale $E_m$ est :","لمذبذب توافقي حر، الطاقة الميكانيكية الكلية $E_m$ تكون:","For a free harmonic oscillator, total mechanical energy $E_m$ is:",[["Constante","ثابتة","Constant"],["Nulle","معدومة","Zero"],["Croissante","متزايدة","Increasing"],["Aléatoire","عشوائية","Random"]],0,"Sans dissipation, $E_m=E_c+E_p$ se conserve.","بدون تبدد تُحفظ $E_m$.","Without dissipation, $E_m$ is conserved."),
q('q-ch1-10',C,"La solution générale de $\\ddot q+\\omega_0^2 q=0$ est :","الحل العام لـ $\\ddot q+\\omega_0^2 q=0$ هو:","The general solution of $\\ddot q+\\omega_0^2 q=0$ is:",[["$q(t)=A\\cos(\\omega_0 t+\\varphi)$","$q(t)=A\\cos(\\omega_0 t+\\varphi)$","$q(t)=A\\cos(\\omega_0 t+\\varphi)$"],["$q(t)=A e^{\\omega_0 t}$","$q(t)=A e^{\\omega_0 t}$","$q(t)=A e^{\\omega_0 t}$"],["$q(t)=A t+B$","$q(t)=A t+B$","$q(t)=A t+B$"],["$q(t)=A e^{-\\delta t}$","$q(t)=A e^{-\\delta t}$","$q(t)=A e^{-\\delta t}$"]],0,"Mouvement libre non amorti sinusoïdal.","حركة حرة غير مخمدة جيبية.","Free undamped motion is sinusoidal."),
q('q-ch1-11',C,"Le nombre de degrés de liberté (DDL) est :","عدد درجات الحرية هو:","The number of degrees of freedom (DOF) is:",[["Le nombre de coordonnées indépendantes nécessaires","عدد الإحداثيات المستقلة اللازمة","The number of independent coordinates needed"],["Le nombre de ressorts","عدد النوابض","The number of springs"],["La masse totale","الكتلة الكلية","The total mass"],["Le nombre de forces","عدد القوى","The number of forces"]],0,"Un DDL = une coordonnée généralisée indépendante.","درجة حرية = إحداثي معمم مستقل.","One DOF = one independent generalized coordinate."),
q('q-ch1-12',C,"Pour un pendule simple de longueur $l$ (petites oscillations), $\\omega_0$ vaut :","لنواس بسيط طوله $l$ (ذبذبات صغيرة) $\\omega_0$ تساوي:","For a simple pendulum of length $l$ (small oscillations), $\\omega_0$ is:",[["$\\omega_0=\\sqrt{g/l}$","$\\omega_0=\\sqrt{g/l}$","$\\omega_0=\\sqrt{g/l}$"],["$\\omega_0=\\sqrt{l/g}$","$\\omega_0=\\sqrt{l/g}$","$\\omega_0=\\sqrt{l/g}$"],["$\\omega_0=g/l$","$\\omega_0=g/l$","$\\omega_0=g/l$"],["$\\omega_0=mgl$","$\\omega_0=mgl$","$\\omega_0=mgl$"]],0,"Linéarisé: $\\ddot\\theta+(g/l)\\theta=0$.","بالمقاربة الخطية: $\\ddot\\theta+(g/l)\\theta=0$.","Linearized: $\\ddot\\theta+(g/l)\\theta=0$."),
q('q-ch1-13',C,"L'énergie cinétique d'un corps en rotation d'inertie $J$ et vitesse $\\dot\\theta$ est :","طاقة حركية لجسم دوراني عطالته $J$ وسرعته $\\dot\\theta$ هي:","Kinetic energy of a rotating body with inertia $J$ and speed $\\dot\\theta$ is:",[["$E_c=\\tfrac{1}{2}J\\dot\\theta^2$","$E_c=\\tfrac{1}{2}J\\dot\\theta^2$","$E_c=\\tfrac{1}{2}J\\dot\\theta^2$"],["$E_c=J\\dot\\theta$","$E_c=J\\dot\\theta$","$E_c=J\\dot\\theta$"],["$E_c=\\tfrac{1}{2}m\\dot\\theta^2$","$E_c=\\tfrac{1}{2}m\\dot\\theta^2$","$E_c=\\tfrac{1}{2}m\\dot\\theta^2$"],["$E_c=\\tfrac{1}{2}J\\theta^2$","$E_c=\\tfrac{1}{2}J\\theta^2$","$E_c=\\tfrac{1}{2}J\\theta^2$"]],0,"En rotation $E_c=\\tfrac{1}{2}J\\dot\\theta^2$.","في الدوران $E_c=\\tfrac{1}{2}J\\dot\\theta^2$.","In rotation $E_c=\\tfrac{1}{2}J\\dot\\theta^2$."),
q('q-ch1-14',C,"La condition d'équilibre statique s'obtient en annulant :","شرط التوازن الساكن يحصل بإعدام:","The static equilibrium condition is obtained by setting to zero:",[["$dE_p/dq$","$dE_p/dq$","$dE_p/dq$"],["La vitesse","السرعة","The velocity"],["L'énergie cinétique","الطاقة الحركية","Kinetic energy"],["La masse","الكتلة","The mass"]],0,"À l'équilibre $dE_p/dq=0$.","عند التوازن $dE_p/dq=0$.","At equilibrium $dE_p/dq=0$."),
q('q-ch1-15',C,"Un système à 1 degré de liberté est décrit par :","نظام بدرجة حرية واحدة يوصف بـ:","A 1-DOF system is described by:",[["Une seule coordonnée généralisée","إحداثي معمم واحد","One generalized coordinate"],["Deux coordonnées indépendantes","إحداثيين مستقلين","Two independent coordinates"],["Aucune coordonnée","لا إحداثي","No coordinate"],["Trois masses","ثلاث كتل","Three masses"]],0,"1 DDL = 1 coordonnée généralisée.","درجة حرية واحدة = إحداثي معمم واحد.","1 DOF = 1 generalized coordinate."),
]
def to_ts(obj, indent=2):
    sp=' '*indent
    if isinstance(obj, str):
        s=obj.replace('\\','\\\\').replace("'", "\\'").replace('\n','\\n')
        return "'"+s+"'"
    if isinstance(obj, bool):
        return 'true' if obj else 'false'
    if isinstance(obj, (int,float)):
        return str(obj)
    if isinstance(obj, list):
        if not obj: return '[]'
        items=[to_ts(v, indent+2) for v in obj]
        if all(not isinstance(v,(dict,list)) for v in obj) and len(', '.join(items))<140:
            return '['+', '.join(items)+']'
        return '[\n'+',\n'.join(sp+'  '+it for it in items)+'\n'+sp+']'
    if isinstance(obj, dict):
        items=[]
        for k,v in obj.items():
            items.append(sp+'  '+k+': '+to_ts(v, indent+2))
        return '{\n'+',\n'.join(items)+'\n'+sp+'}'
    return json.dumps(obj)
block = ',\n'.join(to_ts(x,4) for x in extras)
marker = "\n  ]\n}"
pos = t.rfind(marker)
if pos == -1:
    marker = "\n  ]\r\n}"
    pos = t.rfind(marker)
if pos == -1:
    print('NOT FOUND'); raise SystemExit(1)
new = t[:pos] + ',\n' + block + marker
io.open(p,'w',encoding='utf-8').write(new)
print('added', len(extras))
