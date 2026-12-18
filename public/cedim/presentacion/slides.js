/* Content of the PhD defense: introduction, fundamentals and state
   of the art, the method (C1 to C3, each illustrated by its animations), the validation (C4), conclusion.
   type: title | agenda | outline | section | content (default) | video | bridge | thanks | bindex
   c: contributions shown in the header
   cite: references at the foot of the slide (keys of BIB) · th: step of the guiding thread of its section
   time: planned seconds (presenter view) · backups: links to appendix slides
   video.parts: [start (s), title]; a part stops on the frame before the next start. */
(function () {
  "use strict";
  const A = "../../videos/defense/";        // animations of the defense page
  const V = "../../defense/presentation/video/";                       // use-case videos
  const F = "../../defense/presentation/fig/";
  const ARCH = `<div class="ar zm" data-dim="6">
        <div class="ov" data-dim="1">
        <div class="frm" style="left:0;top:0;width:340px;height:712px"><span class="frt">Preparación de entradas</span></div>
        <div class="pn" style="left:14px;top:40px;width:312px;height:160px"><div class="ph"><span class="k">A</span>Fuentes de contexto</div>
          <div class="pb"><div><b>Percepción y localización</b><div class="t">cámaras · LiDAR · radar · GNSS</div></div><div><b>V2X</b> <span class="t">vehículos, infraestructura</span></div><div><b>Mapa digital</b> <span class="t">topología vial</span></div></div></div>
        <div class="pn" style="left:14px;top:238px;width:312px;height:92px"><div class="ph"><span class="k">B</span>Modelo del mundo</div><div class="pb">Fusión, seguimiento, actualización del contexto</div></div>
        <div class="pn" style="left:14px;top:368px;width:312px;height:334px"><div class="ph"><span class="k">C</span>Representación del estado</div>
          <div class="pb ctr"><div class="eqs"><i>𝒮</i> = OD × <i>p</i><sub>ego</sub> × {<i>p<sub>i</sub></i>}</div><div class="t">Dominio operacional (OD)</div><img src="${F}arch_od.jpg" alt="Dominio operacional, clima, tipo de vía, límite de velocidad" style="width:270px"><div class="t">Escenario dinámico, ego y otros vehículos</div><img src="${F}arch_scen.jpg" alt="Vehículo ego y vehículos circundantes" style="width:228px"></div></div>
        <div class="pn" style="left:0;top:752px;width:340px;height:100px"><div class="ph"><span class="k">G</span>Entorno de entrada</div><img class="cover" src="${F}arch_env.jpg" alt="Tráfico en autopista"></div>

        <div class="pn" style="left:430px;top:0;width:940px;height:196px"><div class="ph"><span class="k">D</span>Nivel estratégico<span class="s">Planificación de misión y ruta a nivel de la red vial</span></div>
          <div class="pb row"><img src="${F}arch_city.jpg" alt="Ruta en un mapa urbano" style="width:640px;height:107px;border-radius:8px"><div class="rp"><b>Plan de ruta <i>𝓡</i></b><ul><li>Tramos de vía</li><li>Próxima salida</li><li>Destino</li></ul></div></div></div>

        <div class="pn tac" style="left:430px;top:262px;width:940px;height:447px"><div class="ph"><span class="k">E</span>Nivel táctico<span class="s">Decisiones de maniobra con capacidades de maniobra garantizadas</span><span class="tag">Contribución</span></div></div>

        <div class="pn" style="left:1460px;top:262px;width:332px;height:447px"><div class="ph"><span class="k">F</span>Nivel operacional</div></div>
        <div class="pn sb" style="left:1474px;top:304px;width:304px;height:164px"><div class="ph"><span class="k">F1</span>Selector de funciones ADAS</div><img src="${F}arch_adas.png" alt="Ejecución de ACC, LCA, SALC y MRM" style="width:288px;margin:6px 6px 0"></div>
        <div class="pn sb" style="left:1474px;top:498px;width:304px;height:96px"><div class="ph"><span class="k">F2</span>Planificador de trayectoria</div><img src="${F}arch_traj2.jpg" alt="Trayectoria de referencia" style="height:40px;width:auto;display:block;margin:2px auto 0"></div>
        <div class="pn sb" style="left:1474px;top:622px;width:304px;height:78px"><div class="ph"><span class="k">F3</span>Control de bajo nivel</div><div class="pb ctr" style="justify-content:center;flex:1;padding:4px 8px">Control lateral y longitudinal</div></div>

        <svg class="wires" viewBox="0 0 1792 852" aria-hidden="true">
          <defs><marker id="arA-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#063669"/></marker></defs>
          <g marker-end="url(#arA-n)">
            <path class="w" d="M170 200 V234"/><path class="w" d="M170 330 V364"/>
            <path class="w" d="M326 284 H392 V100 H426"/>
            <path class="w" d="M326 520 H426"/><path class="w" d="M900 196 V258"/>
            <path class="w" d="M1370 380 H1470"/>
            <path class="w" d="M1626 468 V494"/><path class="w" d="M1626 594 V618"/>
            <path class="w" d="M1626 700 V806 H344"/><path class="w" d="M170 752 V716"/>
          </g>
          <text class="vl" transform="translate(381 192) rotate(-90)" text-anchor="middle">Mapa + pose del ego</text>
        </svg>
        <div class="sig" style="left:182px;top:207px">Observaciones</div>
        <div class="sig" style="left:182px;top:331px;font-size:13.5px;line-height:1.15">Representación<br>integrada del mundo</div>
        <div class="sig" style="left:346px;top:466px">Estado<br>actual <i>s</i><sub>0</sub></div>
        <div class="sig" style="left:914px;top:214px">Plan de ruta <i>𝓡</i></div>
        <div class="sig zh" style="left:1080px;top:344px;width:282px;text-align:right">Acción actual <i>a<sub>t</sub></i> = (<i>m<sub>t</sub></i>, <i>θ<sub>t</sub></i>)</div>
        <div class="sig" style="left:1634px;top:471px;font-size:13.5px">Función + <i>θ<sub>t</sub></i></div>
        <div class="sig" style="left:1634px;top:597px;font-size:13.5px">Trayectoria <i>T</i></div>
        <div class="sig" style="left:1180px;top:778px">Comandos de control <i>u<sub>t</sub></i></div>
        <div class="sig" style="left:182px;top:722px">Mediciones</div>
        </div>
        <div class="q" data-until="1" style="left:430px;top:372px;width:940px"><div class="qm">?</div><div class="qt">¿Qué maniobra y cuándo?</div></div>

        <div class="dt">
        <div class="pn after" data-step="1" style="left:110px;top:386px;width:552px;height:240px"><div class="ph"><span class="k">E2</span>Horizonte de planificación<span class="s">estados (MDP) · creencias (POMDP)</span></div></div>

        <div class="pn" data-step="2" style="left:110px;top:96px;width:552px;height:240px"><div class="ph"><span class="k">E1</span>Estimador de capacidad de maniobra<span class="tag cap">Monitoreo</span></div>
          <div class="mce">
            <div><h5>Percibir</h5><span class="sk l">Habilidad 1</span><span class="sk b">Habilidad 2</span><span class="sk k">Habilidad 3</span></div>
            <div><h5>Razonar</h5><span class="sk l">Habilidad 1</span><span class="sk b">Habilidad 2</span><span class="sk k">Habilidad 3</span></div>
            <div><h5>Actuar</h5><span class="sk b">Habilidad 1</span><span class="sk l">Habilidad 2</span><span class="sk k">Habilidad 3</span></div>
          </div>
          <div class="lg"><span class="sk k sw"></span>KL requiere <span class="sk l sw"></span>LCL requiere · garantizada si todas sus habilidades se cumplen en <i>s<sub>i</sub></i></div></div>

        <div class="pn mg" data-step="4" style="left:760px;top:96px;width:400px;height:240px"><div class="ph"><span class="k"><i>𝓜</i></span>MDP / POMDP · maniobras garantizadas</div>
          <div class="pb"><ul class="ls"><li>Estados <i>s<sub>i</sub></i>, o creencias <i>b<sub>i</sub></i>, hasta el horizonte <i>H</i></li><li>Acciones restringidas a <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</li><li>Transiciones predichas (<i>s<sub>i</sub></i>, <i>a</i>, <i>s′</i>)</li></ul><div class="t" style="margin-top:4px"><b class="mgt">La capacidad entra al modelo</b> antes de optimizar la política</div></div></div>

        <div class="pn" data-step="3" style="left:760px;top:430px;width:400px;height:196px"><div class="ph"><span class="k">E3</span>Predictor de estado<span class="s">+ horizonte electrónico</span></div>
          <div class="e3"><figure><img src="${F}arch_e3in.jpg" alt="Estado de entrada y cambio de carril a la izquierda"><figcaption>estado <i>s<sub>i</sub></i> + maniobra <i>a</i></figcaption></figure><span class="ar1">→</span><figure><img src="${F}arch_e3out.jpg" alt="Estado predicho"><figcaption>estado predicho <i>s′</i></figcaption></figure></div>
          <div class="eqs" style="text-align:center;font-size:19px"><i>s′</i> = <i>f</i>(<i>s<sub>i</sub></i>, <i>a</i>), &nbsp;<i>a</i> ∈ <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div></div>

        <div class="pn" data-step="4" style="left:1210px;top:130px;width:566px;height:496px"><div class="ph"><span class="k">E4</span>Planificador de la política<span class="tag cho">Elección</span></div>
          <div class="e4">
            <div class="blk"><div class="sh"><span class="k">E4.1</span>Evaluación de la recompensa</div>
              <table class="rw"><tr><td>Seguridad</td><td>colisión, riesgo TTC / TIV</td><td><i>R</i><sub>collision</sub>, <i>R</i><sub>risk</sub></td></tr>
                <tr><td>Legal</td><td>límite de velocidad</td><td><i>R</i><sub>legal</sub></td></tr>
                <tr><td>Progreso</td><td>velocidad de marcha</td><td><i>R</i><sub>speed</sub></td></tr>
                <tr><td>Ruta</td><td>carril del itinerario, próxima salida</td><td><i>R</i><sub>route</sub></td></tr>
                <tr><td>Operatividad</td><td>maniobras garantizadas, MRM</td><td><i>R</i><sub>op</sub>, <i>R</i><sub>time</sub></td></tr></table>
              <div class="eqs" style="text-align:center;margin-top:6px"><i>R</i>(<i>s</i>) = Σ<sub><i>k</i></sub> <i>W<sub>k</sub></i> <i>R<sub>k</sub></i>(<i>s</i>)</div></div>
            <div class="blk"><div class="sh"><span class="k">E4.2</span>Solucionador</div>
              <div class="eqs" style="font-size:20px;text-align:center"><i>V</i>(<i>s</i>) = max<sub><i>a</i> ∈ <i>A</i><sub>ens</sub>(<i>s</i>)</sub> [ <i>R</i>(<i>s</i>, <i>a</i>) + <i>γ</i> Σ<sub><i>s′</i></sub> <i>P</i>(<i>s′</i> | <i>s</i>, <i>a</i>) <i>V</i>(<i>s′</i>) ]</div>
              <div class="t" style="text-align:center">iteración de valores (MDP) · búsqueda en árbol de Monte Carlo (POMDP)</div>
              <div class="cpc1">máx. solo sobre <i>A</i><sub>ens</sub>(<i>s</i>), <b>la capacidad precede a la elección</b></div></div>
            <div class="po">Política <i>π</i></div>
          </div></div>

        <div class="outc" data-step="5" style="left:110px;top:660px;width:1340px;height:176px">
          <div class="o1"><div class="ot">Una secuencia de maniobras</div><div class="eqs big"><i>π</i>(<i>s</i><sub>0</sub>) = <i>A</i><sub>1</sub> → <i>A</i><sub>2</sub> → <i>A</i><sub>3</sub></div><div class="t">aquí mantener carril → cambio a la izquierda → cambio a la derecha</div></div>
          <img src="${F}arch_pol.jpg" alt="Secuencia KL, LCL, LCR" style="width:540px;border-radius:8px">
          <div class="o3"><b>Solo se ejecuta <i>A</i><sub>1</sub></b><div class="t">luego el plan se reconstruye desde el nuevo estado (horizonte deslizante)</div></div></div>

        <svg class="wires" viewBox="0 0 1792 852" aria-hidden="true">
          <defs><marker id="arB-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#063669"/></marker>
          <marker id="arB-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a8237e"/></marker></defs>
          <g transform="translate(-118 0)">
            <g data-step="5"><path class="w am" d="M290 535 L470 490 L640 522 L724 522"/></g>
            <g class="after" data-step="1"><path class="w" d="M124 535 H258" marker-end="url(#arB-n)"/>
              <g class="nd"><circle cx="290" cy="535" r="28"/><text class="nt" x="290" y="537">s₀</text></g></g>
            <g data-step="2">
              <path class="w" d="M380 384 V340" marker-end="url(#arB-n)"/>
              <path class="w" d="M640 338 V382" marker-end="url(#arB-n)"/>
              <path class="w" d="M317 528 L444 497" marker-end="url(#arB-n)"/>
              <path class="w" d="M316 546 L444 581" marker-end="url(#arB-n)"/>
              <path class="w bad" d="M300 562 L321 603"/><text class="xx" x="325" y="613">✕</text>
              <text class="el" x="366" y="503">KL</text><text class="el" x="384" y="586">LCL</text><text class="el bad" x="250" y="606">LCR</text>
            </g>
            <g data-step="3">
              <path class="w" d="M780 470 H874" marker-end="url(#arB-n)"/>
              <path class="w" d="M878 590 H784" marker-end="url(#arB-n)"/>
              <path class="w" d="M492 486 L616 472" marker-end="url(#arB-n)"/>
              <path class="w" d="M491 497 L617 517" marker-end="url(#arB-n)"/>
              <path class="w" d="M492 588 L616 584" marker-end="url(#arB-n)"/>
              <path class="w bad" d="M486 603 L540 613"/><text class="xx" x="546" y="620">✕</text>
              <text class="el" x="546" y="471">KL</text><text class="el" x="530" y="530">LCL</text><text class="el" x="546" y="580">KL</text>
              <g class="nd p"><circle cx="470" cy="490" r="22"/><text class="nt" x="470" y="492">s₁</text></g>
              <g class="nd p"><circle cx="470" cy="588" r="22"/><text class="nt" x="470" y="590">s₂</text></g>
              <g class="nd p"><circle cx="640" cy="470" r="20"/><text class="nt sm" x="640" y="472">s₃</text></g>
              <g class="nd p"><circle cx="640" cy="522" r="20"/><text class="nt sm" x="640" y="524">s₄</text></g>
              <g class="nd p"><circle cx="640" cy="584" r="20"/><text class="nt sm" x="640" y="586">s₅</text></g>
              <text class="dots" x="700" y="476">…</text><text class="dots" x="700" y="590">…</text>
              <text class="dl" x="290" y="446">profundidad 0</text><text class="dl" x="470" y="446">profundidad 1</text><text class="dl" x="640" y="446">profundidad 2</text><text class="dl" x="738" y="446">… <tspan font-style="italic" font-family="Cambria Math, serif">H</tspan></text>
              <text class="el bad" x="672" y="616" style="font-size:13px">✕ no garantizada</text>
            </g>
            <g data-step="5">
              <circle class="ring" cx="470" cy="490" r="27"/><circle class="ring" cx="640" cy="522" r="25"/>
              <text class="el am" x="680" y="514">LCR</text>
            </g>
          </g>
          <g data-step="4">
            <path class="w mg" d="M662 410 H712 V214 H754" marker-end="url(#arB-m)"/>
            <path class="w mg" d="M1160 214 H1204" marker-end="url(#arB-m)"/>
            <path class="w" d="M1250 74 V126" marker-end="url(#arB-n)"/>
          </g>
          <g data-step="5">
            <path class="w" d="M1330 626 V656" marker-end="url(#arB-n)"/>
            <path class="w" d="M1450 748 H1782" marker-end="url(#arB-n)"/>
          </g>
        </svg>
        <div class="sig after" data-step="1" style="left:14px;top:498px"><i>s</i><sub>0</sub> / <i>b</i><sub>0</sub></div>
        <div class="sig t after" data-step="1" style="left:14px;top:546px">desde C</div>
        <div class="sig" data-step="2" style="left:104px;top:349px;width:150px;text-align:right">Consulta con el estado <i>s<sub>i</sub></i></div>
        <div class="sig" data-step="2" style="left:532px;top:347px"><i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div>
        <div class="sig" data-step="3" style="left:668px;top:440px"><i>s<sub>i</sub></i>, <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div>
        <div class="sig" data-step="3" style="left:672px;top:597px">(<i>s<sub>i</sub></i>, <i>a</i>, <i>s′</i>)</div>
        <div class="sig" data-step="4" style="left:1262px;top:84px">Plan de ruta <i>𝓡</i> desde D</div>
        <div class="sig" data-step="5" style="left:1342px;top:630px">política <i>π</i></div>
        <div class="sig" data-step="5" style="left:1490px;top:714px"><i>a<sub>t</sub></i> = (<i>m<sub>t</sub></i>, <i>θ<sub>t</sub></i>)</div>
        <div class="sig t" data-step="5" style="left:1470px;top:758px;line-height:1.2">acción actual, hacia el<br>selector de funciones ADAS (F1)</div>
        </div>
      </div>`;
  // the architecture in its final state (all steps shown), for the later zoom and recap slides
  let archN = 0;
  const REQ = `<i>R</i>(<i>s</i>) = <span class="grp sf"><span><i>W</i><sub>collision</sub><i>R</i><sub>collision</sub> + <i>W</i><sub>risk</sub><i>R</i><sub>risk</sub></span><span class="lab">seguridad</span></span> + <span class="grp lg"><span><i>W</i><sub>legal</sub><i>R</i><sub>legal</sub></span><span class="lab">legal</span></span> + <span class="grp pr"><span><i>W</i><sub>speed</sub><i>R</i><sub>speed</sub></span><span class="lab">progreso</span></span> + <span class="grp rt"><span><i>W</i><sub>route</sub><i>R</i><sub>route</sub></span><span class="lab">ruta</span></span> + <span class="grp op"><span><span class="tm top"><i>W</i><sub>op</sub><i>R</i><sub>op</sub></span> + <span class="tm ttime"><i>W</i><sub>time</sub><i>R</i><sub>time</sub></span></span><span class="lab">operatividad</span></span>`;
const reqStrip = (f) => `<div class="card eqbox reqs f-${f}"><div class="eq">${REQ}</div></div>`;
const archFinal = (over = "") => { const n = ++archN; return ARCH
    .replace('class="ar zm" data-dim="6"', 'class="ar zm dim"')
    .replace('class="ov" data-dim="1"', 'class="ov dim"')
    .replace(/ data-step="\d+"/g, "")
    .replace(/ data-until="1"/g, ' style="display:none"')
    .replace(/(id="|#)ar([A-Z])-([a-z])/g, `$1ar$2-$3${n}`)
    .replace(/<\/div>\s*$/, over + "</div>"); };
  // RSS schematic: start positions, travel during response and braking, final positions (ghosts)
  const rssFig = (adapt) => {
    const car = (x, c, g) => `<rect x="${x}" y="87" width="60" height="26" rx="7" fill="${g ? "none" : c}" stroke="${c}" stroke-width="3"${g ? ' stroke-dasharray="6 4" opacity="0.8"' : ""}/>`;
    const bar = (x1, x2, y, c, t) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="20" rx="4" fill="${c}"/><text x="${(x1 + x2) / 2}" y="${y + 15}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${t}</text>`;
    const brk = (x1, x2, y, t) => `<path d="M${x1} ${y - 7}V${y + 7}M${x2} ${y - 7}V${y + 7}M${x1} ${y}H${x2}" stroke="#063669" stroke-width="2.5" fill="none"/><text x="${(x1 + x2) / 2}" y="${y + 26}" text-anchor="middle" font-size="19" fill="#063669">${t}</text>`;
    const rG = adapt ? 410 : 432, fG = adapt ? 560 : 500;
    return `<svg viewBox="0 0 640 222" style="width:100%;height:auto;display:block;font-family:Montserrat,sans-serif" aria-hidden="true">
      <rect x="0" y="70" width="640" height="60" fill="#e6ebf1" rx="6"/>
      ${bar(310, fG + 60, 22, "#7d8a9c", adapt ? "delantero desacelera a <tspan font-style='italic'>R v</tspan><tspan font-size='11' font-style='italic'>f</tspan>" : "delantero frena, <tspan font-style='italic'>b</tspan><tspan font-size='11'>max</tspan>, hasta parar")}
      ${car(20, "#063669")}${car(250, "#7d8a9c")}${car(rG, "#063669", 1)}${car(fG, "#7d8a9c", 1)}
      <text x="50" y="62" text-anchor="middle" font-size="19" font-style="italic" fill="#063669">v<tspan font-size="13" dy="4">r</tspan></text>
      <text x="280" y="62" text-anchor="middle" font-size="19" font-style="italic" fill="#4a5668">v<tspan font-size="13" dy="4">f</tspan></text>
      ${bar(80, 152, 144, "#f2a900", "ρ")}${bar(152, rG + 60, 144, "#063669", adapt ? "frena, <tspan font-style='italic'>b</tspan><tspan font-size='11'>min</tspan>, hasta <tspan font-style='italic'>R v</tspan><tspan font-size='11' font-style='italic'>f</tspan>" : "frena, <tspan font-style='italic'>b</tspan><tspan font-size='11'>min</tspan>")}
      ${brk(80, 250, 186, adapt ? "<tspan font-style='italic'>d</tspan><tspan font-size='13' dy='4'>req</tspan>" : "<tspan font-style='italic'>d</tspan><tspan font-size='13' dy='4'>min</tspan><tspan font-size='13' dy='-12'>RSS</tspan>")}
      ${adapt ? brk(rG + 60, fG, 186, "<tspan font-style='italic'>T</tspan><tspan font-size='13' dy='4'>IV</tspan><tspan dy='-4' font-style='italic'> R v</tspan><tspan font-size='13' dy='4' font-style='italic'>f</tspan>") : `<text x="${(rG + 60 + fG) / 2}" y="212" text-anchor="middle" font-size="16" fill="#1e8a3c" font-weight="700">sin colisión</text>`}
    </svg>`; };
  const fig = (src, alt, h) => `<div class="fig" style="${h ? `height:${h}px` : "flex:1 1 0"}"><img src="${F}${src}" alt="${alt}"></div>`;
  const go = (id, text) => `<a class="go" data-go="${id}" href="#/${id}">${text}</a>`;
  const Uens = (s = "S") => `<i>U</i><sub>ens</sub>(<i>${s}</i>)`;
  const Aens = (s = "s") => `<i>A</i><sub>ens</sub>(<i>${s}</i>)`;
  // in-text citation, as in an article: talk.js writes its number, [n]
  const R = (...k) => `<cite class="cref" data-k="${k.join(",")}"></cite>`;

  // references, IEEE style, from the manuscript's bibliography: [foot of a slide, full reference]
  const BIB = {
    "11097482": ["R. Cardenas et al., “ODD-Based Long-Term Decision-Making for Intelligent Vehicles,” in <i>IEEE Intelligent Vehicles Symposium (IV)</i>, 2025.", "R. Cardenas, L. Adouane, C. Zinoune, and M.-A. Benloucif, “ODD-Based Long-Term Decision-Making for Intelligent Vehicles,” in <i>Proc. IEEE Intelligent Vehicles Symposium (IV)</i>, Cluj-Napoca, Romania, 2025, pp. 1215–1221."],
    "AVSC2021BehavioralCompetencies": ["AVSC, <i>Evaluation of behavioral competencies for ADS-DVs</i>, Best Practice AVSC00008202111, 2021.", "Automated Vehicle Safety Consortium, <i>AVSC Best Practice for Evaluation of Behavioral Competencies for Automated Driving System Dedicated Vehicles (ADS-DVs)</i>, SAE Industry Technologies Consortia, Best Practice AVSC00008202111, 2021."],
    "CARDENAS2025162": ["R. Cardenas et al., “Assessing the Decisional Capability for an ODD-Compliant Automatic Lane Change System via Sense-Think-Act Paradigm,” in <i>12th IFAC Symposium on Intelligent Autonomous Vehicles (IAV)</i>, 2025.", "R. Cardenas, L. Adouane, C. Zinoune, and M.-A. Benloucif, “Assessing the Decisional Capability for an ODD-Compliant Automatic Lane Change System via Sense-Think-Act Paradigm,” in <i>12th IFAC Symposium on Intelligent Autonomous Vehicles (IAV 2025)</i>, Phoenix, AZ, USA, <i>IFAC-PapersOnLine</i>, vol. 59, no. 3, pp. 162–167, 2025."],
    "Farah2021Awareness": ["H. Farah et al., “An Empirical Analysis to Assess the Operational Design Domain of Lane Keeping System Equipped Vehicles Combining Objective and Subjective Risk Measures,” <i>IEEE T-ITS</i>, 2021.", "H. Farah et al., “An Empirical Analysis to Assess the Operational Design Domain of Lane Keeping System Equipped Vehicles Combining Objective and Subjective Risk Measures,” <i>IEEE Transactions on Intelligent Transportation Systems</i>, vol. 22, no. 5, pp. 2589–2598, 2021."],
    "WANG2021surrogate": ["C. Wang et al., “A review of surrogate safety measures and their applications in connected and automated vehicles safety modeling,” <i>Accid. Anal. Prev.</i>, 2021.", "C. Wang, Y. Xie, H. Huang, and P. Liu, “A review of surrogate safety measures and their applications in connected and automated vehicles safety modeling,” <i>Accident Analysis & Prevention</i>, vol. 157, Art. no. 106157, 2021."],
    "alshiekh2018shielding": ["M. Alshiekh et al., “Safe Reinforcement Learning via Shielding,” <i>AAAI</i>, 2018.", "M. Alshiekh, R. Bloem, R. Ehlers, B. Könighofer, S. Niekum, and U. Topcu, “Safe Reinforcement Learning via Shielding,” in <i>Proc. AAAI Conference on Artificial Intelligence</i>, 2018, pp. 2669–2678."],
    "armand2014ontology": ["A. Armand et al., “Ontology-based context awareness for driving assistance systems,” <i>IEEE IV</i>, 2014.", "A. Armand, D. Filliat, and J. Ibañez-Guzman, “Ontology-based context awareness for driving assistance systems,” in <i>Proc. IEEE Intelligent Vehicles Symposium</i>, 2014, pp. 227–233."],
    "auer2002finite": ["P. Auer et al., “Finite-time Analysis of the Multiarmed Bandit Problem,” <i>Mach. Learn.</i>, 2002.", "P. Auer, N. Cesa-Bianchi, and P. Fischer, “Finite-time Analysis of the Multiarmed Bandit Problem,” <i>Machine Learning</i>, vol. 47, pp. 235–256, 2002."],
    "avizienis2004taxonomy": ["A. Avizienis et al., “Basic concepts and taxonomy of dependable and secure computing,” <i>IEEE TDSC</i>, 2004.", "A. Avizienis, J.-C. Laprie, B. Randell, and C. Landwehr, “Basic concepts and taxonomy of dependable and secure computing,” <i>IEEE Transactions on Dependable and Secure Computing</i>, vol. 1, no. 1, pp. 11–33, 2004."],
    "bellman1957MDP": ["R. Bellman, “A markovian decision process,” <i>J. Math. Mech.</i>, 1957.", "R. Bellman, “A markovian decision process,” <i>Journal of Mathematics and Mechanics</i>, vol. 6, no. 5, pp. 679–684, 1957."],
    "bellman1957dynamic": ["R. Bellman, <i>Dynamic Programming</i>. Princeton University Press, 1957.", "R. Bellman, <i>Dynamic Programming</i>. Princeton University Press, 1957."],
    "bussemaker2014SensingRF": ["K. J. Bussemaker, “Sensing requirements for an automated vehicle for highway and rural environments,” Master's thesis, TU Delft, 2014.", "K. J. Bussemaker, “Sensing requirements for an automated vehicle for highway and rural environments,” Master's thesis, TU Delft, 2014."],
    "cardenas2025context_aware": ["R. Cardenas et al., “Context-Aware and Reliable Long-Term Decision-Making for Safe Intelligent Vehicles: A Survey,” <i>IEEE T-IV</i>, 2025.", "R. Cardenas, L. Adouane, C. Zinoune, and M.-A. Benloucif, “Context-Aware and Reliable Long-Term Decision-Making for Safe Intelligent Vehicles: A Survey,” <i>IEEE Transactions on Intelligent Vehicles</i>, vol. 10, no. 12, pp. 5288–5307, 2025."],
    "charmet2024monitoring": ["T. Charmet et al., “Operational Design Domain Monitoring with Uncertain Measurements,” <i>IEEE ITSC</i>, 2024.", "T. Charmet, V. Cherfaoui, J. Ibañez-Guzman, and A. Armand, “Operational Design Domain Monitoring with Uncertain Measurements,” in <i>Proc. IEEE 27th International Conference on Intelligent Transportation Systems (ITSC)</i>, 2024, pp. 1023–1030."],
    "chen2025intention": ["Y. Chen et al., “Intention-Guided Heuristic Partially Observable Monte Carlo Planning for Off-Ramp Decision-Making of Autonomous Vehicles,” <i>IEEE T-ITS</i>, 2025.", "Y. Chen, G. Yan, H. Yu, and J. Xi, “Intention-Guided Heuristic Partially Observable Monte Carlo Planning for Off-Ramp Decision-Making of Autonomous Vehicles,” <i>IEEE Transactions on Intelligent Transportation Systems</i>, vol. 26, no. 7, pp. 10834–10849, 2025."],
    "colwell_automated_2018": ["I. Colwell et al., “An Automated Vehicle Safety Concept Based on Runtime Restriction of the Operational Design Domain,” <i>IEEE IV</i>, 2018.", "I. Colwell, B. Phan, S. Saleem, R. Salay, and K. Czarnecki, “An Automated Vehicle Safety Concept Based on Runtime Restriction of the Operational Design Domain,” in <i>Proc. IEEE Intelligent Vehicles Symposium (IV)</i>, 2018, pp. 1910–1917."],
    "czarnecki2018operational": ["K. Czarnecki, “Operational Design Domain for Automated Driving Systems: Taxonomy of Basic Terms,” <i>WISE Lab, Univ. of Waterloo</i>, 2018.", "K. Czarnecki, “Operational Design Domain for Automated Driving Systems: Taxonomy of Basic Terms,” <i>Waterloo Intelligent Systems Engineering (WISE) Lab, University of Waterloo, Canada</i>, 2018."],
    "donges2015behaviormodels": ["E. Donges, “Driver Behavior Models,” in <i>Handbook of Driver Assistance Systems</i>, 2014.", "E. Donges, “Driver Behavior Models,” in <i>Handbook of Driver Assistance Systems: Basic Information, Components and Systems for Active Safety and Comfort</i>. Springer International Publishing, 2014, pp. 1–12."],
    "fail2022Stolte": ["T. Stolte et al., “Taxonomy to Unify Fault Tolerance Regimes for Automotive Systems: Defining Fail-Operational, Fail-Degraded, and Fail-Safe,” <i>IEEE T-IV</i>, 2022.", "T. Stolte et al., “Taxonomy to Unify Fault Tolerance Regimes for Automotive Systems: Defining Fail-Operational, Fail-Degraded, and Fail-Safe,” <i>IEEE Transactions on Intelligent Vehicles</i>, vol. 7, no. 2, pp. 251–262, 2022."],
    "fiedler2022hybrid": ["J. Fiedler et al., “A Hybrid Tactical Decision-Making Approach in Automated Driving Combining Knowledge-Based Systems and Reinforcement Learning,” <i>IEEE ITSC</i>, 2022.", "J. Fiedler, M. Gerwien, and C. Knoll, “A Hybrid Tactical Decision-Making Approach in Automated Driving Combining Knowledge-Based Systems and Reinforcement Learning,” in <i>Proc. IEEE 25th ITSC</i>, 2022, pp. 3478–3483."],
    "glaser2010ttctiv": ["S. Glaser et al., “Maneuver-Based Trajectory Planning for Highly Autonomous Vehicles on Real Road With Traffic and Driver Interaction,” <i>IEEE T-ITS</i>, 2010.", "S. Glaser, B. Vanholme, S. Mammar, D. Gruyer, and L. Nouvelière, “Maneuver-Based Trajectory Planning for Highly Autonomous Vehicles on Real Road With Traffic and Driver Interaction,” <i>IEEE Transactions on Intelligent Transportation Systems</i>, vol. 11, no. 3, pp. 589–606, 2010."],
    "hang2021gametheoric": ["P. Hang et al., “Human-Like Decision Making for Autonomous Driving: A Noncooperative Game Theoretic Approach,” <i>IEEE T-ITS</i>, 2021.", "P. Hang, C. Lv, Y. Xing, C. Huang, and Z. Hu, “Human-Like Decision Making for Autonomous Driving: A Noncooperative Game Theoretic Approach,” <i>IEEE T-ITS</i>, vol. 22, no. 4, pp. 2076–2087, 2021."],
    "hasuo2022rss": ["I. Hasuo, “Responsibility-Sensitive Safety: an Introduction with an Eye to Logical Foundations and Formalization,” <i>arXiv</i>, 2022.", "I. Hasuo, “Responsibility-Sensitive Safety: an Introduction with an Eye to Logical Foundations and Formalization,” <i>arXiv preprint</i>, 2022."],
    "hoel2019combiningdeep": ["C. Hoel et al., “Combining Planning and Deep Reinforcement Learning in Tactical Decision Making for Autonomous Driving,” <i>IEEE T-IV</i>, 2020.", "C. Hoel, K. Driggs-Campbell, K. Wolff, L. Laine, and M. J. Kochenderfer, “Combining Planning and Deep Reinforcement Learning in Tactical Decision Making for Autonomous Driving,” <i>IEEE Transactions on Intelligent Vehicles</i>, vol. 5, no. 2, pp. 294–305, 2020."],
    "hubmann2018uncertainty": ["C. Hubmann et al., “Automated Driving in Uncertain Environments: Planning With Interaction and Uncertain Maneuver Prediction,” <i>IEEE T-IV</i>, 2018.", "C. Hubmann, J. Schulz, M. Becker, D. Althoff, and C. Stiller, “Automated Driving in Uncertain Environments: Planning With Interaction and Uncertain Maneuver Prediction,” <i>IEEE Transactions on Intelligent Vehicles</i>, vol. 3, no. 1, pp. 5–17, 2018."],
    "hullermeier2021aleatoric": ["E. Hüllermeier and W. Waegeman, “Aleatoric and epistemic uncertainty in machine learning: an introduction to concepts and methods,” <i>Mach. Learn.</i>, 2021.", "E. Hüllermeier and W. Waegeman, “Aleatoric and epistemic uncertainty in machine learning: an introduction to concepts and methods,” <i>Machine Learning</i>, vol. 110, pp. 457–506, 2021."],
    "ipgCarMaker": ["IPG Automotive, “CarMaker 13.0.1,” 2024.", "IPG Automotive, “CarMaker 13.0.1,” 2024."],
    "iso2018iso26262": ["ISO, <i>ISO 26262</i>, 2018.", "ISO, <i>Road Vehicles—Functional Safety</i>, ISO 26262, 2018."],
    "iso2020iso4804": ["ISO, <i>ISO/TR 4804</i>, 2020.", "ISO, <i>Road vehicles — Safety and cybersecurity for automated driving systems — Design, verification and validation</i>, ISO/TR 4804, 2020."],
    "iso2023iso34503": ["ISO, <i>ISO 34503</i>, 2023.", "ISO, <i>Road Vehicles—Test Scenarios for Automated Driving Systems—Specification for Operational Design Domain</i>, ISO 34503, 2023."],
    "jatzkowski2021knowledge": ["I. Jatzkowski et al., “A Knowledge-based Approach for the Automatic Construction of Skill Graphs for Online Monitoring,” <i>IEEE IV</i>, 2021.", "I. Jatzkowski, T. Menzel, A. Bock, and M. Maurer, “A Knowledge-based Approach for the Automatic Construction of Skill Graphs for Online Monitoring,” in <i>Proc. IEEE Intelligent Vehicles Symposium (IV)</i>, 2021, pp. 142–149."],
    "krajewski2018highd": ["R. Krajewski et al., “The highD Dataset: A Drone Dataset of Naturalistic Vehicle Trajectories on German Highways for Validation of Highly Automated Driving Systems,” <i>IEEE ITSC</i>, 2018.", "R. Krajewski, J. Bock, L. Kloeker, and L. Eckstein, “The highD Dataset: A Drone Dataset of Naturalistic Vehicle Trajectories on German Highways for Validation of Highly Automated Driving Systems,” in <i>Proc. IEEE International Conference on Intelligent Transportation Systems (ITSC)</i>, 2018, pp. 2118–2125."],
    "krasowski2020safe": ["H. Krasowski et al., “Safe Reinforcement Learning for Autonomous Lane Changing Using Set-Based Prediction,” <i>IEEE ITSC</i>, 2020.", "H. Krasowski, X. Wang, and M. Althoff, “Safe Reinforcement Learning for Autonomous Lane Changing Using Set-Based Prediction,” in <i>Proc. IEEE International Conference on Intelligent Transportation Systems (ITSC)</i>, 2020, pp. 1–7."],
    "kuehn2017takeover": ["M. Kuehn et al., “Takeover Times in Highly Automated Driving (Level 3),” <i>ESV</i>, 2017.", "M. Kuehn, T. Vogelpohl, and M. Vollrath, “Takeover Times in Highly Automated Driving (Level 3),” in <i>Proc. 25th International Technical Conference on the Enhanced Safety of Vehicles (ESV)</i>, 2017."],
    "kuhn2021introspective": ["C. Kuhn et al., “Introspective Failure Prediction for Autonomous Driving Using Late Fusion of State and Camera Information,” <i>IEEE T-ITS</i>, 2021.", "C. Kuhn, M. Hofbauer, G. Petrovic, and E. Steinbach, “Introspective Failure Prediction for Autonomous Driving Using Late Fusion of State and Camera Information,” <i>IEEE Transactions on Intelligent Transportation Systems</i>, vol. 22, 2021."],
    "mercedes2019drivepilot": ["Mercedes-Benz, “Introducing DRIVE PILOT: An Automated Driving System for the Highway,” 2023.", "Mercedes-Benz, “Introducing DRIVE PILOT: An Automated Driving System for the Highway,” Voluntary Safety Self-Assessment, 2023. [Online]. Available: group.mercedes-benz.com"],
    "michon1985critical": ["J. A. Michon, “A Critical View of Driver Behavior Models: What Do We Know, What Should We Do?,” in <i>Human Behavior and Traffic Safety</i>, 1985.", "J. A. Michon, “A Critical View of Driver Behavior Models: What Do We Know, What Should We Do?,” in <i>Human Behavior and Traffic Safety</i>. Springer US, 1985, pp. 485–524."],
    "murphy2012machine": ["K. P. Murphy, <i>Machine Learning: A Probabilistic Perspective</i>. MIT Press, 2012.", "K. P. Murphy, <i>Machine Learning: A Probabilistic Perspective</i>. MIT Press, 2012."],
    "yang2021humanlike": ["J. Yang et al., “Human-like Decision-Making System for Overtaking Stationary Vehicles Based on Traffic Scene Interpretation,” <i>Sensors</i>, 2021.", "J. Yang, S. Lee, W. Lim, and M. Sunwoo, “Human-like Decision-Making System for Overtaking Stationary Vehicles Based on Traffic Scene Interpretation,” <i>Sensors</i>, vol. 21, no. 20, Art. no. 6768, 2021."],
    "xu2022combinedlearning": ["C. Xu et al., “An Integrated Decision-Making Framework for Highway Autonomous Driving Using Combined Learning and Rule-Based Algorithm,” <i>IEEE T-VT</i>, 2022.", "C. Xu, W. Zhao, J. Liu, C. Wang, and C. Lv, “An Integrated Decision-Making Framework for Highway Autonomous Driving Using Combined Learning and Rule-Based Algorithm,” <i>IEEE Transactions on Vehicular Technology</i>, vol. 71, no. 4, pp. 3621–3632, 2022."],
    "Hwang2022RLhsm": ["S. Hwang et al., “Autonomous Vehicle Cut-In Algorithm for Lane-Merging Scenarios via Policy-Based Reinforcement Learning Nested Within Finite-State Machine,” <i>IEEE T-ITS</i>, 2022.", "S. Hwang, K. Lee, H. Jeon, and D. Kum, “Autonomous Vehicle Cut-In Algorithm for Lane-Merging Scenarios via Policy-Based Reinforcement Learning Nested Within Finite-State Machine,” <i>IEEE Transactions on Intelligent Transportation Systems</i>, vol. 23, no. 10, pp. 17594–17606, 2022."],
    "kamrani2020applying": ["M. Kamrani et al., “Applying Markov decision process to understand driving decisions using basic safety messages data,” <i>Transp. Res. Part C</i>, 2020.", "M. Kamrani, A. R. Srinivasan, S. Chakraborty, and A. J. Khattak, “Applying Markov decision process to understand driving decisions using basic safety messages data,” <i>Transportation Research Part C: Emerging Technologies</i>, vol. 115, p. 102642, 2020."],
    "olsson2016BT": ["M. Olsson, “Behavior Trees for decision-making in Autonomous Driving,” Master's thesis, KTH Royal Institute of Technology, 2016.", "M. Olsson, “Behavior Trees for decision-making in Autonomous Driving,” Master's thesis, KTH Royal Institute of Technology, 2016."],
    "pior2020behaviorbased": ["P. F. Orzechowski et al., “Decision-Making for Automated Vehicles Using a Hierarchical Behavior-Based Arbitration Scheme,” <i>IEEE IV</i>, 2020.", "P. F. Orzechowski, C. Burger, and M. Lauer, “Decision-Making for Automated Vehicles Using a Hierarchical Behavior-Based Arbitration Scheme,” in <i>Proc. IEEE IV Symposium</i>, 2020, pp. 767–774."],
    "rabiee2023introspective": ["S. Rabiee and J. Biswas, “Introspective Perception for Mobile Robots,” <i>Artif. Intell.</i>, 2023.", "S. Rabiee and J. Biswas, “Introspective Perception for Mobile Robots,” <i>Artificial Intelligence</i>, vol. 324, Art. no. 103999, 2023."],
    "ref_claim_GM": ["“Look, Ma. No Pedals & No Steering Wheel! Autonomous Car Coming From GM in 2019,” <i>Forbes</i>, 2018.", "“Look, Ma. No Pedals & No Steering Wheel! Autonomous Car Coming From GM in 2019,” <i>Forbes</i>, 2018."],
    "ref_claim_Nissan": ["“Nissan Announces Unprecedented Autonomous Drive Benchmarks,” <i>Nissan Motor Co. News</i>, 2013.", "“Nissan Announces Unprecedented Autonomous Drive Benchmarks,” <i>Nissan Motor Co. News</i>, 2013."],
    "ref_claim_toyota": ["“Toyota Aims to Make Self-Driving Cars by 2020,” <i>The Wall Street Journal</i>, 2015.", "“Toyota Aims to Make Self-Driving Cars by 2020,” <i>The Wall Street Journal</i>, 2015."],
    "renault2022cta": ["F. Deca and D. Rosain-Boussiquet, “Centre technique d'Aubevoye : 40 ans d'histoire(s) et de passion automobile,” <i>Renault Group Magazine</i>, 2022.", "F. Deca and D. Rosain-Boussiquet, “Centre technique d'Aubevoye : 40 ans d'histoire(s) et de passion automobile,” <i>Renault Group Magazine</i>, 2022."],
    "reschka2015ability": ["A. Reschka et al., “Ability and skill graphs for system modeling, online monitoring, and decision support for vehicle guidance systems,” <i>IEEE IV</i>, 2015.", "A. Reschka, G. Bagschik, S. Ulbrich, M. Nolte, and M. Maurer, “Ability and skill graphs for system modeling, online monitoring, and decision support for vehicle guidance systems,” in <i>Proc. IEEE Intelligent Vehicles Symposium (IV)</i>, 2015, pp. 933–939."],
    "nhtsa2021odd": ["E. Thorn et al., “A Framework for Automated Driving System Testable Cases and Scenarios,” <i>NHTSA</i>, 2018.", "E. Thorn, S. C. Kimmel and M. Chaka, “A Framework for Automated Driving System Testable Cases and Scenarios,” <i>National Highway Traffic Safety Administration (NHTSA)</i>, DOT HS 812 623, 2018."],
    "sae2021taxonomy": ["SAE International, <i>SAE J3016</i>, 2021.", "SAE International, <i>Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles</i>, SAE Standard J3016_202104, 2021."],
    "salvi2022fuzzy": ["A. Salvi et al., “Fuzzy Interpretation of Operational Design Domains in Autonomous Driving,” <i>IEEE IV</i>, 2022.", "A. Salvi, G. Weiss, M. Trapp, F. Oboril, and C. Buerkle, “Fuzzy Interpretation of Operational Design Domains in Autonomous Driving,” in <i>Proc. IEEE Intelligent Vehicles Symposium (IV)</i>, 2022, pp. 1261–1267."],
    "schlatow2017selfawareness": ["J. Schlatow et al., “Self-awareness in autonomous automotive systems,” <i>DATE</i>, 2017.", "J. Schlatow et al., “Self-awareness in autonomous automotive systems,” in <i>Proc. Design, Automation & Test in Europe Conference & Exhibition (DATE)</i>, 2017, pp. 1050–1055."],
    "shwartz2017RSS": ["S. Shalev-Shwartz et al., “On a Formal Model of Safe and Scalable Self-driving Cars,” <i>arXiv</i>, 2017.", "S. Shalev-Shwartz, S. Shammah, and A. Shashua, “On a Formal Model of Safe and Scalable Self-driving Cars,” <i>arXiv preprint</i> arXiv:1708.06374, 2017."],
    "silver_monte-carlo_2010": ["D. Silver and J. Veness, “Monte-Carlo Planning in Large POMDPs,” <i>NeurIPS</i>, 2010.", "D. Silver and J. Veness, “Monte-Carlo Planning in Large POMDPs,” in <i>Advances in Neural Information Processing Systems</i>, 2010."],
    "sun2022operational": ["C. Sun, “Operational Design Domain Monitoring and Augmentation for Autonomous Driving,” Ph.D. dissertation, Univ. of Waterloo, 2022.", "C. Sun, “Operational Design Domain Monitoring and Augmentation for Autonomous Driving,” Ph.D. dissertation, Univ. of Waterloo, 2022."],
    "ulbrich2015pomdp": ["S. Ulbrich and M. Maurer, “Towards Tactical Lane Change Behavior Planning for Automated Vehicles,” <i>IEEE ITSC</i>, 2015.", "S. Ulbrich and M. Maurer, “Towards Tactical Lane Change Behavior Planning for Automated Vehicles,” in <i>Proc. IEEE 18th International Conference on Intelligent Transportation Systems</i>, 2015, pp. 989–995."],
    "woerter2021enhanced": ["F. Woerter et al., “Enhanced system awareness as basis for resilience of autonomous vehicles,” <i>CARS</i>, 2021.", "F. Woerter, A. Kreutz, A. Salvi, M. Dreiser, and G. Weiss, “Enhanced system awareness as basis for resilience of autonomous vehicles,” in <i>Proc. CARS 2021 6th International Workshop on Critical Automotive Applications: Robustness & Safety</i>, 2021."],
    "zhang2020efficient": ["L. Zhang et al., “Efficient Uncertainty-aware Decision-making for Automated Driving Using Guided Branching,” <i>IEEE ICRA</i>, 2020.", "L. Zhang, W. Ding, J. Chen, and S. Shen, “Efficient Uncertainty-aware Decision-making for Automated Driving Using Guided Branching,” in <i>Proc. IEEE International Conference on Robotics and Automation (ICRA)</i>, 2020, pp. 3291–3297."],
  };

  // Structure of the defense: the introduction, the fundamentals and the state of the art, the method
  // (C1 to C3, each illustrated by its animations), the validation (C4), the conclusions and perspectives.
  // The defense stands on its own: no chapter or section of the manuscript is named.
  // toc: the title shown in the agenda · ch: the contribution
  const sections = [
    { id: "intro", short: "Intro", n: 1, page: "sec-intro", kicker: "Introducción", title: "Introducción", toc: "Introducción",
      ch: "Introducción",
      thread: ["El ODD", "Monitoreado, no decidido", "El problema", "La idea", "El objetivo"],
      sub: "Si las condiciones cambian, ¿puede el vehículo seguir decidiendo con seguridad?" },
    { id: "sota", short: "Estado del arte", n: 2, page: "sec-sota", kicker: "Estado del arte", title: "Estado del arte", toc: "Estado del arte",
      ch: "Estado del arte",
      sub: "¿Cómo se decide hoy y dónde está el ODD?" },
    // ODD-aptive is the whole framework; it follows capability, then choice
    { id: "c1", short: "ODD-aptive", n: 3, page: "sec-c1", kicker: "ODD-aptive", title: "Capacidad decisional", toc: "Capacidad decisional",
      ch: "ODD-aptive", c: ["C1"],
      grp: "ODD-aptive", blk: "Capacidad", part: "Capacidad decisional",
      sub: "¿Qué es capaz de hacer el vehículo?" },
    { id: "c2", short: "ODD-MDP", n: 3, page: "sec-c2", kicker: "ODD-aptive · Toma de decisiones", title: "ODD-MDP", toc: "Toma de decisiones · ODD-MDP",
      ch: "ODD-aptive · Toma de decisiones", c: ["C2"], pubk: "11097482",
      grp: "ODD-aptive", blk: "Elección", part: "Toma de decisiones", partSub: "¿Cuál es la mejor decisión a ejecutar?",
      sub: "¿Qué secuencia de maniobras garantizadas?" },
    { id: "c3", short: "ODD-POMDP", n: 3, page: "sec-c3", kicker: "ODD-aptive · Toma de decisiones", title: "ODD-POMDP", toc: "Toma de decisiones · ODD-POMDP",
      ch: "ODD-aptive · Toma de decisiones", c: ["C3"],
      grp: "ODD-aptive", blk: "Elección", part: "Toma de decisiones", partSub: "¿Cuál es la mejor decisión a ejecutar?",
      sub: "¿Y cuando la información es incierta?" },
    { id: "concl", short: "Conclusión", n: 4, page: "sec-concl", kicker: "Conclusión", title: "Conclusiones y perspectivas", toc: "Conclusiones y perspectivas",
      ch: "Conclusión",
      sub: "Contribuciones, evidencias, limitaciones y líneas futuras" },
  ];

  const jury = [   // as on the official defense poster (Affiche, UTC doctoral school)
    ["Reviewer", "Lydie Nouvelière", "Université Jean Monnet, Télécom <span class='nw'>Saint-Étienne</span>"],
    ["Reviewer", "Fawzi Nashashibi", "Inria Paris"],
    ["Examiner", "Philippe Bonnifait", "Université de technologie de Compiègne, Heudiasyc"],
    ["Examiner", "David Filliat", "Institut Polytechnique de Paris, AMIAD"],
    ["Examiner", "Jean-Christophe Popieul", "Université Polytechnique <span class='nw'>Hauts-de-France</span>, LAMIH"],
    ["Thesis director", "Lounis Adouane", "Université de technologie de Compiègne, Heudiasyc UMR CNRS 7253"],
    ["Co-supervisor", "Clément Zinoune", "Renault Group, Ampère"],
    ["Co-supervisor", "Mohamed-Amir Benloucif", "Renault Group, Ampère"],
  ];

  const slides = [
    // ================================================================ opening
    { id: "title", type: "title", title: "Toma de decisiones fail-operational para vehículos inteligentes", time: 30,
      notes: "Buenas tardes, y gracias al CEDIM por la invitación. Este trabajo viene de mi doctorado, realizado entre Heudiasyc, en la UTC, y Ampère, de Renault Group. La pregunta que lo guía es cómo puede un vehículo seguir tomando decisiones seguras mientras sus condiciones de conducción cambian.",
      html: `<div class="cvhero"><img class="bg" src="cover.jpg" alt="Un auto en una autopista, con el árbol de sus futuros posibles dibujado en el cielo; las ramas que salen del conjunto seguro se cortan">
        <div class="shade"></div>
        <div class="txt"><div class="lbl">Seminario CEDIM</div>
        <h1>Toma de decisiones <i>fail-operational</i> para vehículos inteligentes</h1><div class="rule"></div>
        <div class="author">Dr. Rhandy Pablo Cardenas Curo</div>
        <div class="deg">Doctorado en Robótica y Control</div>
        <div class="aff">Heudiasyc, UMR CNRS 7253<br>Université de technologie de Compiègne<br>Renault Group, Ampère</div>
        <div class="date">18 de diciembre de 2026 · CEDIM</div></div>
        <div class="logos"><img class="hds" src="${F}logo_heudiasyc.png" alt="Heudiasyc"><img class="utc" src="${F}logo_utc.png" alt="Université de technologie de Compiègne"><img class="cnrs" src="${F}logo_cnrs.png" alt="CNRS"><img class="rg" src="${F}logo_renault.png" alt="Renault Group"></div></div>` },

    { id: "agenda", type: "agenda", kicker: "Estructura de la presentación", time: 40,
      title: "Agenda",
      notes: "La agenda. Después de la introducción vienen los fundamentos y el estado del arte. Luego, las tres contribuciones del método. Primero, la capacidad del vehículo; después, la elección, con un MDP y luego con un POMDP. Cada paso se ilustra con sus animaciones. La validación, en simulación y en el vehículo prototipo, llega al final, antes de las conclusiones y perspectivas. Cada línea enlaza con su parte." },

    // ================================================================ 1. introduction: the ODD, monitored but not decided, the problem, the idea and the question, the aim, the contributions
    { id: "sec-intro", type: "section", sec: "intro", dark: true, title: "Introducción", time: 10 },
    { id: "v-intro", th: "Cuando la percepción falla", type: "video", sec: "intro", time: 30,
      title: "Cuando el vehículo no percibe lo suficiente",
      notes: "Casos reales. Un robotaxi en Phoenix se encuentra con una calle inundada; avanza y retrocede, no sabe qué hacer. Otro, en Dallas, se mete al agua. Y en la niebla, la asistencia a la conducción le devuelve el control al conductor, de golpe. En todos los casos, el contexto redujo lo que el vehículo puede percibir, y el sistema no tenía un plan para eso. Esta es la pregunta de esta tesis, cómo seguir decidiendo de forma segura cuando el contexto se degrada. Fuentes, The Weather Network y Storyful, 2026; Tesla Driver, YouTube, 2019.",
      video: { src: V + "intro_visibility.mp4?v=3", parts: [[0.0, "Una calle inundada, el robotaxi avanza y retrocede, y termina en el agua"], [19.9, "En la niebla, la asistencia devuelve el control"]], end: 26.9 } },


    { id: "odd", cite: ["mercedes2019drivepilot", "sae2021taxonomy", "nhtsa2021odd"], th: "El ODD", sec: "intro", kicker: "Motivación · ¿qué es el ODD?", time: 75, steps: 2,
      title: "¿Dónde está diseñado para operar un vehículo autónomo?",
      notes: "Empecemos por los niveles de automatización de la conducción definidos por la SAE. El gran salto está entre el nivel 2 y el nivel 3. Hasta el nivel 2, el conductor supervisa y es el respaldo; a partir del nivel 3, mientras el sistema está activado, realiza toda la tarea de conducción y la responsabilidad pasa al sistema, que debe conocer sus propios límites. Mercedes-Benz Drive Pilot es el primer sistema de nivel 3 aprobado en Europa. Para decir dónde puede circular, Mercedes describe una escena de conducción con cinco condiciones, una autopista con marcas viales, tráfico denso, una ruta cubierta por el mapa HD y un clima adecuado. (1) Esta descripción tiene un nombre, el dominio de diseño operacional, el ODD, por sus siglas en inglés, Operational Design Domain. La norma SAE J3016 lo define como las condiciones de operación bajo las cuales un sistema de automatización de la conducción, o una función de este, está específicamente diseñado para funcionar. El diseñador conoce el desempeño del sistema y establece los contextos en los que funciona de forma correcta y segura; fuera del ODD, el sistema está más allá de sus límites. (2) ¿Cómo se describe en general? Como una taxonomía. Aquí, la propuesta por la NHTSA, seis dimensiones principales, cada una desglosada en subatributos. Infraestructura física, es decir tipos de vía, como autopistas con separador central o calles urbanas, superficies de la vía, bordes como marcas viales o barreras, y geometría, como curvas y pendientes. Restricciones operacionales, es decir límites de velocidad y condiciones de tráfico. Objetos, es decir señalización, otros usuarios de la vía como vehículos, peatones y ciclistas, y obstáculos que no son usuarios de la vía. Conectividad, es decir comunicación vehículo a vehículo, información de densidad del tráfico, gestión remota de flotas, sensores de infraestructura. Condiciones ambientales, es decir el clima, como lluvia, nieve o niebla, el estado de la vía causado por el clima, el material particulado, y la iluminación, como la noche o el deslumbramiento solar. Zonas, es decir geocercas, zonas de gestión del tráfico, zonas escolares o de obras, regiones o estados, y zonas de interferencia como los túneles. Definirlo ya es una tarea exigente. Pero, una vez definido, surge la pregunta. El contexto cambia todo el tiempo, entonces ¿cómo decide el vehículo con respecto a él?",
      html: `<div class="row grow">
        <div class="card col" style="flex:1.15 1 0;gap:12px">
          <div class="saestrip" aria-label="Niveles SAE de automatización de la conducción; desde el nivel 3, el sistema es el respaldo">
            <div class="grp drv"><div class="lv">L0</div><div class="lv">L1</div><div class="lv">L2</div><div class="who">Respaldo del conductor</div></div>
            <div class="step" aria-hidden="true"></div>
            <div class="grp sys"><div class="lv on">L3</div><div class="lv">L4</div><div class="lv">L5</div><div class="who">Respaldo del sistema</div></div>
          </div>
          <img src="${F}odd_mercedes.jpg" alt="ODD de Mercedes-Benz Drive Pilot representado como una escena de conducción" style="width:100%;flex:1;min-height:0;object-fit:contain;border-radius:10px">
          <p style="margin:0;text-align:center;font-size:26px"><b>Mercedes-Benz Drive Pilot</b>, el primer nivel 3 aprobado en Europa ${R("mercedes2019drivepilot")}</p></div>
        <div class="col grow" style="flex:1 1 0;gap:22px;justify-content:center">
          <div class="card navy" data-step="1" style="padding:30px 38px"><h3 style="margin:0 0 16px;font-size:36px;white-space:nowrap">Dominio de diseño operacional (ODD)</h3>
            <div class="quote" style="font-size:30px;color:#fff;line-height:1.35">“Condiciones de operación bajo las cuales un sistema de automatización de la conducción, o una función de este, está <b style="color:var(--amber)">específicamente diseñado para funcionar</b>,</div>
            <div style="font-size:21px;line-height:1.45;color:#c7d3e3;margin-top:10px;font-style:italic">incluidas, entre otras, restricciones ambientales, geográficas y de hora del día, y/o la presencia o ausencia requerida de ciertas características del tráfico o de la vía.”</div>
            <p class="xs" style="margin:12px 0 0;opacity:.8">SAE J3016, traducción libre ${R("sae2021taxonomy")}</p></div>
          <div class="card" data-step="2"><h4>Descrito como una taxonomía</h4><div class="oddtax">
              <div><b>Infraestructura física</b></div><div><b>Restricciones operacionales</b></div><div><b>Objetos</b></div>
              <div><b>Conectividad</b></div><div><b>Condiciones ambientales</b></div><div><b>Zonas</b></div>
            </div><p class="xs mute" style="margin:10px 0 0">NHTSA ${R("nhtsa2021odd")}</p></div>
        </div></div>` },

    { id: "context", cite: ["cardenas2025context_aware", "charmet2024monitoring"], th: "Monitoreado, no decidido", sec: "intro", kicker: "Motivación · cómo se usa hoy el ODD", time: 75, steps: 4,
      title: "El ODD está definido, pero el dominio operacional evoluciona",
      notes: "El ODD ya está definido, aunque sea una tarea exigente. La dificultad es que el contexto no se queda fijo. A lo largo de una misma ruta, el contexto cambia constantemente. Una salida de autopista, obras, marcas viales ausentes, un túnel, un embotellamiento, una curva, lluvia prevista más adelante. El ODD, fijado en el diseño, no cambia. Lo que cambia es el dominio operacional, el OD, es decir las condiciones que el vehículo enfrenta realmente, una instancia dentro del espacio del ODD. Esto es lo que llamaremos OD en el resto de la presentación. Mantenerse en el ODD significa mantener el OD dentro de él, ahora y en la ruta que viene. (1) Hoy, el ODD sobre todo se monitorea, por ejemplo estimando el tiempo que queda antes de salir de él, con verificaciones aisladas de condiciones y márgenes, pero rara vez entra en el propio proceso de decisión. Las decisiones se toman sin verificar que el vehículo podrá gestionarlas, y el límite se detecta una vez cruzado, con una desactivación abrupta, una parada de emergencia o, en una flota, un servicio suspendido. (2) Lo que se necesita es anticipar las estrategias de respaldo, antes de que el contexto se degrade. (3) Existen dos estrategias de respaldo. Una maniobra de riesgo mínimo, en la que el propio sistema detiene el vehículo, en su carril o en la berma; o una retoma del control, en la que el humano vuelve a tomar el mando. (4) Este trabajo garantiza la primera, una maniobra de riesgo mínimo que se mantiene alcanzable a lo largo de la ruta.",
      html: `<div class="row grow" style="gap:24px">
        <div class="card col" style="flex:0 0 600px;padding:20px 24px"><h4>Una ruta, un dominio operacional que evoluciona ${R("cardenas2025context_aware")}</h4>${fig("context_changes.png", "Target route with context changes: highway exit, road works, missing lane markings, tunnel, traffic jam, curved road, expected rain")}</div>
        <div class="col grow" style="justify-content:center;gap:16px;min-width:0">
          <div class="card accent tight"><h3 style="margin:0">Dominio operacional (OD), las condiciones actuales</h3><p style="margin:6px 0 0">Una instancia dentro del ODD, que evoluciona a lo largo de todo el itinerario</p></div>
          <div class="card bad tight" data-step="1"><h3 style="margin:0">Hoy · monitorear y luego reaccionar ${R("charmet2024monitoring")}</h3></div>
          <div class="card ok tight fbneed" data-step="2"><h3 style="margin:0">Lo necesario · anticipar las estrategias de respaldo</h3></div>
          <div class="fbs" data-step="3">
            <div class="fbo mrm" data-dim="4"><span class="fba">⬇</span><div class="fbv"><video src="${V}fb_mrm_anim.mp4?v=2" autoplay muted loop playsinline></video></div><p><b>Maniobra de riesgo mínimo (MRM)</b></p><span class="pill ok fbp">Considerada en este trabajo</span></div>
            <div class="fbo tko" data-dim="4"><span class="fba">⬇</span><div class="fbv"><video src="${V}fb_takeover_real.mp4" autoplay muted loop playsinline></video><span class="fbsrc">Fuente · Mercedes-Benz DRIVE PILOT, Planet Car News</span></div><p><b>Retoma del control</b></p></div>
          </div>
        </div></div>` },

    { id: "v-problem-a", th: "El problema", type: "video", sec: "intro", time: 45,
      title: "Monitorear está bien, pero no basta",
      notes: "¿Por qué no basta con monitorear el ODD? Aquí la banda es el ODD, y la lluvia que viene más adelante la estrecha. El vehículo planifica sus maniobras y el monitoreo verifica cada una; es admisible en el momento en que se toma. (pausa) Pero el monitoreo solo mira un paso adelante. Sin anticipación, las opciones garantizadas disminuyen a cada paso, hasta que el vehículo llega a un estado sin ningún respaldo, aunque ninguna decisión, por sí sola, haya sido errónea.",
      // a short stop after the first step, to point at the rain ahead; then the rest in one go
      video: { src: A + "problem.mp4?v=8", parts: [[0.0, "Monitorear está bien, pero no basta"], [3.5, "Sin anticipación, no queda respaldo"]], end: 16.0 } },

    { id: "question", th: "La idea", sec: "intro", kicker: "Planteamiento del problema · nuestra idea", time: 70, steps: 1,
      title: "Del monitoreo a la decisión",
      notes: "De ahí la pregunta de investigación. ¿Cómo puede un vehículo inteligente garantizar una toma de decisiones conforme al ODD mientras su contexto operacional evoluciona continuamente? Conforme al ODD significa más que admisible al momento de elegirla. La decisión mantiene al vehículo dentro de su ODD durante toda su ejecución, y lo lleva a estados desde los cuales puede seguir operando. (1) Nuestra idea es llevar el ODD a la decisión, con un principio que guía todas las contribuciones, la capacidad precede a la elección. Primero, la capacidad, es decir qué puede hacer todavía el vehículo de forma segura, ahora y en las situaciones a las que llevan sus decisiones. Luego, la elección, es decir, solo entre esas opciones, qué maniobras y en qué orden, manteniendo una condición de riesgo mínimo al alcance.",
      html: `<div class="card navy rq" style="padding:40px 64px"><div class="quote" style="font-size:42px">¿Cómo puede un vehículo inteligente garantizar una toma de decisiones <b>conforme al ODD</b> mientras su contexto operacional <b>evoluciona continuamente</b>?</div></div>
        <div class="col grow" data-step="1" style="gap:34px;justify-content:center">
          <div class="cpch"><span>Un hilo conductor</span><b>La capacidad precede a la elección</b></div>
          <div class="cpcflow">
            <div class="card ok cpc2"><svg class="cpi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M23.5 25a8.5 8.5 0 1 1 12.6 7.4c-2.6 1.5-4.1 3.2-4.1 6.1v1.5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="47" r="3" fill="currentColor"/></svg><div><h3>1 · Capacidad</h3>
              <p>Saber lo que el vehículo es <b>capaz de hacer</b></p></div></div>
            <div class="arrow-big">→</div>
            <div class="card cpc2 cho"><svg class="cpi" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58V36M32 36L15 15M32 36l17-21" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 26V13h13M51 26V13H38" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h3>2 · Elección</h3>
              <p>Elegir la <b>mejor decisión</b> a ejecutar</p></div></div>
          </div></div>` },

    { id: "v-problem-b", th: "El objetivo", type: "video", sec: "intro", time: 40,
      title: "Toma de decisiones fail-operational",
      notes: "Lo que queremos, en cambio, es anticipar y luego decidir. El vehículo mira más lejos y evita los estados futuros que llevan a una salida del ODD. (siguiente) Esto es la toma de decisiones fail-operational. El vehículo prevé los cambios de su contexto y se adapta de forma proactiva, antes de la lluvia, en lugar de reaccionar cuando ya está ahí. Se mantiene operativo, conservando la seguridad y el confort, y mantiene un margen respecto a las fronteras del ODD. Al final del plan, varias maniobras siguen garantizadas, y la maniobra de respaldo es una de ellas, no la única salida.",
      video: { src: A + "problem.mp4?v=8", parts: [[16.0, "Anticipar y luego decidir"], [22.8, "Toma de decisiones fail-operational"]] } },

    // ================================================================ 2. fundamentals and state of the art
    { id: "sec-sota", type: "section", sec: "sota", dark: true, title: "Fundamentos y estado del arte", time: 10 },

    { id: "failop", cite: ["avizienis2004taxonomy", "iso2018iso26262", "fail2022Stolte"], sec: "sota", kicker: "Fail-operational", time: 60, steps: 2,
      title: "El fail-safe se detiene, el fail-operational sigue con menos capacidades",
      notes: "Primero, qué significa fail-operational. Mantenemos los términos en inglés, como en la norma ISO 26262. Fail-safe es seguro ante fallos, y fail-operational es operativo ante fallos. Veámoslo con un ejemplo sencillo. En una autopista a 130 km/h, el LiDAR principal pierde alcance, así que el horizonte de percepción se reduce. (1) Un sistema fail-safe alcanza una condición de riesgo mínimo. Se detiene en la berma y la misión se aborta. (2) Un sistema fail-operational actualiza sus capacidades y replanifica. Continúa a velocidad reducida, sin el cambio de carril que ya no está garantizado, mientras una maniobra de riesgo mínimo sigue siendo alcanzable.",
      html: `<div class="card row" style="gap:30px;align-items:center;padding:18px 28px">
          <img src="fig/failop_a.png" alt="El alcance del LiDAR se reduce; el alcance nominal aparece en línea discontinua" style="width:640px;border-radius:10px">
          <h3 style="margin:0">El LiDAR pierde alcance<br>¿Y ahora?</h3></div>
        <div class="g2 grow">
          <div class="card col" data-step="1" style="gap:12px"><h3 style="margin:0"><i>Fail-safe</i> ${R("avizienis2004taxonomy", "iso2018iso26262")}</h3><img src="fig/failop_e.png" alt="Fail-safe, el vehículo se detiene en la berma" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:30px"><b>Se detiene</b></p></div>
          <div class="card col ok" data-step="2" style="gap:12px"><h3 style="margin:0"><i>Fail-operational</i> ${R("fail2022Stolte")}</h3><img src="fig/failop_f.png" alt="Fail-operational, el vehículo continúa a velocidad reducida; el cambio de carril ya no está garantizado" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:30px"><b>Sigue conduciendo</b>, con menos capacidades</p></div>
        </div>` },

    { id: "levels", cite: ["michon1985critical", "donges2015behaviormodels"], sec: "sota", kicker: "Estado del arte · niveles de decisión", time: 50,
      title: "Decidimos en el nivel táctico, qué maniobra y cuándo",
      notes: "Tres niveles de decisión, según Michon. Estratégico, la ruta, en una escala de horas a minutos. Táctico, qué maniobra y cuándo, de un minuto a un segundo. Operacional, la trayectoria y su control, por debajo del segundo. Nosotros trabajamos en el nivel táctico, sobre funciones ADAS ya validadas.",
      html: `<div class="row grow" style="align-items:stretch">
        <div class="card col" style="flex:1.2 1 0;justify-content:center"><h4>Los tres niveles de Michon ${R("michon1985critical", "donges2015behaviormodels")}</h4>${fig("michon_focus.png", "Niveles de la tarea de conducción de Michon, con el nivel táctico resaltado")}</div>
        <div class="col grow" style="justify-content:center;gap:26px">
          <div class="card tight"><h3 style="margin:0;color:var(--mute)">Estratégico · la ruta</h3></div>
          <div class="card tight ok"><h3 style="margin:0">Táctico · qué maniobra, cuándo</h3></div>
          <div class="card tight"><h3 style="margin:0;color:var(--mute)">Operacional · el control</h3></div>
        </div></div>` },


    // ================================================================ 3. C1 · capability: the architecture and the MCE, illustrated by its animations
    { id: "sec-c1", type: "section", sec: "c1", dark: true, title: "Capacidad decisional", time: 10 },

    { id: "architecture", sec: "c1", kicker: "Nuestra respuesta · ODD-aptive", time: 170, steps: 6,
      title: "La arquitectura ODD-aptive y su capa táctica",
      notes: "La arquitectura ODD-aptive, leída como un lazo. A la izquierda, la preparación de las entradas. Las fuentes de contexto (percepción, V2X, mapa) alimentan el modelo del mundo, que entrega el estado táctico s = OD × ego × vehículos circundantes. La decisión sigue los tres niveles de Michon. La capa estratégica planifica la ruta a partir del mapa y de la pose del ego, y entrega el plan de ruta R. La capa táctica, nuestra contribución, recibe el estado actual s0 y el plan de ruta, y decide qué maniobra y cuándo. Su acción actual a_t = (m_t, θ_t) va a la capa operacional. El selector de funciones ADAS activa el ACC, el LCA, el SALC o la MRM con sus parámetros, el planificador de trayectoria entrega la trayectoria de referencia T, y el control de bajo nivel envía los comandos u_t al vehículo. Las mediciones cierran el lazo. (1) Hacemos zoom en la capa táctica. El estado actual, o la creencia, se convierte en la raíz s0 del constructor del horizonte de planificación. (2) Para cada estado, el constructor consulta al MCE, el estimador de capacidad de maniobra, que monitorea las habilidades de percibir, razonar y actuar (Sense, Think, Act) que requiere cada maniobra, y devuelve las maniobras garantizadas A_ens(s). Aquí el cambio de carril a la derecha no está garantizado, así que nunca se expande. (3) El predictor de estado calcula el siguiente estado de cada maniobra garantizada, usando el horizonte electrónico para conocer las condiciones que vienen; la consulta y la predicción se repiten hasta el horizonte H. (4) El resultado es un MDP, o un POMDP, cuyas acciones son solo maniobras garantizadas. La capacidad entra en el modelo antes de que el planificador de la política elija. La recompensa combina seguridad, legalidad, progreso, ruta y operatividad; el solucionador aplica la ecuación de Bellman restringida a A_ens. (5) La salida es una secuencia de maniobras, aquí mantener carril, cambio a la izquierda y luego cambio a la derecha. Solo se ejecuta la primera, como una función ADAS con sus parámetros; luego el plan se reconstruye desde el nuevo estado. (6) Volvemos a la arquitectura completa, ahora con la capa táctica completa. El estimador de capacidad, el constructor del horizonte, el predictor de estado, el MDP o POMDP y el planificador de la política, entre el estado que viene del modelo del mundo y la acción enviada a la capa operacional.",
      html: ARCH },

    { id: "maneuvers", cite: ["AVSC2021BehavioralCompetencies"], sec: "c1", c: ["C1"], kicker: "Maniobras y operatividad", time: 90, steps: 1,
      title: "La tarea de conducción se divide en maniobras, cada una con sus límites",
      notes: "Preguntar si todo el vehículo está dentro de su ODD es demasiado general. La tarea de conducción se descompone en maniobras, siguiendo las competencias de comportamiento, y la pregunta se hace para cada una de ellas. Mantener carril (Keep Lane) incluye seguir al vehículo de adelante y adaptar la velocidad a él. Cada maniobra tiene sus propios límites en el espacio de las condiciones operacionales. Este es el dominio operacional, el producto de las condiciones, y la situación actual es un punto que se mueve en este espacio. Las condiciones son continuas, como la visibilidad o la densidad del tráfico, o discretas, como el tipo de vía o las obras, según la taxonomía elegida. (1) Del conjunto de maniobras garantizadas salen tres niveles de operatividad. Total, cuando todas las maniobras están garantizadas. Parcial, cuando algunas maniobras siguen garantizadas, posiblemente con un rango de desempeño reducido; la degradación es entonces por maniobra. Y pérdida, cuando ninguna maniobra está garantizada y se requiere un respaldo.",
      html: `<div class="row grow" style="gap:24px;align-items:stretch">
        <div class="col" style="flex:1.75 1 0;gap:20px">
          <div class="card col grow">${fig("decomposition.jpg?v=2", "Descomposición de la tarea de conducción en maniobras")}</div>
          <div class="g2">
            <div class="card"><h4>Maniobras ${R("AVSC2021BehavioralCompetencies")}</h4><div class="eq"><i>U</i> = {KL, LCL, LCR, MRM}</div></div>
            <div class="card"><h4>Dominio operacional</h4><div class="eq"><i>X</i><sub>ODD</sub> = <i>C</i><sub>1</sub> × <i>C</i><sub>2</sub> × … × <i>C<sub>n</sub></i></div><p class="small" style="margin:0"><i>C<sub>i</sub></i> una condición, continua o discreta</p></div>
          </div></div>
        <div class="col" data-step="1" style="flex:1 1 0;gap:18px;justify-content:center">
          <div class="card ok col" style="gap:10px"><span class="pill ok" style="align-self:flex-start">Operatividad total</span><div class="eq" style="font-size:36px">${Uens()} = <i>U</i></div><p class="small" style="margin:0">Todas las maniobras garantizadas</p></div>
          <div class="card deg col" style="gap:10px"><span class="pill deg" style="align-self:flex-start">Operatividad parcial</span><div class="eq" style="font-size:36px">∅ ⊊ ${Uens()} ⊊ <i>U</i></div><p class="small" style="margin:0">Algunas maniobras siguen garantizadas</p></div>
          <div class="card bad col" style="gap:10px"><span class="pill bad" style="align-self:flex-start">Pérdida de operatividad</span><div class="eq" style="font-size:36px">${Uens()} = ∅</div><p class="small" style="margin:0">Se requiere un respaldo</p></div>
          <p class="small mute" style="margin:0"><i>U</i><sub>ens</sub>(<i>S</i>), las maniobras garantizadas en el estado <i>S</i></p>
        </div></div>` },

    { id: "v-mce", type: "video", sec: "c1", c: ["C1"], time: 60,
      title: "El estimador de capacidad de maniobra (MCE)",
      notes: "Grafos de habilidades por maniobra, evaluación en S_i, una habilidad perdida (operatividad parcial), una habilidad compartida perdida (se requiere la MRM), trazabilidad hasta el contexto.",
      video: { src: A + "mce.mp4?v=2", parts: [[0.0, "Cada maniobra se apoya en su propio grafo de habilidades"], [12.5, "Una maniobra está garantizada cuando se cumplen todas sus habilidades"], [21.0, "Un cambio de contexto afecta solo a las maniobras que necesitan esa habilidad"], [32.5, "Se pierde una habilidad compartida, y con ella toda maniobra que la necesita"]], end: 44.5 } },

    { id: "lc-example", cite: ["CARDENAS2025162"], sec: "c1", c: ["C1"], kicker: "Caso práctico", time: 50,
      title: "Apliquémoslo a un caso práctico, el cambio de carril",
      notes: "Del método general a un caso práctico, una instanciación, el cambio de carril. Tiene varias habilidades, de percibir, razonar y actuar (Sense, Think, Act). Nos enfocamos en una de ellas para entender cómo se evalúa una habilidad y cómo sigue a las condiciones cambiantes, una habilidad de percepción. ¿Qué debe percibir el vehículo para cambiar de carril correctamente? Los vehículos en tres zonas. A, detrás de nosotros en el carril objetivo; B, delante en el carril objetivo; C, delante en nuestro carril. Las demás habilidades son las marcas viales del carril objetivo, la predicción de cada vehículo y la interacción en tráfico fluido. La parte de actuar se asume cumplida en este trabajo.",
      html: `<div class="row grow">
        <div class="card col" style="flex:0.9 1 0"><h4>Zonas de un cambio de carril a la izquierda ${R("CARDENAS2025162")}</h4>${fig("zones.jpg", "Zonas A, B y C del cambio de carril")}
          <p class="small" style="margin:0"><b>A</b> detrás y <b>B</b> delante en el carril objetivo, <b>C</b> delante en el carril propio</p></div>
        <div class="col grow" style="gap:14px;justify-content:center">
          <div class="card navy tight"><p style="margin:0;font-size:28px">¿Qué se debe <b>percibir</b> para cambiar de carril correctamente?</p></div>
          <div class="card tight lcsk on"><span class="pill">Percibir</span><span><b>Vehículos</b> en las zonas A, B y C</span><span class="pill amber nx">en foco</span></div>
          <div class="card tight lcsk"><span class="pill">Percibir</span><span><b>Marcas viales</b> del carril objetivo</span></div>
          <div class="card tight lcsk"><span class="pill">Razonar</span><span><b>Predicción</b> de cada vehículo</span></div>
          <div class="card tight lcsk"><span class="pill">Razonar</span><span><b>Interacción</b> en tráfico fluido</span></div>
          <div class="card tight lcsk"><span class="pill">Actuar</span><span>Se asume cumplida</span></div>
        </div></div>` },


    { id: "v-window", type: "video", sec: "c1", c: ["C1"], time: 45,
      title: "De las zonas al margen",
      notes: "Tres pasos rápidos. (1) El cambio de carril está garantizado cuando la envolvente de percepción cubre las tres zonas A, B y C; su longitud viene del requisito basado en RSS. (2) La envolvente de percepción se reduce por el contexto, por ejemplo por lluvia o niebla. Las zonas A y B ya no están cubiertas, y el cambio de carril se pierde; mantener carril, que solo necesita la zona C, sigue garantizado a menor velocidad. (3) Zoom en el punto de operación. Está garantizado, pero al límite, con m igual a 1. Reducir la velocidad lo aleja de la frontera; el alcance disponible se vuelve mayor que el requerido por un factor m1, y luego m2. Este es el margen estratégico m, d_PE al menos m veces d_req de v_ego, fijado por el diseñador; el valor más grande se alcanza con el vehículo detenido. Hay otras habilidades, que no se muestran aquí.",
      backups: ["smargin"],
      video: { src: A + "window_short.mp4?v=5", parts: [[0.0, "Hay que cubrir tres zonas"], [5.0, "Menos percepción, menos maniobras garantizadas"], [10.5, "Garantizada, pero ¿qué tan lejos de la frontera?"]], end: 18.0 } },


    // ================================================================ 4. C2 · choice: ODD-constrained MDP
    { id: "sec-c2", type: "section", sec: "c2", dark: true, title: "ODD-MDP", time: 10 },

    { id: "arch-recap", sec: "c2", c: ["C2"], kicker: "Repaso", time: 20, steps: 1,
      title: "De la capacidad a la decisión",
      notes: "Un repaso de la arquitectura antes de la decisión. Tenemos el estimador de capacidad de maniobra, el MCE, que indica qué maniobras están garantizadas en cualquier estado. (1) Ahora lo usamos para tomar una decisión: el horizonte de planificación, el modelo y el planificador de la política. Para eso usamos un proceso de decisión de Markov.",
      html: `<div class="arz">${archFinal('<span class="hz" style="left:482px;top:307px;width:300px;height:136px"></span><span class="tz" style="left:482px;top:256px">Hecho · maniobras garantizadas</span><span class="hz b" data-step="1" style="left:822px;top:305px;width:546px;height:292px"></span><span class="tz b" data-step="1" style="left:1080px;top:256px">Siguiente · decidir con un MDP</span>')}</div>` },

    { id: "odd-mdp", cite: ["bellman1957MDP", "11097482"], sec: "c2", c: ["C2"], kicker: "Formalismo", time: 80, steps: 3,
      title: "En el ODD-MDP, la capacidad entra en la ecuación de Bellman",
      notes: "El modelo, elemento por elemento, y sus tres innovaciones. (1) El dominio operacional entra en el estado: los valores actuales y pronosticados de las restricciones operacionales, leídos del horizonte electrónico, junto con el vehículo ego y los vehículos de alrededor. (2) Las acciones se restringen a las garantizadas, que da el MCE en cada estado predicho. (3) La recompensa incluye los términos de operatividad, que presento a continuación. La transición predice la evolución de la situación operacional bajo cada maniobra: el vehículo ego sigue la cinemática de su maniobra, con su ACC; los vehículos de alrededor mantienen su carril, sin interacciones. El factor de descuento fija qué tan lejos mira la decisión: como queremos anticipar, gamma se elige cercano a uno. En la ecuación de Bellman, el máximo recorre solo las acciones garantizadas: la capacidad precede a la elección, y la política es conforme al ODD por construcción.",
      html: `<div class="card defs mdpdefs">
          <span class="pill">Modelo</span><div class="eq"><i>M</i> = (<i>S</i>, <i>A</i>, <i>P</i>, <i>R</i>, <i>γ</i>) ${R("bellman1957MDP")}</div>
          <span class="pill">Estado</span><div class="eq"><i>S</i> = <span class="hin" data-dim="1">OD</span><span class="innum" data-step="1">1</span> × <i>p</i><sub>ego</sub> × {<i>p<sub>i</sub></i>}<sub><i>i</i>=1</sub><sup><i>N</i></sup>, &nbsp; <i>p<sub>i</sub></i> = (<i>x<sub>i</sub></i>, <i>ẋ<sub>i</sub></i>, <i>ẍ<sub>i</sub></i>, <i>y<sub>i</sub></i>, <i>ẏ<sub>i</sub></i>, <i>ÿ<sub>i</sub></i>)<div class="dd">OD, valores actuales y pronosticados de las restricciones operacionales <i class="m">C</i><sub>1</sub> × … × <i class="m">C<sub>n</sub></i> (tipo de vía, geometría de carriles, clima, visibilidad, densidad de tráfico) · <i class="m">p</i><sub>ego</sub>, <i class="m">p<sub>i</sub></i>, estados cinemáticos del vehículo ego y de los <i class="m">N</i> vehículos de alrededor</div></div>
          <span class="pill">Acciones</span><div class="eq"><i>A</i> = {KL, INC, DEC, LCL, LCR, MRM}, &nbsp; <span class="hin" data-dim="2">${Aens()} ⊆ <i>A</i></span><span class="innum" data-step="2">2</span><div class="dd">Maniobras tácticas, restringidas a las acciones garantizadas por el MCE en cada estado predicho</div></div>
          <span class="pill">Transición</span><div class="eq"><i>P</i>(<i>s</i>′ | <i>s</i>, <i>a</i>)<div class="dd">Evolución predicha de la situación operacional bajo la maniobra seleccionada</div></div>
          <span class="pill">Recompensa</span><div class="eq"><span class="hin" data-dim="3"><i>R</i>(<i>s</i>, <i>a</i>)</span><span class="innum" data-step="3">3</span><div class="dd">Conveniencia de una maniobra respecto a la seguridad, el cumplimiento legal, el progreso, la ruta y la operatividad</div></div>
          <span class="pill">Descuento</span><div class="eq"><i>γ</i> ∈ [0, 1)<div class="dd">Importancia relativa de las recompensas futuras respecto a las inmediatas</div></div>
        </div>
        <div class="card bellman">
          <div class="eq big"><i>V</i>*(<i>s</i>) = <span class="lim"><span class="o">max</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> [ <i>R</i>(<i>s</i>, <i>a</i>) + <i>γ</i> <span class="lim sum"><span class="o">∑</span><span class="u"><i>s</i>′ ∈ <i>S</i></span></span> <i>P</i>(<i>s</i>′ | <i>s</i>, <i>a</i>) <i>V</i>*(<i>s</i>′) ]
            <span style="display:inline-block;width:60px"></span><i>π</i>*(<i>s</i>) = <span class="lim"><span class="o">argmax</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> <i>Q</i>*(<i>s</i>, <i>a</i>)</div>
          </div>
        <div class="takeaway"><b>Conforme al ODD por construcción</b> ${R("11097482")}</div>` },

    { id: "v-search", type: "video", sec: "c2", c: ["C2"], time: 55,
      title: "El árbol de búsqueda del ODD-MDP, resuelto por iteración de valores",
      notes: "Decidir significa explorar los futuros posibles como un árbol. (1) Cada acción lleva a un estado predicho, y el MCE verifica ese estado. Dentro del ODD está garantizado, y la búsqueda lo expande. Más allá de la barrera, fuera del ODD, no está garantizado: no se expande, y ninguno de sus propios futuros se calcula nunca. (2) Nivel tras nivel, hasta el horizonte, solo se expanden los estados garantizados. (3) Lo que ganamos: todo lo que está en rojo es lo que habría colgado de esos estados, explorado en vano sin el MCE. Con él, ese tiempo nunca se gasta, y la búsqueda se estrecha como un embudo. (4) Entre los futuros garantizados, la mejor secuencia, encontrada por iteración de valores sobre el árbol: como se conoce todo el árbol, los valores son exactos, y el máximo recorre solo acciones garantizadas. (5) Solo se ejecuta la primera acción, y la búsqueda vuelve a empezar.",
      // two parts: the whole search in one go, then a pause before the receding horizon (the process repeats)
      video: { src: A + "search.mp4?v=4", parts: [[0.0, "El árbol de búsqueda, resuelto por iteración de valores"], [38.6, "Ejecutar la primera acción y volver a explorar"]] } },

    { id: "reward", sec: "c2", c: ["C2"], kicker: "Función de recompensa", time: 120,
      title: "Entre las maniobras garantizadas, la recompensa ordena las opciones",
      notes: "Entre las maniobras garantizadas, la recompensa ordena las opciones con cinco objetivos: la seguridad, el cumplimiento legal, el progreso, la ruta y la operatividad. Los cuatro primeros son clásicos. Colisión: una penalización si ocurre una colisión durante la ejecución predicha o en el estado resultante. Riesgo: una medida graduada que combina el tiempo hasta la colisión y el tiempo intervehicular del vehículo más crítico en nuestro carril. Legal: el exceso relativo sobre el límite de velocidad. Progreso: la velocidad, normalizada. Ruta: el carril del itinerario, más importante a medida que se acerca la próxima salida. Sus fórmulas están en el anexo. Los términos de operatividad son nuestra contribución, y las dos diapositivas siguientes los explican: la pérdida de maniobras garantizadas y la disponibilidad de respaldo.",
      backups: ["b-reward"],
      html: `<div class="card eqbox" style="padding:18px 24px 12px"><div class="eq" style="font-size:38px">${REQ}</div>
          <p class="small mute" style="margin:6px 0 0;text-align:center"><i class="m">W</i>, el peso de cada término, fijado por el diseñador</p></div>
        <div class="row" style="gap:24px;align-items:stretch">
          <div class="card col" style="flex:1 1 0;gap:10px"><h4>Términos clásicos</h4>
            <div class="col" style="gap:12px">
              <div class="tprow"><span class="pill mpill sf"><i>R</i><sub>collision</sub></span><span>penaliza cuando ocurre una colisión</span></div>
              <div class="tprow"><span class="pill mpill sf"><i>R</i><sub>risk</sub></span><span>penaliza las situaciones críticas, según el tiempo hasta la colisión y el tiempo intervehicular</span></div>
              <div class="tprow"><span class="pill mpill lg"><i>R</i><sub>legal</sub></span><span>penaliza exceder el límite de velocidad</span></div>
              <div class="tprow"><span class="pill mpill pr"><i>R</i><sub>speed</sub></span><span>recompensa la velocidad, relativa a la máxima</span></div>
              <div class="tprow"><span class="pill mpill rt"><i>R</i><sub>route</sub></span><span>penaliza un carril alejado del itinerario, más al acercarse la salida</span></div></div></div>
          <div class="card ok col" style="flex:1 1 0;gap:18px"><h4>Términos de operatividad, nuestra contribución</h4>
            <div class="tprow"><span class="pill ok mpill"><i>R</i><sub>op</sub></span><span>penaliza la pérdida de maniobras garantizadas, ponderada por su margen</span></div>
            <div class="tprow"><span class="pill ok mpill"><i>R</i><sub>time</sub></span><span>penaliza cuando una maniobra de riesgo mínimo ya no está al alcance</span></div></div>
        </div>` },

    { id: "r-op", sec: "c2", c: ["C2"], kicker: "Término de operatividad", time: 70, steps: 1,
      title: "Pérdida de maniobras garantizadas, contadas con su margen",
      notes: "El primer término de operatividad. Penaliza la proporción de acciones que se pierden. Cada acción garantizada cuenta con su margen, w_a, entre 0 y 1. El margen de una acción es el de su habilidad más restringida: 1 cuando todas las habilidades están en su región preferida, el margen estratégico m que vimos antes, y 0 en la frontera de capacidad. Así, una acción a punto de perderse cuenta menos que una que está garantizada con holgura. (1) Tres casos. Operatividad plena con margen: todas las acciones cuentan por completo, y la penalización es 0. Operatividad parcial, o acciones cerca de su frontera: la penalización está entre 0 y menos 1. Pérdida de operatividad: ninguna acción garantizada, y la penalización es menos 1. Con m igual a 1 para todas las habilidades, cada acción garantizada cuenta 1, y el término simplemente cuenta las acciones garantizadas. El término hace que el planificador prefiera estados donde muchas maniobras siguen garantizadas, y lejos de su frontera.",
      html: `${reqStrip("op")}
        <div class="row grow" style="gap:24px;align-items:stretch">
        <div class="card col" style="flex:1.15 1 0;gap:18px;justify-content:center">
          <div class="eq" style="font-size:44px;text-align:center"><i>R</i><sub>op</sub>(<i>s</i>) = −( 1 − <span class="fr"><span>1</span><span>|<i>A</i>|</span></span> <span class="lim sum"><span class="o">∑</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> <i>w<sub>a</sub></i>(<i>s</i>) )</div>
          <div class="mgdef" style="font-size:25px"><em>|<i>A</i>|</em><span>número de acciones</span>
            <em>${Aens()}</em><span>acciones garantizadas en el estado <i>s</i></span>
            <em><i>w<sub>a</sub></i>(<i>s</i>) ∈ [0, 1]</em><span>margen de la acción <i>a</i>, según su habilidad más restringida</span></div>
          <div class="row" style="gap:16px">
            <div class="card tight col" style="flex:1;gap:4px;text-align:center"><div class="eq" style="font-size:30px"><i>w<sub>a</sub></i> = 1</div><p class="small" style="margin:0">toda habilidad en su región preferida (<i>m</i>)</p></div>
            <div class="card tight col" style="flex:1;gap:4px;text-align:center"><div class="eq" style="font-size:30px"><i>w<sub>a</sub></i> → 0</div><p class="small" style="margin:0">una habilidad cerca de su frontera</p></div></div></div>
        <div class="col" data-step="1" style="flex:0.85 1 0;gap:16px;justify-content:center">
          <div class="card ok col" style="gap:6px"><span class="pill ok" style="align-self:flex-start">Operatividad plena, con margen</span><div class="eq" style="font-size:36px"><i>R</i><sub>op</sub> = 0</div></div>
          <div class="card deg col" style="gap:6px"><span class="pill deg" style="align-self:flex-start">Parcial, o cerca de la frontera</span><div class="eq" style="font-size:36px">−1 &lt; <i>R</i><sub>op</sub> &lt; 0</div></div>
          <div class="card bad col" style="gap:6px"><span class="pill bad" style="align-self:flex-start">Pérdida de operatividad</span><div class="eq" style="font-size:36px"><i>R</i><sub>op</sub> = −1</div></div>
        </div></div>` },

    { id: "r-time", sec: "c2", c: ["C2"], kicker: "Término de operatividad", time: 80, steps: 2,
      title: "Disponibilidad de respaldo, una maniobra de riesgo mínimo al alcance",
      notes: "El segundo término de operatividad, la propiedad fail-operational hecha explícita. Cada estado predicho s se alcanza en un instante t_pred(s) a partir de ahora. El indicador 1_MRM(s) vale 1 si una maniobra de riesgo mínimo es alcanzable desde s, es decir, si la MRM está garantizada ahí. T_thr es el instante a partir del cual el planificador exige que una MRM siga siendo alcanzable. El corchete con el signo más conserva solo la parte positiva. (1) Leámoslo en la línea de tiempo. Antes de T_thr, no hay penalización, pase lo que pase. Después de T_thr, un estado desde el cual una MRM es alcanzable tampoco se penaliza. Un estado sin MRM alcanzable sí se penaliza, y más cuanto más lejos está más allá de T_thr. Así, el planificador prefiere los planes que mantienen un respaldo abierto hasta el final del horizonte, antes de que se vuelva urgente. (2) Esta es la idea de la introducción: el vehículo no pasa al respaldo por defecto, sigue operando y mantiene abierto un camino hacia una condición de riesgo mínimo. Dos mecanismos actúan juntos: el filtro excluye lo que no está garantizado, y la recompensa prefiere los planes que conservan margen y una MRM al alcance.",
      backups: ["b-fallback", "b-mrm"],
      html: `${reqStrip("time")}
        <div class="row grow" style="gap:24px;align-items:stretch">
        <div class="col" style="flex:1.1 1 0;gap:18px">
          <div class="card col" style="gap:14px">
            <div class="eq" style="font-size:40px;text-align:center"><i>R</i><sub>time</sub>(<i>s</i>) = −[ <i>t</i><sub>pred</sub>(<i>s</i>) − <i>T</i><sub>thr</sub> ]<sub>+</sub> ( 1 − 𝟙<sub>MRM</sub>(<i>s</i>) )</div>
            <div class="mgdef" style="font-size:24px"><em><i>t</i><sub>pred</sub>(<i>s</i>)</em><span>instante en que se alcanza el estado predicho <i>s</i></span>
              <em><i>T</i><sub>thr</sub></em><span>instante desde el cual una MRM debe seguir alcanzable</span>
              <em>𝟙<sub>MRM</sub>(<i>s</i>)</em><span>1 si una MRM es alcanzable desde <i>s</i>, 0 si no</span>
              <em>[ <i>x</i> ]<sub>+</sub></em><span>max(0, <i>x</i>)</span></div></div>
          <div class="card col grow" data-step="1" style="gap:6px;min-height:0"><h4 style="margin:0">Penalización a lo largo del horizonte</h4>
            <svg viewBox="0 0 900 300" class="rtplot" role="img" aria-label="Sin penalización antes del umbral; después, una penalización que crece con el tiempo solo para los estados sin MRM alcanzable">
              <rect x="80" y="20" width="300" height="210" fill="#eef3f8"/>
              <text x="230" y="140" text-anchor="middle" class="rl mu">sin penalización</text>
              <line x1="80" y1="60" x2="860" y2="60" class="rg"/><text x="600" y="48" class="rl gk">MRM alcanzable</text>
              <polyline points="80,60 380,60 860,226" class="rb"/><text x="400" y="205" class="rl bk">sin MRM alcanzable</text>
              <line x1="380" y1="20" x2="380" y2="236" class="rth"/>
              <line x1="80" y1="236" x2="870" y2="236" class="rax"/><line x1="80" y1="20" x2="80" y2="236" class="rax"/>
              <text x="80" y="268" text-anchor="middle" class="rl">ahora</text><text x="380" y="268" text-anchor="middle" class="rl"><tspan font-style="italic" font-family="Cambria Math, serif">T</tspan><tspan font-size="0.7em" dy="5">thr</tspan></text><text x="860" y="268" text-anchor="middle" class="rl">horizonte</text>
              <text x="480" y="294" text-anchor="middle" class="rl mu"><tspan font-style="italic" font-family="Cambria Math, serif">t</tspan><tspan font-size="0.7em" dy="5">pred</tspan></text>
              <text x="30" y="130" text-anchor="middle" class="rl mu" transform="rotate(-90 30 130)"><tspan font-style="italic" font-family="Cambria Math, serif">R</tspan><tspan font-size="0.7em" dy="5">time</tspan></text>
            </svg></div></div>
        <div class="card col" data-step="2" style="flex:0.9 1 0;gap:14px;justify-content:center"><h4>El plan mantiene un camino hacia una condición de riesgo mínimo</h4>
          <img src="${F}mrc_policy.jpg" alt="La política, resaltada en verde, siempre puede alcanzar una condición de riesgo mínimo" style="width:100%;border-radius:12px">
          <p class="small" style="margin:0">El vehículo no pasa al respaldo por defecto, <b>sigue operando</b> con un respaldo abierto</p></div>
        </div>` },

    { id: "setup", cite: ["renault2022cta", "ipgCarMaker"], sec: "c2", c: ["C4"], kicker: "Plataforma experimental", time: 50,
      title: "El mismo planificador, de la simulación a un prototipo real",
      notes: "Dos lazos. El software en el lazo, o SIL, con todo simulado en IPG CarMaker; y el vehículo en el lazo, o VIL, un vehículo real en una pista de pruebas con tráfico virtual. Los resultados que siguen vienen del software en el lazo, excepto el adelantamiento y la niebla en el prototipo, que son vehículo en el lazo. En ambos casos, ODD-aptive corre sin cambios. El prototipo es un Mégane E-Tech; no se puede mostrar por razones de confidencialidad, así que esta es una imagen de referencia del modelo. Las pruebas se hicieron en la pista CTA2 del Centre Technique d'Aubevoye, del Grupo Renault, en Normandía.",
      html: `<div class="row grow">
        <div class="card col" style="flex:1.05 1 0;gap:14px">${fig("v_cycle.png", "Lazos de validación")}
          <div class="row" style="gap:22px;justify-content:center">
            <span class="pill line" style="font-size:26px;padding:8px 20px;border-color:#22a04b;color:#22a04b"><b>SIL</b> · software en el lazo</span><span class="pill line" style="font-size:26px;padding:8px 20px;border-color:#1aa3dd;color:#1688bb"><b>VIL</b> · vehículo en el lazo</span></div></div>
        <div class="col" style="flex:1 1 0;gap:16px">
          <div class="card tight col" style="flex:1.15 1 0;gap:8px;min-height:0"><div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}cta_test_track.png" alt="Vista aérea del Centre Technique d'Aubevoye" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div>
            <p class="xs mute" style="margin:0;text-align:center">Pista de pruebas del CTA, Aubevoye ${R("renault2022cta")}</p></div>
          <div class="row" style="flex:1 1 0;gap:16px;min-height:0">
            <div class="card tight col" style="flex:1 1 0;gap:8px;min-height:0"><div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}prototype_megane.png" alt="Imagen de referencia del Mégane E-Tech" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div>
              <p class="xs mute" style="margin:0;text-align:center">Mégane E-Tech · imagen de referencia</p></div>
            <div class="col" style="flex:1 1 0;gap:16px">
              <div class="card tight stat grow" style="justify-content:center"><span class="v" style="font-size:34px">IPG CarMaker ${R("ipgCarMaker")}</span><span class="l">carretera, tráfico, clima</span></div>
              <div class="card tight stat grow" style="justify-content:center"><span class="v" style="font-size:34px">200–300 ms</span><span class="l">periodo de replanificación</span></div>
            </div></div>
        </div></div>` },

    { id: "v-vil", type: "video", scrub: true, sec: "c2", c: ["C4"], time: 95,
      title: "Adelantamiento de largo plazo en el vehículo prototipo",
      notes: "Un vehículo real que ejecuta las decisiones, con tráfico virtual. Una política de largo plazo, es decir, una secuencia de maniobras, hace más eficiente el adelantamiento. Adelantamiento múltiple: dos autos y un camión cerca uno del otro. Un planificador que solo mira la siguiente maniobra volvería al carril derecho después de cada vehículo. El plan de largo plazo ve que ese regreso iría seguido poco después de un nuevo cambio de carril, así que el vehículo se mantiene en el carril izquierdo, pasa a todo el grupo en una sola secuencia y luego regresa.",
      video: { src: V + "vil_multi.mp4?v=2", parts: [[0.0, "Adelantamiento múltiple, una sola secuencia para todo el grupo"]] } },

    { id: "v-vil-fog", type: "video", scrub: true, sec: "c2", c: ["C2", "C4"], time: 85,
      title: "Anticipación de la niebla en el vehículo prototipo",
      notes: "La misma anticipación, ahora en el prototipo real en la pista CTA2, con una zona de niebla virtual. El horizonte electrónico anuncia la niebla; la pregunta es cuándo reducir la velocidad. ODD-aptive se adapta antes de llegar a la niebla, mientras el cambio de carril todavía está garantizado, en lugar de reaccionar en la frontera. El mensaje es cualitativo: la decisión anticipa la pérdida de capacidad en un vehículo real.",
      // v3, without pauses: one part; the presenter pauses it (K or the scene bar) where wanted
      video: { src: V + "vil_fog.mp4?v=5", parts: [[20.0, "Anticipación de la niebla en el vehículo prototipo"]] } },

    { id: "fog-a", sec: "c2", c: ["C2", "C4"], kicker: "Escenario 1 · visibilidad reducida · configuración A", time: 60,
      title: "Con cuatro pasos, ninguna MRM antes de la niebla en el 100 % de las ejecuciones",
      notes: "Configuración A, sin tráfico. La niebla está a unos 2.5 km por delante y el alcance de percepción baja de 200 a 50 m. El planificador de referencia mira un paso adelante, 3.5 s; ODD-aptive mira cuatro pasos, 14 s. Con un paso, la velocidad de consigna se mantiene en 130 km/h hasta unos 170 m antes de la niebla, y todas las ejecuciones terminan con una MRM. Con cuatro pasos, la desaceleración empieza más de 450 m antes de la niebla: el vehículo reacciona a la degradación pronosticada, no a la observada. Con 50 m de visibilidad, la frontera permite como máximo unos 95 km/h dentro de la niebla. Con m igual a 1, el vehículo entra a 94, justo por debajo; el margen estratégico reduce la velocidad de entrada, a 79 con m igual a 1.2 y a 70 con 1.5. Ninguna colisión en las 400 ejecuciones. Los valores son la media y, entre paréntesis, el rango sobre las 100 ejecuciones.",
      backups: ["b-margin", "b-conf"],
      html: `<div class="col grow" style="gap:18px">
          <table class="tbl"><tr><th>Planificador, margen estratégico <i class="m">m</i></th><th class="c">Ejecuciones sin MRM</th><th class="c">Primera desaceleración antes de la niebla</th><th class="c">Velocidad al entrar en la niebla</th></tr>
            <tr><td>Referencia, <i class="m">m</i> = 1</td><td class="c badt"><b style="color:var(--bad)">0 / 100</b></td><td class="c">170 m (139–191)</td><td class="c">MRM a ≈ 115 km/h</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">456 m (446–464)</td><td class="c">94.4 km/h (93.7–94.9)</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.2</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">455 m (446–466)</td><td class="c">78.7 km/h (77.5–79.4)</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.5</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">478 m (470–488)</td><td class="c">70.1 km/h (68.8–72.3)</td></tr></table>
          <div class="card tight grow fogfig" style="min-height:0">${fig("fog_speed_profiles.png", "Perfiles de velocidad antes de la niebla")}</div>
          <p class="xs mute" style="margin:0;text-align:right">Media (rango) sobre 100 ejecuciones</p>
        </div>` },

    { id: "bridge-c2", type: "bridge", sec: "c2", dark: true, kicker: "Limitación", time: 20,
      title: "¿Y si la información es incierta?",
      notes: "El ODD-MDP toma el estado percibido como exacto. Pero las posiciones y las velocidades tienen ruido, el pronóstico de niebla puede fallar, y las intenciones de los otros conductores están ocultas. Por eso tomamos en cuenta esta incertidumbre, con el ODD-POMDP.",
      html: `<div class="bridge"><svg class="bricon" viewBox="0 -22 220 142" aria-hidden="true"><path d="M10 105 C60 105 70 20 110 20 C150 20 160 105 210 105" fill="none" stroke="#fbb515" stroke-width="5"/><line x1="10" y1="108" x2="210" y2="108" stroke="#ffffff" stroke-opacity=".5" stroke-width="3"/><circle cx="70" cy="92" r="6" fill="#ffffff" opacity="0.5"/><circle cx="92" cy="70" r="6" fill="#ffffff" opacity="0.75"/><circle cx="110" cy="62" r="6" fill="#ffffff" opacity="0.95"/><circle cx="128" cy="74" r="6" fill="#ffffff" opacity="0.8"/><circle cx="150" cy="94" r="6" fill="#ffffff" opacity="0.5"/><circle cx="101" cy="84" r="6" fill="#ffffff" opacity="0.7"/><circle cx="121" cy="88" r="6" fill="#ffffff" opacity="0.7"/><text x="110" y="14" text-anchor="middle" fill="#fbb515" font-size="26" font-weight="700" font-family="Montserrat, sans-serif">?</text></svg><div class="q">¿Y si la información es incierta?</div></div>` },

    // ================================================================ 5. C3 · choice under uncertainty: ODD-constrained POMDP
    { id: "sec-c3", type: "section", sec: "c3", dark: true, title: "ODD-POMDP", time: 10 },

    { id: "rw-c3", cite: ["hubmann2018uncertainty", "chen2025intention", "ulbrich2015pomdp", "zhang2020efficient", "silver_monte-carlo_2010", "hoel2019combiningdeep"], sec: "c3", c: ["C3"], kicker: "Estado del arte · observabilidad parcial", time: 60,
      title: "¿Cómo manejan la incertidumbre los planificadores POMDP?",
      notes: "Los POMDP, procesos de decisión de Markov parcialmente observables, son el marco estándar para las decisiones tácticas bajo observabilidad parcial: cambios de carril, incorporaciones, intersecciones. La búsqueda de Monte Carlo en línea, con actualización de la creencia, los vuelve tratables, y POMCP representa la creencia con partículas. Lo que mantienen como incierto es el tráfico. La capacidad del vehículo se evalúa, en el mejor de los casos, solo en el estado actual. El ODD-POMDP agrega la verificación de la capacidad en cada partícula.",
      html: `<div class="card tight col grow" style="gap:8px">${fig("rw_pomdp.png", "Escenarios de conducción parcialmente observables")}
          <p class="xs mute" style="margin:0;text-align:center">${R("hubmann2018uncertainty", "chen2025intention", "ulbrich2015pomdp", "zhang2020efficient", "silver_monte-carlo_2010", "hoel2019combiningdeep")}</p></div>
        <div class="g2">
          <div class="card ok"><h3 style="margin:0">Tráfico incierto ✓</h3></div>
          <div class="card bad"><h3 style="margin:0">Capacidad incierta ✗</h3></div>
        </div>` },

    { id: "pomdp-sources", sec: "c3", c: ["C3"], kicker: "Extensión a la observabilidad parcial", time: 55,
      title: "Tres fuentes de incertidumbre",
      notes: "Tres fuentes, que no cumplen el mismo rol. Primero, los vehículos de alrededor: su posición y su velocidad se miden con ruido, un ruido que crece a medida que la envolvente de percepción se degrada, y eso cambia qué espacio entre vehículos parece aceptable. Segundo, el pronóstico de visibilidad: dónde empieza la niebla y qué tan densa es pueden diferir de lo anunciado; esto entra directamente en las habilidades, así que es aquí donde el razonamiento sobre la capacidad importa más. Tercero, las intenciones tácticas de los otros conductores, por ejemplo un auto que se mete a nuestro carril, lo que en inglés se llama cut-in: siguen ocultas sea cual sea la calidad de los sensores. Las tres quedan representadas en una sola creencia, hecha de partículas. Los experimentos de cada una están en el anexo.",
      html: `<div class="col grow" style="gap:16px">
          ${[["1", "Vehículos de alrededor", "unc_noisy.png", "Posición y velocidad con ruido"],
             ["2", "Pronóstico de visibilidad", "unc_forecast.png", "Dónde empieza la niebla, qué tan densa"],
             ["3", "Intenciones tácticas", "unc_intent.png", "¿Un auto se meterá a nuestro carril?"]]
            .map(([n, t, img, u]) => `<div class="card row" style="flex:1 1 0;min-height:0;gap:34px;align-items:center;padding:14px 34px">
              <div class="num-badge">${n}</div>
              <div class="col" style="flex:0 0 520px;gap:6px"><h3 style="margin:0;font-size:38px">${t}</h3><p style="margin:0;font-size:28px">${u}</p></div>
              <div style="flex:1;align-self:stretch;min-height:0;display:flex;justify-content:center"><img src="${F}${img}" alt="${t}" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div></div>`).join("")}
        </div>
        <div class="card navy tight" style="text-align:center"><p style="margin:0;font-size:30px">Una sola <b>creencia</b>, representada con partículas</p></div>` },

    { id: "arch-belief", sec: "c3", c: ["C3"], kicker: "De vuelta a la arquitectura", time: 20, steps: 1,
      title: "El estado ya no se conoce, se observa",
      notes: "Volvamos a la arquitectura. Hasta ahora, la capa táctica recibía el estado actual s0 desde el modelo del mundo, como si se conociera con exactitud. (1) Ahora recibe observaciones, ruidosas e incompletas, y mantiene una creencia: un conjunto de estados posibles. El estimador de capacidad, el constructor del horizonte y el planificador trabajan sobre esta creencia.",
      html: `<div class="arz">${archFinal('<span class="hz" style="left:8px;top:362px;width:324px;height:346px"></span><span class="tz" data-until="1" style="left:8px;top:362px">Antes · el estado <i>s</i><sub>0</sub>, conocido</span><span class="hz b" data-step="1" style="left:330px;top:440px;width:100px;height:130px"></span><span class="tz b" data-step="1" style="left:330px;top:440px">Ahora · observaciones <i>o<sub>t</sub></i> y una creencia <i>b<sub>t</sub></i></span>')}</div>` },

    { id: "pomdp", cite: ["silver_monte-carlo_2010"], sec: "c3", c: ["C3"], kicker: "Formalismo", time: 80, steps: 4,
      title: "En el ODD-POMDP, una creencia reemplaza al estado",
      notes: "(1) El POMDP conserva el espacio de estados, las acciones, la recompensa y el factor de descuento del ODD-MDP. (2) Lo que cambia es la información: agrega el modelo de transición T, la probabilidad de llegar a s prima desde s con la acción a; el espacio de observaciones O; y el modelo de observación Z, la probabilidad de observar o en el estado s. La observación o_t reúne, para cada vehículo i de alrededor, su estado cinemático estimado, gaussiano alrededor del verdadero, con una covarianza que crece cerca del límite de la envolvente de percepción, y su intención estimada, una maniobra entre mantener carril, cambio de carril a la izquierda y cambio de carril a la derecha, estimada con un clasificador bayesiano ingenuo gaussiano. El estado del vehículo ego se observa completamente. La creencia b_t se representa con N partículas, cada una es un estado posible. (1) La novedad: la capacidad se verifica en cada partícula. Una acción está garantizada sobre la creencia cuando la proporción de partículas en las que el MCE la garantiza alcanza el umbral tau, un parámetro de diseño entre 0 y 1. Léanlo con los puntos: cada punto es una partícula, un estado posible; en verde, el MCE garantiza ahí la acción; en rojo, no la garantiza. Tau expresa qué tan seguros queremos estar de que la acción se mantenga dentro de las capacidades del vehículo: con tau igual a 1, la acción debe estar garantizada en todas las hipótesis, la opción más prudente. La capacidad sigue precediendo a la elección, ahora en términos de probabilidad.",
      html: `<div class="row" style="gap:24px;align-items:stretch">
          <div class="card col" style="flex:1 1 0;gap:10px"><h4>Modelo ${R("silver_monte-carlo_2010")}</h4>
            <div class="eq" style="font-size:32px">𝒫 = (<span class="psame" data-dim="1"><i>S</i>, <i>A</i></span>, <i>T</i>, <span class="psame" data-dim="1"><i>R</i></span>, <span class="pnew" data-dim="2"><i>O</i>, <i>Z</i></span>, <span class="psame" data-dim="1"><i>γ</i></span>)</div>
            <div class="lgd one"><span class="s"><span class="psame" data-dim="1"><i>S</i>, <i>A</i>, <i>R</i>, <i>γ</i></span></span><span>como en el ODD-MDP</span><span class="s"><i>T</i>(<i>s′</i> | <i>s</i>, <i>a</i>)</span><span>modelo de transición</span><span class="s"><span class="pnew" data-dim="2"><i>O</i></span></span><span>espacio de observaciones</span><span class="s"><span class="pnew" data-dim="2"><i>Z</i>(<i>o</i> | <i>s</i>)</span></span><span>probabilidad de observar <i class="m">o</i> en el estado <i class="m">s</i></span></div></div>
          <div class="card col" style="flex:1.25 1 0;gap:10px"><h4><span class="pnew" data-dim="2">Observación y creencia</span></h4>
            <div class="eq" style="font-size:28px"><i>o<sub>t</sub></i> = { ( <i>p̂</i><sub><i>i</i></sub><sup>kin</sup>, <i>û<sub>i</sub></i> ) }<sub><i>i</i> = 1 … <i>N</i><sub>veh</sub></sub> &nbsp;&nbsp; <i>b<sub>t</sub></i> ≈ { <i>s<sub>t</sub></i><sup>(<i>j</i>)</sup> }<sub><i>j</i> = 1 … <i>N</i></sub></div>
            <div class="lgd one"><span class="s"><i>p̂</i><sub><i>i</i></sub><sup>kin</sup></span><span>posición, velocidad y aceleración estimadas del vehículo <i class="m">i</i>, gaussianas alrededor de las reales</span><span class="s"><i>û<sub>i</sub></i></span><span>su intención estimada, en {KL, LCL, LCR}</span><span class="s"><i>s<sub>t</sub></i><sup>(<i>j</i>)</sup></span><span>partícula <i class="m">j</i>, un estado posible entre <i class="m">N</i></span></div></div>
        </div>
        <table class="tbl" style="font-size:22px"><tr><th style="width:230px"></th><th>ODD-MDP</th><th>ODD-POMDP</th></tr>
          <tr><td><b>Estado</b></td><td>Totalmente observado, <i class="m">s</i></td><td>Creencia sobre partículas, <i class="m">b<sub>t</sub></i></td></tr>
          <tr class="hl"><td><b>Capacidad</b></td><td><span class="eq" style="font-size:25px">${Aens()}</span></td><td><span class="eq" style="font-size:25px">${Aens("b<sub>t</sub>")} = { <i>a</i> | <span class="fr"><span>1</span><span><i>N</i></span></span> <span class="lim sum"><span class="o">∑</span><span class="u"><i>j</i> = 1</span></span> 𝟙[ <i>a</i> ∈ ${Aens("s<sub>t</sub><sup>(j)</sup>")} ] ≥ <i>τ</i> }</span></td></tr>
          <tr><td><b>Elección</b></td><td>Iteración de valores</td><td>Búsqueda de Monte Carlo (POMCP) entre las acciones garantizadas</td></tr></table>
        <div class="row" data-step="3" style="gap:20px;align-items:stretch">
          <div class="card tight row tauex" style="flex:1.25 1 0;gap:22px;align-items:center"><svg class="tausvg2" viewBox="0 0 230 140" data-dim="3" aria-hidden="true"><rect x="2" y="2" width="226" height="136" rx="12" fill="#f6f8fb"/><path d="M2,2 H152 M152.4,6 L154.5,12 L156.3,18 L157.5,24 L158.0,30 L157.8,36 L156.9,42 L155.4,48 L153.4,54 L151.1,60 L148.7,66 L146.5,72 L144.5,78 L143.0,84 L142.2,90 L142.0,96 L142.6,102 L143.8,108 L145.6,114 L147.8,120 L150.1,126 L152.5,132 V138 H14 a12,12 0 0 1 -12,-12 Z" class="capz"/><path d="M152.4,6 L154.5,12 L156.3,18 L157.5,24 L158.0,30 L157.8,36 L156.9,42 L155.4,48 L153.4,54 L151.1,60 L148.7,66 L146.5,72 L144.5,78 L143.0,84 L142.2,90 L142.0,96 L142.6,102 L143.8,108 L145.6,114 L147.8,120 L150.1,126 L152.5,132" class="capb"/><text x="12" y="20" class="capl">capacidad de <tspan font-style="italic">a</tspan></text><g class="pts" data-dim="4"><circle class="pout" cx="157.5" cy="57.6" r="4.6" style="transition-delay:0.00s"/><circle class="pin" cx="114.0" cy="71.8" r="4.6" style="transition-delay:0.04s"/><circle class="pin" cx="140.9" cy="96.9" r="4.6" style="transition-delay:0.08s"/><circle class="pin" cx="123.0" cy="69.9" r="4.6" style="transition-delay:0.12s"/><circle class="pout" cx="155.2" cy="85.0" r="4.6" style="transition-delay:0.16s"/><circle class="pin" cx="112.3" cy="97.0" r="4.6" style="transition-delay:0.20s"/><circle class="pin" cx="109.0" cy="38.2" r="4.6" style="transition-delay:0.24s"/><circle class="pout" cx="153.4" cy="75.6" r="4.6" style="transition-delay:0.28s"/><circle class="pin" cx="81.4" cy="23.2" r="4.6" style="transition-delay:0.32s"/><circle class="pin" cx="118.5" cy="65.8" r="4.6" style="transition-delay:0.36s"/><circle class="pin" cx="122.2" cy="69.6" r="4.6" style="transition-delay:0.40s"/><circle class="pin" cx="129.0" cy="71.2" r="4.6" style="transition-delay:0.44s"/><circle class="pin" cx="133.0" cy="71.1" r="4.6" style="transition-delay:0.48s"/><circle class="pin" cx="104.8" cy="73.4" r="4.6" style="transition-delay:0.52s"/><circle class="pin" cx="71.9" cy="65.3" r="4.6" style="transition-delay:0.56s"/><circle class="pin" cx="111.7" cy="58.0" r="4.6" style="transition-delay:0.60s"/><circle class="pin" cx="82.5" cy="78.6" r="4.6" style="transition-delay:0.64s"/><circle class="pin" cx="125.0" cy="70.0" r="4.6" style="transition-delay:0.68s"/><circle class="pout" cx="178.0" cy="8.5" r="4.6" style="transition-delay:0.72s"/><circle class="pin" cx="124.6" cy="69.0" r="4.6" style="transition-delay:0.76s"/><circle class="pin" cx="122.9" cy="76.2" r="4.6" style="transition-delay:0.80s"/><circle class="pin" cx="142.9" cy="76.3" r="4.6" style="transition-delay:0.84s"/><circle class="pin" cx="126.8" cy="68.1" r="4.6" style="transition-delay:0.88s"/><circle class="pin" cx="102.2" cy="84.5" r="4.6" style="transition-delay:0.92s"/><circle class="pout" cx="181.0" cy="70.1" r="4.6" style="transition-delay:0.96s"/><circle class="pin" cx="128.8" cy="80.8" r="4.6" style="transition-delay:1.00s"/><circle class="pout" cx="153.3" cy="67.4" r="4.6" style="transition-delay:1.04s"/><circle class="pin" cx="110.6" cy="78.0" r="4.6" style="transition-delay:1.08s"/><circle class="pin" cx="131.7" cy="42.5" r="4.6" style="transition-delay:1.12s"/><circle class="pin" cx="122.7" cy="83.7" r="4.6" style="transition-delay:1.16s"/><circle class="pin" cx="147.4" cy="66.2" r="4.6" style="transition-delay:1.20s"/><circle class="pin" cx="125.7" cy="59.7" r="4.6" style="transition-delay:1.24s"/><circle class="pin" cx="138.4" cy="77.3" r="4.6" style="transition-delay:1.28s"/><circle class="pin" cx="139.1" cy="74.1" r="4.6" style="transition-delay:1.32s"/></g></svg><div class="col" style="gap:8px"><h4 style="margin:0;text-transform:none">Una maniobra garantizada dentro de una creencia</h4>
            <p style="margin:0;font-size:23px">Cada partícula es un estado posible, en el que el MCE (estimador de capacidad de maniobra) verifica la maniobra <i class="m">a</i></p>
            <p data-step="4" style="margin:0;font-size:23px"><i class="m">a</i> está garantizada sobre la creencia cuando la proporción de partículas <b class="okt">verdes</b> alcanza <i class="m">τ</i></p></div></div>
          <div class="card tight col" data-step="4" style="flex:0.75 1 0;gap:8px;justify-content:center"><p style="margin:0;font-size:24px"><i class="m">τ</i> ∈ (0, 1], fijado por el diseñador, qué tan seguros queremos estar</p>
            <p style="margin:0;font-size:22px" class="mute"><i class="m">τ</i> = 1 significa garantizada en todas las hipótesis, la opción más prudente</p></div>
        </div>` },

    { id: "v-pomcp-a", type: "video", sec: "c3", c: ["C3"], time: 45,
      title: "La creencia y una acción garantizada en una proporción τ de las partículas",
      notes: "El estado actual solo se estima: posición y velocidad con ruido, intenciones inciertas, un pronóstico de niebla incierto. La creencia mantiene varios estados posibles, las partículas. El MCE verifica la acción en cada partícula, y la acción solo está garantizada si una proporción τ de las partículas la garantiza.",
      video: { src: A + "pomcp.mp4?v=3", parts: [[0.0, "Bajo incertidumbre, el estado se vuelve una creencia"], [19.0, "τ fija cuántas partículas deben quedar dentro de la frontera de capacidad"]], end: 30.0 } },

    { id: "v-pomcp-b", type: "video", sec: "c3", c: ["C3"], time: 55,
      title: "La búsqueda de Monte Carlo restringida por el ODD",
      notes: "Cada simulación toma una partícula y sigue acciones garantizadas hasta el horizonte. Aquí la primera acción en la raíz se poda: la mayoría de sus partículas caen fuera del ODD, y su proporción queda por debajo de τ. (siguiente) Simulación tras simulación, el árbol crece hacia las acciones garantizadas más prometedoras. Una rama podada muestra sus partículas fuera del ODD y luego desaparece; nunca se expande. Miren este nodo: una partícula de cada diez está fuera, la proporción se mantiene por encima de τ, así que la acción sigue garantizada. (siguiente) Solo se ejecuta la mejor acción garantizada, se reconstruye la creencia y la búsqueda empieza de nuevo.",
      video: { src: A + "pomcp.mp4?v=3", parts: [[30.6, "Búsqueda de Monte Carlo, una simulación a la vez"], [46.0, "El árbol crece donde importa"], [59.37, "Ejecutar, reconstruir la creencia, buscar de nuevo"]] } },

    // ================================================================ 6. C4 · validation in simulation and on the vehicle
    { id: "v-intent", type: "video", scrub: true, sec: "c3", c: ["C3", "C4"], time: 50,
      title: "Un caso práctico, las intenciones de los otros vehículos",
      notes: "Un caso práctico, en simulación. El vehículo estima la intención de los demás: la flecha la muestra. Caso de uso 1, un cut-in: el auto que va detrás del camión está a punto de meterse a nuestro carril, pero todavía no se ha movido. Algunas partículas contienen ese cut-in; el planificador evalúa cada futuro posible con sus consecuencias, y cambia de carril antes de que el auto lo haga. Caso de uso 2, un vehículo que entra a la autopista: el vehículo ego le deja espacio.",
      video: { src: V + "intentions_sim.mp4", parts: [[0.0, "Un auto que se mete al carril (cut-in) y otro que entra a la autopista"]] } },

    { id: "r-forecast", sec: "c3", c: ["C3", "C4"], kicker: "Ejemplo · pronóstico de niebla erróneo", time: 90, steps: 2,
      title: "Con un pronóstico erróneo, el ODD-POMDP atraviesa la niebla en el 93 % de las ejecuciones",
      notes: "La situación. El horizonte electrónico anuncia un banco de niebla, pero la niebla real empieza antes, o es más densa, de lo anunciado. El ODD-MDP toma el pronóstico como exacto. El ODD-POMDP mantiene 32 hipótesis sobre dónde empieza la niebla y qué tan densa es, corregidas a bordo con la visibilidad medida. (1) El umbral tau fija qué tan prudente es el planificador: aquí vemos la velocidad máxima a la que mantener carril sigue garantizado, antes de la niebla anunciada. Con tau igual a 0,5, casi como con el pronóstico exacto; con 0,9, la desaceleración empieza antes; con 1, todavía antes y a menor velocidad, demasiado conservador. Elegimos 0,9. (2) Resultados sobre 100 ejecuciones por planificador, con las mismas semillas. El ODD-MDP llega demasiado rápido en la mitad de las ejecuciones y termina con una maniobra de riesgo mínimo, una MRM: atraviesa la niebla en 47 ejecuciones. El ODD-POMDP desacelera antes y atraviesa la niebla en 93. Ninguna colisión para ninguno de los dos planificadores. ¿Por qué? El ODD-MDP entra a la niebla real a unos 90 km/h sea cual sea su densidad, porque confía en el pronóstico. El ODD-POMDP se adapta: unos 68 km/h cuando la niebla es más densa de lo anunciado, 86 cuando es más ligera. Casi toda la diferencia viene de las nieblas más densas: el ODD-MDP atraviesa 4 de 54, el ODD-POMDP 54 de 54. El ODD-POMDP empieza a desacelerar entre 500 y 700 m antes de la niebla real, el ODD-MDP solo unos 300 m antes. Y el MCE hace que la búsqueda sobre la creencia sea asequible: antes de la niebla casi no poda nada, en la rampa de visibilidad elimina cerca de la mitad del árbol, y dentro de la niebla cerca de dos tercios de los estados nunca se construyen, porque las acciones que no están garantizadas para el 90 por ciento de las partículas nunca se expanden.",
      backups: ["r-forecast-tau", "b-conf"],
      html: `<div class="row grow" style="gap:22px;align-items:stretch">
        <div class="col" style="flex:1.1 1 0;gap:16px;min-height:0">
          <div class="card col tight" style="gap:8px"><h4 style="margin:0">La niebla llega antes, o más densa, de lo anunciado</h4>
            <img src="${F}forecast_situation.png?v=2" alt="El horizonte electrónico anuncia una niebla más adelante que la real" style="width:100%;border-radius:10px"></div>
          <div class="card col tight grow" data-step="1" style="gap:6px;min-height:0"><h4 style="margin:0">Velocidad máxima con mantener carril (Keep Lane) garantizado, para cada <i class="m" style="text-transform:none">τ</i></h4>
            <div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}admissible_speed.png" alt="Velocidad máxima con mantener carril garantizado antes de la niebla anunciada, pronóstico exacto y tres umbrales" style="max-width:100%;max-height:100%;object-fit:contain"></div></div>
        </div>
        <div class="col" data-step="2" style="flex:0.9 1 0;gap:16px">
          <div class="card col" style="gap:14px;justify-content:center;flex:1"><h4 style="margin:0">Atraviesa la niebla, 100 ejecuciones</h4>
            <div class="sbars">
              <div class="sb"><b>ODD-MDP</b><div class="sbt"><span class="pass" style="flex:47">47</span><span class="mrm" style="flex:53">53</span></div></div>
              <div class="sb hl"><b>ODD-POMDP</b><div class="sbt"><span class="pass" style="flex:93">93</span><span class="mrm" style="flex:7">7</span></div></div>
            </div>
            <div class="sleg"><span><i class="pass"></i>Atraviesa la niebla</span><span><i class="mrm"></i>Se detiene (MRM)</span></div></div>
          <div class="card col tight" style="gap:8px"><h4 style="margin:0">Velocidad media al entrar a la niebla real</h4>
            <table class="tbl" style="font-size:22px"><tr><th>Niebla real</th><th class="c">ODD-MDP</th><th class="c">ODD-POMDP</th></tr>
              <tr><td>Más densa de lo anunciado</td><td class="c">90.8 km/h</td><td class="c"><b style="color:var(--ok)">68.3 km/h</b></td></tr>
              <tr><td>Más ligera de lo anunciado</td><td class="c">90.1 km/h</td><td class="c">86.1 km/h</td></tr>
              <tr class="hl"><td><b>Todas las ejecuciones</b></td><td class="c">90.5 km/h</td><td class="c"><b>76.5 km/h</b></td></tr></table></div>
          <div class="row" style="gap:16px">
            <div class="card tight stat grow"><span class="v ok" style="font-size:36px">≈ 600 m <span style="font-size:22px;color:var(--mute)">vs 300 m</span></span><span class="l">inicio de la desaceleración antes de la niebla real, ODD-POMDP vs ODD-MDP</span></div>
            <div class="card tight stat grow"><span class="v ok" style="font-size:36px">≈ 2/3</span><span class="l">menos estados explorados por el ODD-POMDP dentro de la niebla, gracias al MCE</span></div></div>
        </div></div>` },

    { id: "sec-concl", type: "section", sec: "concl", dark: true, title: "Conclusión y perspectivas", time: 10 },

    { id: "evidence", sec: "concl", kicker: "Conclusión", time: 75,
      title: "Contribuciones de esta tesis",
      notes: "Para concluir, las contribuciones de esta tesis. Primero, la arquitectura ODD-aptive, un marco de toma de decisiones táctica para vehículos fail-operational, construido sobre un principio: la capacidad precede a la elección. Segundo, el estimador de capacidad de maniobra, el MCE: una definición de la capacidad decisional de una maniobra, evaluada con habilidades de percepción, razonamiento y acción, es decir Sense, Think y Act, en el estado actual y en los estados predichos. Tercero, el MDP restringido por el ODD, donde solo se consideran maniobras garantizadas, con una función de recompensa orientada a la operatividad, que conserva márgenes y una estrategia de respaldo al alcance. Cuarto, su extensión a la observabilidad parcial, el POMDP restringido por el ODD, resuelto en línea con un POMCP restringido por el ODD: una acción está garantizada para una proporción tau de las partículas. Quinto, una metodología de validación, con los escenarios de visibilidad reducida, salida de la autopista y errores de pronóstico, en simulación y en un vehículo prototipo en el lazo.",
      html: `<ul class="chk grow big">
          <li>Propuesta de la <b>arquitectura ODD-aptive</b> para la toma de decisiones táctica <i>fail-operational</i></li>
          <li>Propuesta del <b>estimador de capacidad de maniobra (MCE)</b>
            <ul><li>definición de la capacidad decisional de una maniobra</li>
              <li>evaluación mediante habilidades de percibir, razonar y actuar (Sense, Think, Act), en estados actuales y predichos</li></ul></li>
          <li>Formulación del <b>MDP restringido por el ODD</b>, con una función de recompensa orientada a la operatividad</li>
          <li>Extensión a la observabilidad parcial con el <b>POMDP restringido por el ODD</b>, resuelto en línea</li>
          <li>Propuesta de una <b>metodología de validación</b> para la toma de decisiones ODD-aptive
            <ul><li>escenarios de simulación con visibilidad reducida, salida de la autopista y pronóstico incierto</li>
              <li>varios experimentos en un vehículo prototipo</li></ul></li>
        </ul>` },

    { id: "perspectives", cite: ["kuhn2021introspective", "rabiee2023introspective", "alshiekh2018shielding", "krasowski2020safe", "kuehn2017takeover", "krajewski2018highd"], sec: "concl", kicker: "Perspectivas", time: 60,
      title: "Perspectivas",
      notes: "Cuatro líneas de investigación. Primero, la extensión del dominio operacional y de las habilidades evaluadas: otros dominios, por ejemplo las vías urbanas, mediante nuevas habilidades y maniobras; y habilidades de actuación, para monitorear el frenado, la dirección y la propulsión; el planificador sigue siendo el mismo. Segundo, el aprendizaje: de las capacidades, porque muchas habilidades se basan en algoritmos entrenados, y los enfoques introspectivos aprenden dónde el vehículo es capaz; y de la política, con el conjunto de maniobras garantizadas actuando como un escudo sobre un agente que aprende. Tercero, hoy garantizamos una estrategia de respaldo, la maniobra de riesgo mínimo. La otra es la retoma del control por el conductor. Gracias a la anticipación, el sistema sabe cuándo se acerca una salida del ODD, así que puede pedirle al conductor que retome el control con antelación, con tiempo para recuperar la conciencia de la situación, en lugar de las retomas repentinas de muchos sistemas actuales. Cuarto, una predicción del tráfico circundante que tenga en cuenta las interacciones, datos de conducción naturalista como highD, y luego la validación en tráfico real.",
      html: `<div class="g2 grow persp">
          <div class="card col"><h4><span class="num-badge sm">1</span>Extensión del dominio operacional y de las habilidades evaluadas</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg">
  <text x="85" y="18" text-anchor="middle" class="pt">Hoy</text><text x="255" y="18" text-anchor="middle" class="pt">Extensión</text>
  <rect x="10" y="28" width="150" height="70" rx="10" fill="#eef3f8"/><text x="85" y="54" text-anchor="middle" class="pl">Autopista</text>
  <text x="85" y="80" text-anchor="middle" class="ps">Percibir · Razonar</text>
  <rect x="180" y="28" width="150" height="70" rx="10" fill="none" stroke="#1e8c3c" stroke-width="2.5" stroke-dasharray="7 5"/><text x="255" y="54" text-anchor="middle" class="pl" fill="#1e8c3c">Vías urbanas</text>
  <text x="255" y="80" text-anchor="middle" class="ps" fill="#1e8c3c">+ habilidades, maniobras</text>
  <path d="M162 63 H176" stroke="#063669" stroke-width="3" marker-end="url(#pa1)"/>
  <rect x="10" y="112" width="320" height="68" rx="10" fill="#eef3f8"/>
  <text x="20" y="136" class="ps">Actuar</text>
  <g font-size="15"><rect x="110" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="135" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Freno</text><rect x="166" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="191" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Giro</text><rect x="222" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="247" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Motor</text><rect x="278" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="303" y="138" text-anchor="middle" class="px" fill="#1e8c3c">HMI</text></g>
  <text x="170" y="168" text-anchor="middle" class="ps mu">monitoreados como habilidades del MCE</text>
  <defs><marker id="pa1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs></svg><p>Nuevos dominios con nuevas habilidades y maniobras, habilidades de actuación para los subsistemas del vehículo, el planificador sin cambios </p></div></div>
          <div class="card col"><h4><span class="num-badge sm">2</span>Aprendizaje de las capacidades y de la política</h4><div class="row" style="gap:14px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg half">
  <rect x="20" y="22" width="305" height="160" rx="10" fill="#fbf3f3"/>
  <ellipse cx="150" cy="100" rx="120" ry="62" fill="#e9f4ec" stroke="#1e8c3c" stroke-width="2.5" stroke-dasharray="8 5"/>
  <circle cx="99" cy="106" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="137" cy="115" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="211" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="34" cy="147" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="105" cy="63" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="319" cy="96" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="273" cy="97" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="215" cy="51" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="214" cy="152" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="182" cy="134" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="225" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="250" cy="113" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="117" cy="34" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="281" cy="96" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="238" cy="153" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="237" cy="159" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="145" cy="142" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="159" cy="161" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="285" cy="44" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="69" cy="60" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="310" cy="91" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="212" cy="72" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="177" cy="84" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="132" cy="112" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="199" cy="157" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="228" cy="160" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="278" cy="169" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="225" cy="53" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="280" cy="165" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="292" cy="110" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="237" cy="60" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="271" cy="110" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="113" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="278" cy="169" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="56" cy="142" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="149" cy="51" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="115" cy="138" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="283" cy="36" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="208" cy="36" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="238" cy="76" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="285" cy="167" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="177" cy="170" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="120" cy="41" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="204" cy="34" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="87" cy="87" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="207" cy="52" r="4.5" fill="#1e8c3c" opacity="0.85"/>
  <text x="150" y="104" text-anchor="middle" class="pl" fill="#1e8c3c">capaz</text>
  <text x="322" y="176" text-anchor="end" class="ps" fill="#c82828" stroke="#fbf3f3" stroke-width="5" paint-order="stroke">no capaz</text>
  <text x="172" y="16" text-anchor="middle" class="ps mu">datos de conducción registrados · frontera aprendida</text></svg><svg viewBox="0 0 340 190" class="psvg half">
  <defs><marker id="pa3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs>
  <rect x="8" y="60" width="92" height="52" rx="10" fill="#fff" stroke="#063669" stroke-width="2.5"/><text x="54.0" y="92.0" text-anchor="middle" class="pl" fill="#063669">Agente</text>
  <rect x="124" y="46" width="96" height="80" rx="10" fill="#e9f4ec" stroke="#1e8c3c" stroke-width="2.5"/>
  <text x="172" y="78" text-anchor="middle" class="pl" fill="#1e8c3c">Escudo</text><text x="172" y="104" text-anchor="middle" class="pm" fill="#1e8c3c">A<tspan font-size="0.65em" dy="5">ens</tspan><tspan dy="-5">(s)</tspan></text>
  <rect x="244" y="60" width="90" height="52" rx="10" fill="#fff" stroke="#063669" stroke-width="2.5"/><text x="289.0" y="92.0" text-anchor="middle" class="pl" fill="#063669">Vehículo</text>
  <path d="M100 86 H120" stroke="#063669" stroke-width="3" marker-end="url(#pa3)"/><text x="110" y="76" text-anchor="middle" class="ps">a</text>
  <path d="M220 86 H240" stroke="#063669" stroke-width="3" marker-end="url(#pa3)"/>
  <path d="M289 112 V160 H54 V116" fill="none" stroke="#063669" stroke-width="2.5" marker-end="url(#pa3)"/><text x="172" y="178" text-anchor="middle" class="ps">estado, recompensa</text>
  <text x="172" y="30" text-anchor="middle" class="ps mu">solo se exploran maniobras garantizadas</text></svg></div><p class="pl2">Aprender dónde el vehículo es capaz ${R("kuhn2021introspective", "rabiee2023introspective")}, y aprender la política con las maniobras garantizadas como escudo ${R("alshiekh2018shielding", "krasowski2020safe")}</p></div>
          <div class="card col"><h4><span class="num-badge sm">3</span>Retoma del control anticipada, un aviso oportuno al conductor</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 196" class="psvg">
  <defs><marker id="pa5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs>
  <rect x="10" y="70" width="230" height="40" rx="8" fill="#e9f4ec"/><rect x="240" y="70" width="90" height="40" rx="8" fill="#fbecec"/>
  <text x="70" y="95" text-anchor="middle" class="ps" fill="#1e8c3c">dentro del ODD</text><text x="285" y="95" text-anchor="middle" class="ps" fill="#c82828">fuera del ODD</text>
  <line x1="10" y1="135" x2="330" y2="135" stroke="#063669" stroke-width="2.5" marker-end="url(#pa5)"/>
  <circle cx="30" cy="135" r="6" fill="#063669"/><text x="30" y="158" text-anchor="middle" class="ps">ahora</text>
  <line x1="240" y1="62" x2="240" y2="140" stroke="#c82828" stroke-width="2.5" stroke-dasharray="5 4"/><text x="240" y="158" text-anchor="middle" class="ps" fill="#c82828">anticipada</text>
  <path d="M120 135 V48" stroke="#e8912d" stroke-width="3"/><circle cx="120" cy="40" r="15" fill="#e8912d"/><text x="120" y="46" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Montserrat, sans-serif">!</text>
  <text x="142" y="36" class="ps" fill="#e8912d">pedido de retomar el control</text>
  <path d="M126 178 H232" stroke="#e8912d" stroke-width="2"/><text x="180" y="190" text-anchor="middle" class="ps mu">tiempo para recuperar la atención</text></svg><p>La salida del ODD anticipada permite pedir al conductor que retome el control con antelación, en lugar de una retoma repentina ${R("kuehn2017takeover")}</p></div></div>
          <div class="card col"><h4><span class="num-badge sm">4</span>Predicción con interacciones y tráfico real</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg">
  <rect x="5" y="40" width="330" height="140" rx="10" fill="#3e434b"/>
  <line x1="5" y1="86" x2="335" y2="86" stroke="#e6e6ee" stroke-width="2" stroke-dasharray="14 10"/>
  <line x1="5" y1="134" x2="335" y2="134" stroke="#e6e6ee" stroke-width="2" stroke-dasharray="14 10"/>
  <path d="M190 118 C230 118 250 118 310 118" fill="none" stroke="#e8912d" stroke-width="4" opacity="0.9"/><path d="M190 118 C230 118 250 82 310 82" fill="none" stroke="#e8912d" stroke-width="3" opacity="0.6"/><path d="M190 118 C230 118 250 150 310 150" fill="none" stroke="#e8912d" stroke-width="2" opacity="0.4"/>
  <rect x="43.0" y="149.0" width="34" height="18" rx="5" fill="#063669"/><rect x="153.0" y="109.0" width="34" height="18" rx="5" fill="#a5afb7"/><rect x="233.0" y="53.0" width="34" height="18" rx="5" fill="#a5afb7"/>
  <path d="M78 158 C120 158 130 118 150 118" fill="none" stroke="#1e8c3c" stroke-width="3" stroke-dasharray="6 5"/>
  <text x="170" y="24" text-anchor="middle" class="ps mu">interacciones, reacción a la maniobra del ego</text></svg><p>Modelos de tráfico más ricos, datos naturalistas y luego pruebas en tráfico real, en vías abiertas ${R("krajewski2018highd")}</p></div></div>
        </div>` },

    { id: "publications", nocount: true, sec: "concl", kicker: "Publicaciones", time: 15,
      title: "Publicaciones",
      notes: "Las publicaciones de este trabajo.",
      html: `<div class="col grow" style="justify-content:center;gap:26px">
        ${[["Revista", "Context-Aware and Reliable Long-Term Decision-Making for Safe Intelligent Vehicles: A Survey", "IEEE Transactions on Intelligent Vehicles, 10(12), pp. 5288–5307, 2025", "Estado del arte"],
           ["Congreso", "ODD-Based Long-Term Decision-Making for Intelligent Vehicles", "IEEE Intelligent Vehicles Symposium (IV), pp. 1215–1221, Cluj-Napoca, Romania, 2025", "C2"],
           ["Congreso", "Assessing the Decisional Capability for an ODD-Compliant Automatic Lane Change System via Sense-Think-Act Paradigm", "12th IFAC Symposium on Intelligent Autonomous Vehicles (IAV), IFAC-PapersOnLine 59(3), pp. 162–167, Phoenix, USA, 2025", "C1"]]
          .map(([k, t, v, c]) => `<div class="card row" style="align-items:center;gap:28px"><span class="pill ${k === "Revista" ? "" : "line"}" style="min-width:150px;justify-content:center">${k}</span>
            <div class="grow"><div style="font-weight:700;color:var(--navy);font-size:26px;line-height:1.3">${t}</div><div class="small mute">R. Cardenas, L. Adouane, C. Zinoune, M.-A. Benloucif · ${v}</div></div><span class="pill gray">${c}</span></div>`).join("")}
        </div>` },

    { id: "thanks", nocount: true, type: "thanks", sec: "concl", dark: true, title: "Gracias", time: 0,
      notes: "Muchas gracias. Con gusto respondo sus preguntas. También pueden escribirme, o encontrarme en LinkedIn.",
      html: `<video class="bg" muted playsinline preload="none" data-src="${V}fog.mp4" data-start="81" aria-hidden="true"></video><div class="stand"><div class="big">Gracias</div><div class="rule"></div><div class="sub">Preguntas y discusión</div>
        <div class="contact"><span><b>✉</b>rhandy.cardenas-curo@hds.utc.fr</span><span><b>in</b>linkedin.com/in/rhandy-cardenas</span></div></div>` },

  ];

  // ================================================================ appendix
  const backups = [
    { id: "bindex", type: "bindex", sec: "backup", title: "Anexos", kicker: "Para las preguntas" },

    { id: "b-assumptions", sec: "backup", kicker: "Appendix", title: "Working assumptions",
      html: `<div class="card grow"><ul class="list" style="font-size:27px;gap:18px">
          <li>The ODD and its requirements are specified in advance. Only the decisions adapt</li>
          <li>A predefined set of maneuvers, whose availability is assessed in each situation</li>
          <li>Ego, traffic and context come from upstream perception, localization, maps and fusion</li>
          <li>Capabilities that are not assessed, Act skills included, are assumed fulfilled</li>
          <li>Prediction models exist over a finite horizon; future operability is conditional on them</li>
          <li>Tactical decisions only, trajectory and control are downstream</li></ul></div>` },

    { id: "b-cost", sec: "backup", kicker: "Appendix", title: "Computational cost of one planning cycle",
      html: `<div class="g4">
          <div class="card stat"><span class="v">366</span><span class="l">states in the median ODD-MDP tree, four steps (p95 437, max 535)</span></div>
          <div class="card stat"><span class="v">25 ms</span><span class="l">median build and solve of the ODD-MDP (p95 38.8 ms, max 107 ms)</span></div>
          <div class="card stat"><span class="v">≈ 220–242 ms</span><span class="l">median ODD-POMDP cycle, 16 particles, at most 400 simulations</span></div>
          <div class="card stat"><span class="v">0.3 s</span><span class="l">time budget of the ODD-POMDP cycle</span></div></div>
        <div class="takeaway">Both planners run within the replanning period of 200 to 300 ms.</div>` },

    { id: "b-mrm", cite: ["sae2021taxonomy", "iso2020iso4804"], sec: "backup", kicker: "Appendix", title: "Three notions of MRM, and how they relate",
      html: `<div class="g2 grow">
          <div class="card ok"><h3>Ensured MRM</h3><div class="eq">MRM ∈ ${Aens()}</div><p>Its skills are fulfilled in <i class="m">s</i>, so <i class="m">s</i> is a safe state.</p></div>
          <div class="card accent"><h3>Reachable MRM</h3><div class="eq">𝟙<sub>MRM</sub>(<i>s</i>) = 1</div><p>An MRM is reachable from <i class="m">s</i>. Used by the fallback term after the time threshold.</p></div>
          <div class="card bad"><h3>Required MRM</h3><div class="eq">${Uens()} = ∅</div><p>No maneuver is ensured, a fallback is required ${R("sae2021taxonomy", "iso2020iso4804")}.</p></div>
          <div class="card amber"><h3>Fail-operational</h3><div class="eq">∀<i>k</i> ∈ {0, …, <i>H</i>}, <i>s<sub>k</sub></i> ∈ <i>S</i><sub>safe</sub></div><p>Pursued jointly by the filter and the reward, not imposed as a hard constraint.</p></div>
        </div>` },

    { id: "b-fallback", sec: "backup", kicker: "Appendix", title: "Fallback term, its time threshold and the horizon",
      html: `<div class="card eqbox"><div class="eq"><i>R</i><sub>time</sub>(<i>s</i>) = −[<i>t</i><sub>pred</sub>(<i>s</i>) − <i>T</i><sub>thr</sub>]<sup>+</sup> (1 − 𝟙<sub>MRM</sub>(<i>s</i>))</div></div>
        <div class="g4">
          <div class="card stat"><span class="v" style="font-size:40px">Threshold</span><span class="l">future time from which an MRM must remain reachable</span></div>
          <div class="card stat"><span class="v" style="font-size:40px">15 s · 10 s</span><span class="l">horizon, then threshold, in an example</span></div>
          <div class="card stat"><span class="v" style="font-size:40px">14–20 s</span><span class="l">horizon of four maneuvers in the validation</span></div>
          <div class="card stat"><span class="v" style="font-size:40px">20 s</span><span class="l">time budget to reach a minimal risk condition, Level 3</span></div></div>
        <div class="card grow"><ul class="list">
          <li>Before the threshold the term is zero, so the MRM may be briefly out of reach</li>
          <li>After it, every second without a reachable MRM is penalized, with the largest weight after collisions</li>
          <li>Safe states are pursued through the filter and this reward</li></ul></div>` },

    { id: "b-transition", sec: "backup", kicker: "Appendix", title: "One predicted successor per action",
      html: `<div class="row grow"><div class="col grow">
          <div class="card eqbox"><div class="eq"><i>ŝ</i>′ = <i>f</i>(<i>s</i>, <i>a</i>)</div><div class="eq"><i>P</i>(<i>s</i>′|<i>s</i>, <i>a</i>) = 1 for the predicted successor</div></div>
          <div class="card grow"><ul class="list">
            <li>Surrounding vehicles keep their lane and acceleration</li>
            <li>Ego vehicle follows its maneuver, ACC behind a leader</li>
            <li>Operational domain read from the electronic horizon</li>
            <li>Uncertainty on states, intentions and forecasts is handled by the ${go("pomdp-sources", "ODD-POMDP")}</li></ul></div></div>
        <div class="card col grow">${fig("state_frame.jpg", "State frame")}</div></div>` },

    { id: "b-vi", cite: ["bellman1957dynamic"], sec: "backup", kicker: "Appendix", title: "Value iteration on the tree of ensured states",
      html: `<div class="row grow"><div class="card grow"><ul class="list">
          <li>The tree of ensured states is built first, up to four steps</li>
          <li>The reward is evaluated on the successor state</li>
          <li>On a finite tree, value iteration converges to the backward induction from the leaves ${R("bellman1957dynamic")}</li>
          <li>The policy is the best ensured action at the root, and only that action is executed</li></ul></div>
        <div class="card col grow">${fig("tree.png", "Tree of ensured states")}</div></div>` },

    { id: "b-explain", sec: "backup", kicker: "Appendix", title: "Explaining a decision against keep lane, term by term",
      notes: "Because the planner is model-based, a decision can be explained. The reward is a weighted sum of named terms and the tree is explicit, so every value splits term by term. The reference is the nominal policy, keep the lane and the set speed, rolled out in the same model over the same horizon: the explanation answers the question a person asks, why this rather than carrying on. Short term, the first action against keep lane. Long term, the whole plan against the nominal plan. The term that gains most is the main reason; the terms that lose are the trade-off. Two levels: if keep lane is no longer ensured, the explanation is the capability, and the MCE names the skill lost and the context; if it is still ensured, the explanation is the choice, given by the terms. The bars are schematic, not measured.",
      html: `<div class="row grow xpl">
        <div class="col" style="flex:1 1 0">
          <div class="card tight"><h4>Why it can be explained</h4><ul class="list small">
            <li><b>Explicit model</b>, the tree of ensured states is built at every cycle</li>
            <li><b>Named reward terms</b>, every value splits term by term</li></ul>
            <div class="eq"><i>Q</i>(<i>s</i><sub>0</sub>, <i>a</i>) = Σ<sub><i>k</i></sub> <i>W<sub>k</sub></i> <i>Q<sub>k</sub></i>(<i>s</i><sub>0</sub>, <i>a</i>), &nbsp; <i>Q<sub>k</sub></i>(<i>s</i><sub>0</sub>, <i>a</i>) = Σ<sub><i>t</i>=0</sub><sup><i>H</i></sup> <i>γ<sup>t</sup></i> <i>R<sub>k</sub></i>(<i>s<sub>t</sub></i>, <i>a<sub>t</sub></i>)</div></div>
          <div class="card tight"><h4>Reference, the nominal policy</h4>
            <div class="eq"><i>π</i><sub>nom</sub>(<i>s</i>) = (KL, <i>θ</i> = 0), &nbsp; <i>Q<sub>k</sub></i><sup>nom</sup>(<i>s</i><sub>0</sub>) = Σ<sub><i>t</i></sub> <i>γ<sup>t</sup></i> <i>R<sub>k</sub></i>(<i>s<sub>t</sub></i><sup>nom</sup>, <i>a</i><sub>nom</sub>)</div>
            <ul class="list small">
            <li>Keep the lane and the set speed, if nothing calls for a change</li>
            <li>The question a person asks, <b>why this rather than carrying on?</b></li>
            <li>Same model, same horizon, same terms</li></ul></div>
          <div class="card tight grow"><h4>Two levels</h4><ul class="list small">
            <li><span class="pill ok">Capability</span> Keep lane no longer ensured, the MCE names the skill lost and its cause (${go("dcap", "C1")})</li>
            <li><span class="pill">Choice</span> Keep lane still ensured, the terms say what the plan gains and pays (${go("reward", "C2")})</li></ul></div>
        </div>
        <div class="col" style="flex:1.08 1 0">
          <div class="card tight"><h4>Short term and long term</h4>
            <div class="eqrow"><div class="eq"><i>δ<sub>k</sub></i> = <i>W<sub>k</sub></i> [ <i>R<sub>k</sub></i>(<i>s</i><sub>0</sub>, <i>a</i>*) − <i>R<sub>k</sub></i>(<i>s</i><sub>0</sub>, <i>a</i><sub>nom</sub>) ]</div><span><b>short term</b>, the first action</span></div>
            <div class="eqrow"><div class="eq"><i>Δ<sub>k</sub></i> = <i>W<sub>k</sub></i> [ <i>Q<sub>k</sub></i>(<i>s</i><sub>0</sub>, <i>a</i>*) − <i>Q<sub>k</sub></i><sup>nom</sup>(<i>s</i><sub>0</sub>) ]</div><span><b>long term</b>, the whole plan</span></div>
            <div class="eqrow"><div class="eq"><i>k</i>* = argmax<sub><i>k</i></sub> <i>Δ<sub>k</sub></i> &nbsp;·&nbsp; { <i>k</i> : <i>Δ<sub>k</sub></i> &lt; 0 }</div><span>the <b>main reason</b> and the <b>trade-off</b></span></div>
            <p class="xs mute" style="margin:4px 0 0">Σ<sub><i class="m">k</i></sub> <i class="m">Δ<sub>k</sub></i> = <i class="m">Q</i>(<i class="m">s</i><sub>0</sub>, <i class="m">a</i>*) − <i class="m">Q</i><sup>nom</sup>(<i class="m">s</i><sub>0</sub>) ≥ 0 whenever keep lane stays ensured, since the nominal plan is one branch of the tree</p></div>
          <div class="card tight grow"><h4>Reading of scenario 1, with traffic (${go("fog-b", "fog")}) · schematic</h4>
            <div class="xbars">
              <span class="lb main">Fallback <i class="m">R</i><sub>time</sub></span><span class="ng"></span><span class="ps"><i style="width:92%"></i></span>
              <span class="lb">Operability <i class="m">R</i><sub>op</sub></span><span class="ng"></span><span class="ps"><i style="width:38%"></i></span>
              <span class="lb">Risk <i class="m">R</i><sub>risk</sub></span><span class="ng"></span><span class="ps"><i style="width:6%"></i></span>
              <span class="lb">Lane change cost</span><span class="ng"><i style="width:16%"></i></span><span class="ps"></span>
              <span class="lb">Progress <i class="m">R</i><sub>speed</sub></span><span class="ng"><i style="width:44%"></i></span><span class="ps"></span>
              <span></span><span class="ax">pays</span><span class="ax r">gains</span></div>
            <div class="xsay">“I return to the right lane before the fog <b>because the hard shoulder must stay reachable</b> there. It costs speed behind the trucks, and one lane change.”</div>
            <p class="xs mute" style="margin:0">Bars <i class="m">Δ<sub>k</sub></i> drawn to illustrate the reading, not measured values</p></div>
        </div></div>` },

    { id: "v-exit", type: "video", scrub: true, sec: "backup", kicker: "Appendix", time: 140,
      title: "Scenario 2: preparing a highway exit",
      notes: "The hypotheses of the exit scenario, then a run of ODD-aptive: it keeps overtaking after the announcement and prepares the exit during the last kilometre.",
      video: { src: V + "exit.mp4", parts: [[12.0, "The electronic horizon announces the exit"], [19.0, "Slower traffic invites overtaking"], [27.75, "The exit is a route objective, not a rule"], [38.5, "Level 2: the driver remains the fallback"], [51.5, "Keep overtaking, then return in time"], [63.5, "The simulations, and how to read the display"], [80.75, "A run of ODD-aptive up to the exit"]] } },

    { id: "exit", sec: "backup", kicker: "Appendix", time: 50,
      title: "The exit is taken in 100 of 100 runs, while still overtaking",
      notes: "The vehicle keeps overtaking after the announcement and prepares the exit during the last kilometre, with no rule imposing a lane at a given distance. The preparation emerges from the exploration of predicted states and from the reward.",
      backups: ["b-exit", "b-conf"],
      html: `<div class="row grow">
        <div class="card col tight" style="flex:0.7 1 0">${fig("exit_scenario.png", "Highway exit scenario")}</div>
        <div class="col grow">
          <div class="card small">Exit announced 2 km ahead, dense traffic<br>A <b>route objective</b> in the reward, not a rule</div>
          <div class="card tight grow">${fig("exit_lane_occupancy.png", "Lane occupancy before the exit")}</div>
          <div class="g4">
            <div class="card tight stat"><span class="v ok" style="font-size:30px">100 / 100</span><span class="l">exits taken</span></div>
            <div class="card tight stat"><span class="v" style="font-size:30px">40</span><span class="l">overtakings after the announcement</span></div>
            <div class="card tight stat"><span class="v" style="font-size:30px">1230 → 618 m</span><span class="l">first exit decision, then final return</span></div>
            <div class="card tight stat"><span class="v" style="font-size:30px">84 → 103 km/h</span><span class="l">mean speed, without then with overtaking</span></div>
          </div>
        </div></div>` },

    // ================================================================ 7. conclusion
    { id: "r-noisy", sec: "backup", kicker: "Appendix", time: 50,
      title: "Under noisy perception, the belief keeps a safe gap",
      notes: "With noise, the ODD-MDP is outside the right lane at the fog entry in 13 runs, the ODD-POMDP in 6. No collision in any run. The gain comes from evaluating each lane change over several hypotheses.",
      html: `<div class="row grow">
        <div class="card col" style="flex:1.25 1 0">${fig("noisy_frames.png", "Noisy perception frames, ODD-MDP and ODD-POMDP")}</div>
        <div class="col grow">
          <div class="card small">Car behind at 102 km/h, seen at 108<br><b>ODD-MDP</b> rejects the gap<br><b>ODD-POMDP</b> changes lane 430 m before the fog</div>
          <div class="card tight stat"><span class="v" style="font-size:42px">13 → 6</span><span class="l">runs outside the right lane at the fog, MDP then POMDP</span></div>
          <div class="card tight stat"><span class="v ok" style="font-size:42px">85 → 94</span><span class="l">runs in the right lane and operable</span></div>
          <div class="card tight stat"><span class="v" style="font-size:42px">236 → 367 m</span><span class="l">return starts earlier before the fog</span></div>
          <p class="xs mute" style="margin:0">Same 100 seeds for both planners</p>
        </div></div>` },

    { id: "smargin", cite: ["CARDENAS2025162"], sec: "backup", kicker: "Appendix", time: 75, steps: 2,
      title: "Ensured, but how far from the boundary?",
      notes: "After the window closes, only Keep Lane is ensured: the blue curve is its forward sensing boundary. In fog, with a reduced perception range, the vehicle may drive up to the highest speed for which the skill holds: ensured, but on the edge. (1) Nothing forces it to stay there: by slowing down it moves away from the boundary, horizontally in this plane; the range it has, d_PE, becomes larger than the range it needs at its speed, d_req of v_ego, by a factor m1. (2) Slowing down more, by a larger factor m2. This is the strategic margin m: d_PE at least m times d_req of v_ego. The designer sets m: m equal to 1 drives on the boundary, larger values keep the vehicle further inside, at the cost of a more conservative behavior. The largest possible value is reached when the vehicle is stopped, v_ego equal to 0, where the requirement is minimal. It is a preference used by the planner in the reward, not a second boundary.",
      backups: ["b-margin"],
      html: `<div class="row grow">
        <div class="card col mgcard" style="flex:1.3 1 0"><h4>Keep Lane, forward sensing skill</h4>
          <svg class="mgplot" viewBox="0 0 1000 740" role="img" aria-label="Forward sensing skill of Keep Lane: the state slides away from the capability boundary as the speed decreases">
<defs><marker id="mg-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#063669"/></marker></defs>
<path class="reg" d="M96.0,533.4 L100.4,532.2 L104.8,531.0 L109.3,529.8 L113.7,528.5 L118.1,527.3 L122.5,526.1 L126.9,524.9 L131.4,523.6 L135.8,522.4 L140.2,521.2 L144.6,520.0 L149.0,518.8 L153.5,517.5 L157.9,516.3 L162.3,515.1 L166.7,513.9 L171.1,512.6 L175.6,511.4 L180.0,510.2 L184.4,509.0 L188.8,507.8 L193.2,506.5 L197.7,505.3 L202.1,504.1 L206.5,502.9 L210.9,501.6 L215.3,500.4 L219.8,499.2 L224.2,498.0 L228.6,496.8 L233.0,495.5 L237.4,494.3 L241.9,493.1 L246.3,491.9 L250.7,490.6 L255.1,489.4 L259.5,488.2 L264.0,487.0 L268.4,485.8 L272.8,484.5 L277.2,483.3 L281.6,482.1 L286.1,480.9 L290.5,479.6 L294.9,478.4 L299.3,477.2 L303.7,476.0 L308.2,474.8 L312.6,473.5 L317.0,472.3 L321.4,471.1 L325.8,469.9 L330.3,468.6 L334.7,467.4 L339.1,466.2 L343.5,465.0 L347.9,463.8 L352.4,462.5 L356.8,461.3 L361.2,460.1 L365.6,458.9 L370.0,457.6 L374.5,456.4 L378.9,455.2 L383.3,454.0 L387.7,452.8 L392.1,451.5 L396.6,450.3 L401.0,449.1 L405.4,447.9 L409.8,446.6 L414.2,445.4 L418.7,444.2 L423.1,443.0 L427.5,441.8 L431.9,440.5 L436.3,439.3 L440.8,438.1 L445.2,436.9 L449.6,435.6 L454.0,434.4 L458.4,433.2 L462.9,432.0 L467.3,430.8 L471.7,429.5 L476.1,428.3 L480.5,427.1 L485.0,425.9 L489.4,424.9 L493.8,424.9 L498.2,424.9 L502.6,424.9 L507.1,424.9 L511.5,424.9 L515.9,424.9 L520.3,424.9 L524.7,424.9 L529.2,424.9 L533.6,424.9 L538.0,424.9 L542.4,424.9 L546.8,424.9 L551.3,424.9 L555.7,424.9 L560.1,424.9 L564.5,424.9 L568.9,424.4 L573.4,423.3 L577.8,422.1 L582.2,420.9 L586.6,419.7 L591.0,418.4 L595.5,417.1 L599.9,415.8 L604.3,414.4 L608.7,412.9 L613.1,411.5 L617.6,409.9 L622.0,408.4 L626.4,406.8 L630.8,405.1 L635.2,403.4 L639.7,401.7 L644.1,399.9 L648.5,398.1 L652.9,396.2 L657.3,394.3 L661.8,392.4 L666.2,390.4 L670.6,388.3 L675.0,386.3 L679.4,384.1 L683.9,382.0 L688.3,379.8 L692.7,377.5 L697.1,375.2 L701.5,372.9 L706.0,370.5 L710.4,368.1 L714.8,365.7 L719.2,363.2 L723.6,360.6 L728.1,358.0 L732.5,355.4 L736.9,352.8 L741.3,350.0 L745.7,347.3 L750.2,344.5 L754.6,341.7 L759.0,338.8 L763.4,335.8 L767.8,332.9 L772.3,329.9 L776.7,326.8 L781.1,323.7 L785.5,320.6 L789.9,317.4 L794.4,314.2 L798.8,310.9 L803.2,307.6 L807.6,304.3 L812.0,300.9 L816.5,297.4 L820.9,294.0 L825.3,290.5 L829.7,286.9 L834.1,283.3 L838.6,279.6 L843.0,276.0 L847.4,272.2 L851.8,268.5 L856.2,264.6 L860.7,260.8 L865.1,256.9 L869.5,252.9 L873.9,249.0 L878.3,244.9 L882.8,240.9 L887.2,236.7 L891.6,232.6 L896.0,228.4 L900.4,224.2 L904.9,219.9 L909.3,215.5 L913.7,211.2 L918.1,206.8 L922.5,202.3 L927.0,197.8 L931.4,193.3 L935.8,188.7 L940.2,184.1 L944.6,179.4 L949.1,174.7 L953.5,170.0 L957.9,165.2 L962.3,160.3 L966.7,155.5 L971.2,150.5 L975.6,145.6 L980.0,140.6 L980.0,24 L96,24 Z"/>
<g class="grid"><line x1="96.0" y1="24" x2="96.0" y2="640"/><line x1="272.8" y1="24" x2="272.8" y2="640"/><line x1="449.6" y1="24" x2="449.6" y2="640"/><line x1="626.4" y1="24" x2="626.4" y2="640"/><line x1="803.2" y1="24" x2="803.2" y2="640"/><line x1="980.0" y1="24" x2="980.0" y2="640"/><line x1="96" y1="640.0" x2="980" y2="640.0"/><line x1="96" y1="530.0" x2="980" y2="530.0"/><line x1="96" y1="420.0" x2="980" y2="420.0"/><line x1="96" y1="310.0" x2="980" y2="310.0"/><line x1="96" y1="200.0" x2="980" y2="200.0"/><line x1="96" y1="90.0" x2="980" y2="90.0"/></g>
<g data-step="1"><path class="pref" d="M96.0,512.1 L100.4,510.6 L104.8,509.2 L109.3,507.7 L113.7,506.2 L118.1,504.8 L122.5,503.3 L126.9,501.8 L131.4,500.4 L135.8,498.9 L140.2,497.4 L144.6,496.0 L149.0,494.5 L153.5,493.0 L157.9,491.6 L162.3,490.1 L166.7,488.6 L171.1,487.2 L175.6,485.7 L180.0,484.2 L184.4,482.8 L188.8,481.3 L193.2,479.8 L197.7,478.4 L202.1,476.9 L206.5,475.4 L210.9,474.0 L215.3,472.5 L219.8,471.0 L224.2,469.6 L228.6,468.1 L233.0,466.6 L237.4,465.2 L241.9,463.7 L246.3,462.2 L250.7,460.8 L255.1,459.3 L259.5,457.8 L264.0,456.4 L268.4,454.9 L272.8,453.4 L277.2,452.0 L281.6,450.5 L286.1,449.0 L290.5,447.6 L294.9,446.1 L299.3,444.6 L303.7,443.2 L308.2,441.7 L312.6,440.2 L317.0,438.8 L321.4,437.3 L325.8,435.8 L330.3,434.4 L334.7,432.9 L339.1,431.4 L343.5,430.0 L347.9,428.5 L352.4,427.0 L356.8,425.6 L361.2,424.1 L365.6,422.6 L370.0,421.2 L374.5,419.7 L378.9,418.2 L383.3,416.8 L387.7,415.3 L392.1,413.8 L396.6,412.4 L401.0,410.9 L405.4,409.4 L409.8,408.0 L414.2,406.5 L418.7,405.0 L423.1,403.6 L427.5,402.1 L431.9,400.6 L436.3,399.2 L440.8,397.7 L445.2,396.2 L449.6,394.8 L454.0,393.3 L458.4,391.8 L462.9,390.4 L467.3,388.9 L471.7,387.4 L476.1,386.0 L480.5,384.5 L485.0,383.0 L489.4,381.9 L493.8,381.9 L498.2,381.9 L502.6,381.9 L507.1,381.9 L511.5,381.9 L515.9,381.9 L520.3,381.9 L524.7,381.9 L529.2,381.9 L533.6,381.9 L538.0,381.9 L542.4,381.9 L546.8,381.9 L551.3,381.9 L555.7,381.9 L560.1,381.9 L564.5,381.9 L568.9,381.2 L573.4,379.9 L577.8,378.5 L582.2,377.1 L586.6,375.6 L591.0,374.1 L595.5,372.5 L599.9,370.9 L604.3,369.2 L608.7,367.5 L613.1,365.7 L617.6,363.9 L622.0,362.0 L626.4,360.1 L630.8,358.1 L635.2,356.1 L639.7,354.0 L644.1,351.9 L648.5,349.7 L652.9,347.5 L657.3,345.2 L661.8,342.8 L666.2,340.4 L670.6,338.0 L675.0,335.5 L679.4,333.0 L683.9,330.4 L688.3,327.7 L692.7,325.0 L697.1,322.3 L701.5,319.5 L706.0,316.7 L710.4,313.8 L714.8,310.8 L719.2,307.8 L723.6,304.8 L728.1,301.7 L732.5,298.5 L736.9,295.3 L741.3,292.0 L745.7,288.7 L750.2,285.4 L754.6,282.0 L759.0,278.5 L763.4,275.0 L767.8,271.5 L772.3,267.8 L776.7,264.2 L781.1,260.5 L785.5,256.7 L789.9,252.9 L794.4,249.0 L798.8,245.1 L803.2,241.1 L807.6,237.1 L812.0,233.1 L816.5,228.9 L820.9,224.8 L825.3,220.5 L829.7,216.3 L834.1,211.9 L838.6,207.6 L843.0,203.1 L847.4,198.7 L851.8,194.1 L856.2,189.6 L860.7,184.9 L865.1,180.3 L869.5,175.5 L873.9,170.7 L878.3,165.9 L882.8,161.0 L887.2,156.1 L891.6,151.1 L896.0,146.1 L900.4,141.0 L904.9,135.8 L909.3,130.7 L913.7,125.4 L918.1,120.1 L922.5,114.8 L927.0,109.4 L931.4,103.9 L935.8,98.4 L940.2,92.9 L944.6,87.3 L949.1,81.7 L953.5,76.0 L957.9,70.2 L962.3,64.4 L966.7,58.6 L971.2,52.7 L975.6,46.7 L980.0,40.7"/></g>
<g data-step="2"><path class="pref" d="M96.0,480.1 L100.4,478.3 L104.8,476.5 L109.3,474.6 L113.7,472.8 L118.1,471.0 L122.5,469.1 L126.9,467.3 L131.4,465.5 L135.8,463.6 L140.2,461.8 L144.6,460.0 L149.0,458.1 L153.5,456.3 L157.9,454.5 L162.3,452.6 L166.7,450.8 L171.1,449.0 L175.6,447.1 L180.0,445.3 L184.4,443.5 L188.8,441.6 L193.2,439.8 L197.7,438.0 L202.1,436.1 L206.5,434.3 L210.9,432.5 L215.3,430.6 L219.8,428.8 L224.2,427.0 L228.6,425.1 L233.0,423.3 L237.4,421.5 L241.9,419.6 L246.3,417.8 L250.7,416.0 L255.1,414.1 L259.5,412.3 L264.0,410.5 L268.4,408.6 L272.8,406.8 L277.2,405.0 L281.6,403.1 L286.1,401.3 L290.5,399.5 L294.9,397.6 L299.3,395.8 L303.7,394.0 L308.2,392.1 L312.6,390.3 L317.0,388.5 L321.4,386.6 L325.8,384.8 L330.3,383.0 L334.7,381.1 L339.1,379.3 L343.5,377.5 L347.9,375.6 L352.4,373.8 L356.8,372.0 L361.2,370.1 L365.6,368.3 L370.0,366.5 L374.5,364.6 L378.9,362.8 L383.3,361.0 L387.7,359.1 L392.1,357.3 L396.6,355.5 L401.0,353.6 L405.4,351.8 L409.8,350.0 L414.2,348.1 L418.7,346.3 L423.1,344.5 L427.5,342.6 L431.9,340.8 L436.3,339.0 L440.8,337.1 L445.2,335.3 L449.6,333.5 L454.0,331.6 L458.4,329.8 L462.9,328.0 L467.3,326.1 L471.7,324.3 L476.1,322.5 L480.5,320.6 L485.0,318.8 L489.4,317.3 L493.8,317.3 L498.2,317.3 L502.6,317.3 L507.1,317.3 L511.5,317.3 L515.9,317.3 L520.3,317.3 L524.7,317.3 L529.2,317.3 L533.6,317.3 L538.0,317.3 L542.4,317.3 L546.8,317.3 L551.3,317.3 L555.7,317.3 L560.1,317.3 L564.5,317.3 L568.9,316.5 L573.4,314.9 L577.8,313.2 L582.2,311.4 L586.6,309.6 L591.0,307.7 L595.5,305.7 L599.9,303.7 L604.3,301.6 L608.7,299.4 L613.1,297.2 L617.6,294.9 L622.0,292.5 L626.4,290.1 L630.8,287.7 L635.2,285.1 L639.7,282.5 L644.1,279.8 L648.5,277.1 L652.9,274.3 L657.3,271.5 L661.8,268.5 L666.2,265.6 L670.6,262.5 L675.0,259.4 L679.4,256.2 L683.9,253.0 L688.3,249.7 L692.7,246.3 L697.1,242.9 L701.5,239.4 L706.0,235.8 L710.4,232.2 L714.8,228.5 L719.2,224.8 L723.6,220.9 L728.1,217.1 L732.5,213.1 L736.9,209.1 L741.3,205.1 L745.7,200.9 L750.2,196.7 L754.6,192.5 L759.0,188.2 L763.4,183.8 L767.8,179.3 L772.3,174.8 L776.7,170.2 L781.1,165.6 L785.5,160.9 L789.9,156.1 L794.4,151.3 L798.8,146.4 L803.2,141.4 L807.6,136.4 L812.0,131.3 L816.5,126.2 L820.9,121.0 L825.3,115.7 L829.7,110.3 L834.1,104.9 L838.6,99.5 L843.0,93.9 L847.4,88.3 L851.8,82.7 L856.2,77.0 L860.7,71.2 L865.1,65.3 L869.5,59.4 L873.9,53.4 L878.3,47.4 L882.8,41.3 L887.2,35.1 L891.6,28.9"/></g>
<path class="bnd" d="M96.0,533.4 L100.4,532.2 L104.8,531.0 L109.3,529.8 L113.7,528.5 L118.1,527.3 L122.5,526.1 L126.9,524.9 L131.4,523.6 L135.8,522.4 L140.2,521.2 L144.6,520.0 L149.0,518.8 L153.5,517.5 L157.9,516.3 L162.3,515.1 L166.7,513.9 L171.1,512.6 L175.6,511.4 L180.0,510.2 L184.4,509.0 L188.8,507.8 L193.2,506.5 L197.7,505.3 L202.1,504.1 L206.5,502.9 L210.9,501.6 L215.3,500.4 L219.8,499.2 L224.2,498.0 L228.6,496.8 L233.0,495.5 L237.4,494.3 L241.9,493.1 L246.3,491.9 L250.7,490.6 L255.1,489.4 L259.5,488.2 L264.0,487.0 L268.4,485.8 L272.8,484.5 L277.2,483.3 L281.6,482.1 L286.1,480.9 L290.5,479.6 L294.9,478.4 L299.3,477.2 L303.7,476.0 L308.2,474.8 L312.6,473.5 L317.0,472.3 L321.4,471.1 L325.8,469.9 L330.3,468.6 L334.7,467.4 L339.1,466.2 L343.5,465.0 L347.9,463.8 L352.4,462.5 L356.8,461.3 L361.2,460.1 L365.6,458.9 L370.0,457.6 L374.5,456.4 L378.9,455.2 L383.3,454.0 L387.7,452.8 L392.1,451.5 L396.6,450.3 L401.0,449.1 L405.4,447.9 L409.8,446.6 L414.2,445.4 L418.7,444.2 L423.1,443.0 L427.5,441.8 L431.9,440.5 L436.3,439.3 L440.8,438.1 L445.2,436.9 L449.6,435.6 L454.0,434.4 L458.4,433.2 L462.9,432.0 L467.3,430.8 L471.7,429.5 L476.1,428.3 L480.5,427.1 L485.0,425.9 L489.4,424.9 L493.8,424.9 L498.2,424.9 L502.6,424.9 L507.1,424.9 L511.5,424.9 L515.9,424.9 L520.3,424.9 L524.7,424.9 L529.2,424.9 L533.6,424.9 L538.0,424.9 L542.4,424.9 L546.8,424.9 L551.3,424.9 L555.7,424.9 L560.1,424.9 L564.5,424.9 L568.9,424.4 L573.4,423.3 L577.8,422.1 L582.2,420.9 L586.6,419.7 L591.0,418.4 L595.5,417.1 L599.9,415.8 L604.3,414.4 L608.7,412.9 L613.1,411.5 L617.6,409.9 L622.0,408.4 L626.4,406.8 L630.8,405.1 L635.2,403.4 L639.7,401.7 L644.1,399.9 L648.5,398.1 L652.9,396.2 L657.3,394.3 L661.8,392.4 L666.2,390.4 L670.6,388.3 L675.0,386.3 L679.4,384.1 L683.9,382.0 L688.3,379.8 L692.7,377.5 L697.1,375.2 L701.5,372.9 L706.0,370.5 L710.4,368.1 L714.8,365.7 L719.2,363.2 L723.6,360.6 L728.1,358.0 L732.5,355.4 L736.9,352.8 L741.3,350.0 L745.7,347.3 L750.2,344.5 L754.6,341.7 L759.0,338.8 L763.4,335.8 L767.8,332.9 L772.3,329.9 L776.7,326.8 L781.1,323.7 L785.5,320.6 L789.9,317.4 L794.4,314.2 L798.8,310.9 L803.2,307.6 L807.6,304.3 L812.0,300.9 L816.5,297.4 L820.9,294.0 L825.3,290.5 L829.7,286.9 L834.1,283.3 L838.6,279.6 L843.0,276.0 L847.4,272.2 L851.8,268.5 L856.2,264.6 L860.7,260.8 L865.1,256.9 L869.5,252.9 L873.9,249.0 L878.3,244.9 L882.8,240.9 L887.2,236.7 L891.6,232.6 L896.0,228.4 L900.4,224.2 L904.9,219.9 L909.3,215.5 L913.7,211.2 L918.1,206.8 L922.5,202.3 L927.0,197.8 L931.4,193.3 L935.8,188.7 L940.2,184.1 L944.6,179.4 L949.1,174.7 L953.5,170.0 L957.9,165.2 L962.3,160.3 L966.7,155.5 L971.2,150.5 L975.6,145.6 L980.0,140.6"/>
<text class="lab bl" x="620" y="540">capability boundary, <tspan class="mi">m</tspan> = 1</text>
<text class="lab fu" x="131.4" y="76.8">skill fulfilled</text>
<text class="lab nf" x="860" y="600" text-anchor="middle">not fulfilled</text>
<g class="ax"><line x1="96" y1="640" x2="980" y2="640"/><line x1="96" y1="24" x2="96" y2="640"/></g>

<text class="axl" x="538" y="732" text-anchor="middle">ego-vehicle velocity <tspan class="mi">v</tspan><tspan class="sb" dy="6">ego</tspan><tspan dy="-6"> [km/h]</tspan></text>
<text class="axl" transform="translate(26,332) rotate(-90)" text-anchor="middle">available perception range <tspan class="mi">d</tspan><tspan class="sb" dy="6">PE</tspan><tspan dy="-6"> [m]</tspan></text>
<line class="fog" x1="96" y1="420.0" x2="980" y2="420.0"/><text class="lab fg" x="740" y="406">reduced range in fog</text>
<circle class="pt edge" cx="585.7" cy="420.0" r="13"/><text class="lab" x="605.7" y="462.0">on the edge</text>
<g data-step="1"><path class="mv" d="M567.7,420.0 L391.6,420.0" marker-end="url(#mg-ar)"/><circle class="pt pr mvpt" style="--dx:212.2px" cx="373.6" cy="420.0" r="13"/><text class="lab pf" x="373.6" y="396.0" text-anchor="middle"><tspan class="mi">m</tspan><tspan class="sb" dy="6">1</tspan></text></g>
<g data-step="2"><path class="mv" d="M355.6,420.0 L259.0,420.0" marker-end="url(#mg-ar)"/><circle class="pt pr mvpt" style="--dx:132.6px" cx="241.0" cy="420.0" r="13"/><text class="lab pf" x="241.0" y="396.0" text-anchor="middle"><tspan class="mi">m</tspan><tspan class="sb" dy="6">2</tspan></text></g>
</svg>
</div>
        <div class="col" style="flex:0.85 1 0;gap:22px;justify-content:center">
          <div class="card tight col" style="gap:16px"><h4>Strategic margin</h4>
            <div class="eq" style="font-size:34px;text-align:center"><i>d</i><sub>PE</sub> ≥ <i>m</i> · <i>d</i><sub>req</sub>(<i>v</i><sub>ego</sub>)</div>
            <div class="mgdef"><em><i>d</i><sub>PE</sub></em><span>available perception range</span>
              <em><i>d</i><sub>req</sub>(<i>v</i><sub>ego</sub>)</em><span>range required at the speed <i>v</i><sub>ego</sub></span>
              <em><i>m</i> ≥ 1</em><span>margin, set by the designer</span></div></div>
        </div></div>` },

    { id: "b-reward", cite: ["WANG2021surrogate", "glaser2010ttctiv"], sec: "backup", kicker: "Appendix", title: "Reward terms in detail",
      notes: "Collision: minus 1 if a collision occurs during the predicted execution or at the resulting state. Risk: for each vehicle i ahead in the ego lane, time to collision and time headway, each mapped to a risk between 0 and 1 by a piecewise-linear function: TTC from 1 to 10 seconds, TIV from 0.5 to 2 seconds. They are mixed by alpha, which grows with the closing speed: approaching a slower vehicle, TTC matters more; at similar speeds, TIV. The most critical vehicle is kept. Legal: the relative excess over the speed limit. Progress: the speed over the maximum speed. Route: the lane index from the right, amplified as the next itinerary event, an exit, approaches.",
      html: `<div class="g2 grow" style="gap:20px">
        <div class="card col" style="gap:10px"><h4>Safety</h4>
          <div class="eq" style="font-size:24px"><i>R</i><sub>collision</sub>(<i>s</i>) = −𝟙<sub>collision</sub>(<i>s</i>)</div>
          <div class="eq" style="font-size:24px">TTC<sub><i>i</i></sub> = <i>d<sub>i</sub></i> / (<i>v</i><sub>ego</sub> − <i>v<sub>i</sub></i>), &nbsp; TIV<sub><i>i</i></sub> = <i>d<sub>i</sub></i> / <i>v</i><sub>ego</sub> ${R("WANG2021surrogate")}</div>
          <div class="eq" style="font-size:24px"><i>α<sub>i</sub></i> = max(0, min(1, (<i>v</i><sub>ego</sub> − <i>v<sub>i</sub></i>) / <i>v</i><sub>max</sub>))</div>
          <div class="eq" style="font-size:24px"><i>R<sub>i</sub></i> = <i>α<sub>i</sub></i> <i>r</i><sub>TTC</sub>(TTC<sub><i>i</i></sub>) + (1 − <i>α<sub>i</sub></i>) <i>r</i><sub>TIV</sub>(TIV<sub><i>i</i></sub>), &nbsp; <i>R</i><sub>risk</sub> = −max<sub><i>i</i></sub> <i>R<sub>i</sub></i></div>
          <p class="xs mute" style="margin:0"><i>d<sub>i</sub></i> gap to vehicle <i>i</i> ahead in the ego lane, <i>r</i><sub>TTC</sub>, <i>r</i><sub>TIV</sub> piecewise-linear risks in [0, 1], TTC from 1 to 10 s, TIV from 0.5 to 2 s ${R("glaser2010ttctiv")}</p></div>
        <div class="card col" style="gap:10px"><h4>Legal, progress, route</h4>
          <div class="eq" style="font-size:24px"><i>R</i><sub>legal</sub>(<i>s</i>) = −[ <i>v</i><sub>ego</sub> − <i>v</i><sub>limit</sub>(<i>s</i>) ]<sub>+</sub> / <i>v</i><sub>limit</sub>(<i>s</i>)</div>
          <div class="eq" style="font-size:24px"><i>R</i><sub>speed</sub>(<i>s</i>) = <i>v</i><sub>ego</sub> / <i>v</i><sub>max</sub></div>
          <div class="eq" style="font-size:24px"><i>R</i><sub>route</sub>(<i>s</i>) = −<i>ℓ</i>(<i>s</i>) ( 1 + <i>κ</i> e<sup>−<i>θ d<sub>e</sub></i>(<i>s</i>)</sup> )</div>
          <p class="xs mute" style="margin:0"><i>ℓ</i> lane index from the right, <i>d<sub>e</sub></i> distance to the next itinerary event, <i>κ</i>, <i>θ</i> how strongly and how early it is anticipated</p>
          <p class="xs mute" style="margin:0">Plus a small cost per lane change and a penalty for overtaking on the right</p></div>
        </div>` },

    { id: "b-pomcp", cite: ["auer2002finite", "silver_monte-carlo_2010"], sec: "backup", kicker: "Appendix", title: "ODD-constrained POMCP in practice",
      html: `<div class="g4">
          <div class="card stat"><span class="v">16</span><span class="l">particles in the noisy perception batch</span></div>
          <div class="card stat"><span class="v">32</span><span class="l">hypotheses on the fog in the forecast batch</span></div>
          <div class="card stat"><span class="v">≤ 400</span><span class="l">simulations per planning cycle</span></div>
          <div class="card stat"><span class="v"><i class="m">τ</i> = 0.9</span><span class="l">confidence threshold in all experiments</span></div></div>
        <div class="card grow"><ul class="list">
          <li>UCB1 ${R("auer2002finite")} selection, expansion and random rollout restricted to the ensured actions of the node</li>
          <li>Final action, the best ensured action at the root ${R("silver_monte-carlo_2010")}</li>
          <li>Belief rebuilt at every cycle from the world model, no second filtering</li>
          <li>Intentions estimated by a Gaussian naive Bayes classifier on position and speed</li></ul></div>` },

    { id: "b-margin", sec: "backup", kicker: "Appendix", title: "Three strategic margins in configuration A",
      html: `<div class="row grow"><div class="card col" style="flex:0.8 1 0">${fig("exploration_plane.png", "Explored states for three margins")}</div>
        <div class="card grow"><ul class="list">
          <li>Entry speed in the fog 94.4, 78.7 and 70.1 km/h for <i class="m">m</i> = 1, 1.2 and 1.5</li>
          <li>First deceleration 455 to 478 m before the fog for all three values</li>
          <li>With <i class="m">m</i> = 1.5 the preferred speed, ≈ 56 km/h, is not reached. The margin is a preference, not a second boundary</li>
          <li>At 620 m only <i class="m">m</i> = 1.5 already plans a deceleration. At 460 m, Keep Lane would leave the ensured region for <i class="m">m</i> = 1 and 1.2</li></ul>
          <p class="small mute" style="margin-top:16px">Explored states in the plane of speed and perception range, at four moments and for three margins.</p></div></div>` },

    { id: "b-rss", cite: ["shwartz2017RSS", "hasuo2022rss"], sec: "backup", kicker: "Appendix", title: "Sense skill parameters for the lane change",
      html: `<div class="row grow"><div class="card col grow">${fig("ranges.png", "Required perception ranges")}<p class="small mute">RSS ${R("shwartz2017RSS", "hasuo2022rss")} worst case about 300 m at 130 km/h. About 56 m with both vehicles at 100 km/h.</p></div>
        <table class="tbl" style="flex:0.7 1 0;align-self:flex-start"><tr><th>Parameter</th><th class="c">Value</th></tr>
          <tr><td>Response time, front zones</td><td class="c">0.5 s</td></tr><tr><td>Response time, rear zone</td><td class="c">1 s</td></tr>
          <tr><td>Maximum acceleration</td><td class="c">2 m/s²</td></tr><tr><td>Maximum braking</td><td class="c">7.5 m/s²</td></tr>
          <tr><td>Minimum braking</td><td class="c">2 m/s²</td></tr><tr><td>Time headway</td><td class="c">2 s</td></tr>
          <tr><td>Ratio R</td><td class="c">0.8</td></tr><tr><td>Traffic speed</td><td class="c">110 km/h ± 10 %</td></tr></table></div>` },

    { id: "b-outcomes", sec: "backup", kicker: "Appendix", title: "Outcome classes in configuration B",
      html: `<div class="card tight grow">${fig("outcomes.png", "Outcome classes in configuration B")}</div>
        <div class="card"><div class="g3 small"><span>(a) right lane, operable</span><span>(b) right lane but too fast, MRM</span><span>(c) return blocked by traffic</span><span>(d) return planned too late</span><span>(e) return never planned</span></div>
          <p class="small mute" style="margin-top:10px">Median last return 67 m before the fog with <i class="m">m</i> = 1, 93 m with <i class="m">m</i> = 1.2. One run with <i class="m">m</i> = 1.2 excluded, a truck reported with a wrong distance by the simulator.</p></div>` },

    { id: "b-exit", sec: "backup", kicker: "Appendix", title: "Highway exit, preparation and compliance",
      html: `<div class="row grow"><div class="card col tight" style="flex:0.6 1 0"><h4>Preparation</h4>${fig("exit_preparation.png", "Preparation of the exit")}</div>
          <div class="card col tight grow"><h4>Overtaking</h4>${fig("exit_overtakings.png", "Overtakings per run")}</div></div>
        <div class="card col tight grow"><h4>Rule compliance</h4>${fig("exit_compliance.png", "Overtaking on the right and time headway")}</div>` },

    { id: "b-learning", cite: ["hoel2019combiningdeep", "alshiekh2018shielding"], sec: "backup", kicker: "Appendix", title: "Why model-based, and not learned end to end",
      html: `<div class="row grow">
          <div class="card grow"><h3>Learning-based decision-making ${R("hoel2019combiningdeep")}</h3><ul class="list">
            <li>Scales well and handles unseen situations</li>
            <li>Remains a black box, with no safety guarantee for critical decisions</li>
            <li>Depends on data quality, needs many training episodes, and suffers from the sim-to-real gap</li>
            <li>Its horizon covers the surrounding traffic, not the capabilities of the vehicle itself</li></ul></div>
          <div class="card navy grow"><h3>In ODD-aptive</h3><ul class="list">
            <li>Each skill is a requirement on the operational domain, so decisions are traceable</li>
            <li>Each decision can be explained against keep lane, term by term (${go("b-explain", "appendix")})</li>
            <li>The filter excludes non-ensured maneuvers by construction ${R("alshiekh2018shielding")}</li>
            <li>Learning fits where skills rely on trained components, to learn where the vehicle is capable</li></ul></div></div>` },

    { id: "b-conf", sec: "backup", kicker: "Appendix", title: "Statistical confidence of the main proportions",
      html: `<table class="tbl" style="font-size:20px"><tr><th>Experiment</th><th>Outcome</th><th>Planner</th><th class="c">Observed</th><th class="c">95 % interval</th></tr>
          <tr><td rowspan="2"><b>Fog, configuration A</b></td><td rowspan="2">Runs without MRM</td><td>Reference</td><td class="c">0 / 100</td><td class="c">0 – 4 %</td></tr>
          <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1</td><td class="c">100 / 100</td><td class="c">96 – 100 %</td></tr>
          <tr class="sep"><td rowspan="3"><b>Fog, configuration B</b></td><td rowspan="3">Right lane at the fog</td><td>Reference</td><td class="c">76 / 100</td><td class="c">66 – 84 %</td></tr>
          <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1</td><td class="c">90 / 100</td><td class="c">82 – 95 %</td></tr>
          <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.2</td><td class="c">92 / 99</td><td class="c">86 – 97 %</td></tr>
          <tr class="sep"><td><b>Highway exit</b></td><td>Exits taken</td><td>ODD-aptive</td><td class="c">100 / 100</td><td class="c">96 – 100 %</td></tr>
          <tr class="sep"><td rowspan="2"><b>Noisy perception</b></td><td rowspan="2">Right lane and operable</td><td>ODD-MDP</td><td class="c">85 / 100</td><td class="c">76 – 91 %</td></tr>
          <tr class="hl"><td>ODD-POMDP</td><td class="c">94 / 100</td><td class="c">87 – 98 %</td></tr>
          <tr class="sep"><td rowspan="2"><b>Wrong fog forecast</b></td><td rowspan="2">Fog passed</td><td>ODD-MDP</td><td class="c">47 / 100</td><td class="c">37 – 57 %</td></tr>
          <tr class="hl"><td>ODD-POMDP</td><td class="c">93 / 100</td><td class="c">86 – 97 %</td></tr></table>
        <p class="small mute" style="margin:0">Exact Clopper–Pearson intervals. Both planners run on the same seeds, so a paired test would be sharper.</p>` },

    { id: "b-takeover", cite: ["kuehn2017takeover", "sae2021taxonomy"], sec: "backup", kicker: "Appendix", title: "Driver takeover and automation levels",
      html: `<div class="card grow"><ul class="list">
          <li><b>Level 2</b>, fewer unplanned disengagements when the context shifts</li>
          <li><b>Level 3</b>, a timely request to intervene, 12 to 15 s ahead ${R("kuehn2017takeover")}</li>
          <li><b>Above Level 3</b>, the system reaches a minimal risk condition by itself ${R("sae2021taxonomy")}</li>
          <li>In ODD-aptive, the fallback is a guarantee held in reserve rather than the default behavior. Depending on the level, it is an MRM or a timely takeover request</li>
          <li>Scenario 1 uses a time budget of 20 s to reach a minimal risk condition, consistent with Level 3</li></ul></div>` },

    { id: "b-notation", sec: "backup", kicker: "Appendix", title: "Notation used in the presentation",
      html: `<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Symbol</th><th>Meaning</th></tr>
          <tr><td class="eq" style="font-size:24px">OD, <i>X</i><sub>ODD</sub></td><td>operational domain, ODD space</td><td class="eq" style="font-size:24px"><i>H</i></td><td>planning horizon (steps)</td></tr>
          <tr><td class="eq" style="font-size:24px"><i>U</i>, ${Uens()}</td><td>maneuvers, ensured maneuvers</td><td class="eq" style="font-size:24px"><i>τ</i></td><td>confidence threshold</td></tr>
          <tr><td class="eq" style="font-size:24px"><i>A</i>, ${Aens()}</td><td>actions, ensured actions</td><td class="eq" style="font-size:24px"><i>b<sub>t</sub></i></td><td>belief (particles)</td></tr>
          <tr><td class="eq" style="font-size:24px"><i>f<sub>k</sub></i></td><td>skill <i class="m">k</i> fulfilled (0 or 1)</td><td class="eq" style="font-size:24px"><i>m<sub>k</sub></i></td><td>strategic margin</td></tr>
          <tr><td class="eq" style="font-size:24px">𝒦(<i>u</i>)</td><td>skills required by <i class="m">u</i></td><td class="eq" style="font-size:24px"><i>ρ</i></td><td>traffic density</td></tr>
          <tr><td class="eq" style="font-size:24px"><i>R</i>, <i>W</i></td><td>reward terms and weights</td><td class="eq" style="font-size:24px"><i>T</i><sub>thr</sub></td><td>fallback threshold</td></tr></table>` },

    { id: "b-vil", sec: "backup", kicker: "Appendix", title: "Vehicle-in-the-loop, plans and execution",
      html: `<div class="row grow"><div class="card col" style="flex:1.4 1 0"><h4>Four-maneuver plan at each update</h4>${fig("vil_planned_actions.png", "Planned actions")}</div>
          <div class="card col grow"><h4>Execution</h4>${fig("vil_speed.png", "Speed and lateral acceleration")}</div></div>
        <div class="card"><ul class="list small">
          <li>Both left lane changes appear in step 2 a few seconds before they become step 1</li>
          <li>Intermediate returns appear in step 2 around 50, 61 and 66 s, but never reach step 1</li>
          <li>Speed almost constant at ≈ 60 km/h</li></ul></div>` },

    // ---------------------------------------------------------------- moved from the main part (45 min), for the questions
    { id: "responsibility", cite: ["ref_claim_GM", "ref_claim_toyota", "ref_claim_Nissan", "sae2021taxonomy", "Farah2021Awareness", "kuehn2017takeover"], sec: "backup", kicker: "Appendix", time: 60,
      title: "Level by level, the frontier lies between Level 2 and Level 3",
      notes: "Automated driving advances, but level by level. Fully self-driving fleets were announced for 2019 and 2020, by General Motors, Toyota and Nissan. They did not arrive: driving proved harder than assumed. The decisive frontier is between Level 2 and Level 3. Up to Level 2, the driver supervises, and must know the limits of the system, which drivers often do not. From Level 3, the system performs the whole driving task within its operational design domain: it must monitor its own limits and request a takeover in time. From Level 4, nobody takes over: the system must reach a minimal risk condition by itself. So, to cross this frontier, the vehicle itself must know what it can do.",
      html: `<div class="row grow">
          <div class="card col" style="flex:1.5 1 0">${fig("sae_levels.png", "Automation levels and examples of ODD")}<p class="xs mute" style="margin:0">SAE J3016 ${R("sae2021taxonomy")} · fleets announced for 2019 – 2020 ${R("ref_claim_GM", "ref_claim_toyota", "ref_claim_Nissan")}</p></div>
          <div class="col grow" style="justify-content:center;gap:26px">
            <div class="card tight"><h3 style="margin:0">Level 2 · the driver watches ${R("Farah2021Awareness")}</h3></div>
            <div class="card tight accent"><h3 style="margin:0">Level 3 · the system drives ${R("kuehn2017takeover")}</h3></div>
            <div class="card tight ok"><h3 style="margin:0">Level 4 · nobody takes over</h3></div>
          </div></div>` },

    { id: "awareness", cite: ["armand2014ontology", "salvi2022fuzzy", "woerter2021enhanced", "schlatow2017selfawareness"], sec: "backup", kicker: "Appendix", time: 70, steps: 2,
      title: "What must the vehicle know about its context, and about itself?",
      notes: "What the vehicle must know, in two kinds of awareness. Context awareness: the knowledge associated with the context, semantic, such as road users and crossings, or aggregated, such as a school zone, its speed limit and the time of day; and the risk associated with the context, here a risk map around a vehicle. (1) Self awareness: the impact of actions on oneself, for instance what the vehicle can still see after a lane change, and the dependencies of the system, for instance the capability graph of an ACC, whose behaviors rest on lower-level capabilities. (2) The ODD links both: the capabilities of the system, and a structured representation of the context. Its limits: the perceived context is uncertain, so margins are needed, and the boundaries are discontinuous, so they must be anticipated.",
      html: `<div class="awr">
          <div class="card col aw ctx"><h3>The context</h3>
            <div class="awg">
              <figure><img src="${F}aw_semantic.png" alt="Road with vehicles and a pedestrian crossing"><figcaption>${R("armand2014ontology")}</figcaption></figure>
              <figure><img src="${F}aw_aggregated.png" alt="School zone at 30, and the time of day"><figcaption>${R("salvi2022fuzzy")}</figcaption></figure>
              <figure class="w2"><img src="${F}aw_risk.png" alt="Risk map around a vehicle"><figcaption>${R("woerter2021enhanced")}</figcaption></figure>
            </div></div>
          <div class="card col aw self" data-step="1"><h3>Itself ${R("schlatow2017selfawareness")}</h3>
            <div class="awg">
              <figure class="w2"><img src="${F}aw_vision.png" alt="What the vehicle can see before and after a lane change"></figure>
              <figure class="w2"><img src="${F}aw_graph.png" alt="Capability graph of an ACC"></figure>
            </div></div>
        </div>
        <div class="card navy awodd" data-step="2"><b>The ODD links both</b></div>` },

    { id: "assumptions", sec: "backup", c: ["C1"], kicker: "Appendix", time: 50,
      title: "Which maneuvers can the vehicle ensure, now and after its decisions?",
      notes: "What we want to analyse. The ODD does not change, but the context and the driving situation do, so the maneuvers the vehicle can ensure change along the journey. And a maneuver ensured now may lead to a state where the next ones are no longer ensured. So the capability must be assessed now, and in the situations the decisions lead to. For that, we first need three things: the maneuvers, and the conditions each one requires, which is the ODD brought down to the maneuvers; the skills that let us assess a maneuver in a given state; and the predicted states, on which the same assessment is repeated. The working assumptions are in the appendix.",
      backups: ["b-assumptions"],
      html: `<div class="card tight" style="font-size:28px;padding:20px 32px">The context changes, and so do the <b>ensured maneuvers</b><br>Ensured now can lead to a state where <b>the next ones are not</b></div>
        <div class="c1need">
          <div class="cpch"><span>To analyse it, we first need</span></div>
          <div class="c1steps">
            <a class="card c1s" data-go="maneuvers"><span class="n">1</span><b>The maneuvers, and what each one requires</b><span class="t">The ODD brought down to the maneuvers</span></a>
            <span class="c1a">→</span>
            <a class="card c1s" data-go="dcap"><span class="n">2</span><b>Skills to assess a maneuver in a state</b><span class="t">Sense, Think, Act</span></a>
            <span class="c1a">→</span>
            <a class="card c1s" data-go="v-mce"><span class="n">3</span><b>The same assessment in the predicted states</b><span class="t">Now, and after each decision</span></a>
          </div></div>` },

    { id: "sense-zones", cite: ["bussemaker2014SensingRF", "CARDENAS2025162"], sec: "backup", c: ["C1"], kicker: "Appendix", time: 70, steps: 3,
      title: "Before engaging, does the vehicle see all it needs?",
      notes: "Take the Sense skills. The question they answer: before engaging in a maneuver, does the vehicle see all it needs? Each maneuver has key zones whose content the vehicle must know first. Entering a roundabout: the part of the ring from which the cars arrive. Crossing an intersection: the crossing road, in both directions. Overtaking a stopped bus: the crossing in front of the bus, where a pedestrian may step out. Changing lane: three zones around the vehicle. A key zone counts only if it is inside what the vehicle perceives, and its perception envelope is reduced in two ways: fog reduces it, as in the roundabout and the lane change; obstacles occlude it, as the buildings at the intersection, until the vehicle reaches the stop line, or the bus: the vehicle starts to overtake, its sight lines to the crossing stop on the bus, so it holds, sees a pedestrian step out, and creeps until it sees the whole crossing. A key zone that is not perceived: the maneuver is not ensured. Let us now take one of them in detail: the lane change.",
      html: `<div class="card tight" style="font-size:26px;padding:16px 30px">Each maneuver has <b>key zones</b> ${R("bussemaker2014SensingRF")}, seen only inside the <b>perception envelope</b> ${R("CARDENAS2025162")}, shrunk by fog or occluded</div>
        <div class="sloops seq">${[["sense_roundabout", "Entering a roundabout", "the ring upstream of the entry", "Fog"],
          ["sense_intersection", "Crossing an intersection", "the crossing road, both ways", "Occlusion"],
          ["sense_bus", "Overtaking a stopped bus", "the crossing in front of the bus", "Occlusion"],
          ["sense_lane", "Changing lane", "zones A, B and C", "Fog"]].map(([v, t, z, c], k) =>
          `<div class="card sl"><video class="bg" muted playsinline preload="auto" data-src="${A}${v}.mp4?v=4" data-on="${k}" data-rate="1.8" data-still="1.5" aria-label="${t}, key zones, then ${c.toLowerCase()}"></video>
            <div class="cap"><b><span class="k">${k + 1}</span>${t}</b><span>${z}</span><em class="${c === "Fog" ? "fog" : "occ"}">${c}</em></div></div>`).join("")}</div>
        <div class="card navy tight" style="font-size:25px;padding:16px 30px">A key zone not perceived, and the maneuver is <b>not ensured</b></div>` },

    { id: "other-skills", cite: ["CARDENAS2025162"], sec: "backup", c: ["C1"], kicker: "Appendix", time: 45,
      title: "Lane markings, prediction and interaction complete the skill graph",
      notes: "Three other skills. The density skill is the one used for the congestion before the exit. Degradation is per maneuver: Keep Lane can remain ensured with a reduced performance range.",
      html: `<div class="g3">
          <div class="card col"><span class="pill" style="align-self:flex-start">Sense · lane markings</span> ${R("CARDENAS2025162")}<div class="eq" style="margin:18px 0;font-size:29px"><i>f</i><sub>lane</sub>(<i>S</i>) = 1 ⇔ <i>d</i><sub>PE</sub><sup>lane</sup>(<i>S</i>) ≥ <i>D</i><sub>min</sub>(<i>S</i>)</div><p class="small">Markings seen over the stopping distance</p></div>
          <div class="card col"><span class="pill" style="align-self:flex-start">Think · prediction</span><div class="eq" style="margin:18px 0;font-size:29px"><i>f</i><sub>pred</sub>(<i>S</i>) = 1 ⇔ every perceived vehicle is regular</div><p class="small">No emergency vehicles, no two-wheelers</p></div>
          <div class="card col"><span class="pill" style="align-self:flex-start">Think · interaction</span><div class="eq" style="margin:18px 0;font-size:29px"><i>f</i><sub>inter</sub>(<i>S</i>) = 1 ⇔ <i>ρ</i>(<i>S</i>) ≤ <i>ρ</i><sub>max</sub></div><p class="small">Fluid traffic only, density announced ahead</p></div>
        </div>
        <div class="card ok"><p><b>Keep Lane</b> needs no rear zone, so it stays ensured, slower, when the lane change is lost</p></div>` },

    { id: "margin", cite: ["salvi2022fuzzy", "hullermeier2021aleatoric"], sec: "backup", c: ["C1"], kicker: "Appendix", time: 60, steps: 3,
      title: "Ensured, but how close to the boundary?",
      notes: "A plane of states. Each point is a state of the vehicle: its speed, and the perception range it has. Above the blue curve the forward sensing skill is fulfilled; the curve is the boundary. Ensured is binary, but the distance between the point and the boundary tells how close the maneuver is to being lost. We measure it with the ratio of the available range to the required one, 1 on the boundary. Here S, at 110 km/h with 120 m, is far from it. (1) In fog, with 50 m, at 90 km/h, the point is still above the boundary: ensured, but on the edge, a ratio of about 1.02. A little less visibility and it is lost. (2) The strategic margin m, chosen by the designer, defines a preferred region, here m = 1.5, the dashed curve. The normalized margin w goes from 0 on the boundary to 1 in this region, and an action is as close as its most constrained skill. So the planner prefers to slow down, to about 56 km/h. (3) This enters the operability term of the reward. No maneuver is removed: the margin is a preference, not a second boundary.",
      backups: ["b-margin"],
      html: `<div class="row grow">
        <div class="card col mgcard" style="flex:1.3 1 0"><h4>Forward sensing skill, a state and its boundary</h4>
          <svg class="mgplot" viewBox="0 0 1000 740" role="img" aria-label="State point and capability boundary in the plane of velocity and perception range">
            <defs><marker id="mg-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#063669"/></marker></defs>
            <path class="reg" d="M96.0,533.4 L98.2,532.8 L100.4,532.2 L102.6,531.6 L104.8,531.0 L107.0,530.4 L109.3,529.8 L111.5,529.1 L113.7,528.5 L115.9,527.9 L118.1,527.3 L120.3,526.7 L122.5,526.1 L124.7,525.5 L126.9,524.9 L129.2,524.3 L131.4,523.6 L133.6,523.0 L135.8,522.4 L138.0,521.8 L140.2,521.2 L142.4,520.6 L144.6,520.0 L146.8,519.4 L149.0,518.8 L151.2,518.1 L153.5,517.5 L155.7,516.9 L157.9,516.3 L160.1,515.7 L162.3,515.1 L164.5,514.5 L166.7,513.9 L168.9,513.3 L171.1,512.6 L173.3,512.0 L175.6,511.4 L177.8,510.8 L180.0,510.2 L182.2,509.6 L184.4,509.0 L186.6,508.4 L188.8,507.8 L191.0,507.1 L193.2,506.5 L195.4,505.9 L197.7,505.3 L199.9,504.7 L202.1,504.1 L204.3,503.5 L206.5,502.9 L208.7,502.3 L210.9,501.6 L213.1,501.0 L215.3,500.4 L217.6,499.8 L219.8,499.2 L222.0,498.6 L224.2,498.0 L226.4,497.4 L228.6,496.8 L230.8,496.1 L233.0,495.5 L235.2,494.9 L237.4,494.3 L239.7,493.7 L241.9,493.1 L244.1,492.5 L246.3,491.9 L248.5,491.3 L250.7,490.6 L252.9,490.0 L255.1,489.4 L257.3,488.8 L259.5,488.2 L261.8,487.6 L264.0,487.0 L266.2,486.4 L268.4,485.8 L270.6,485.1 L272.8,484.5 L275.0,483.9 L277.2,483.3 L279.4,482.7 L281.6,482.1 L283.9,481.5 L286.1,480.9 L288.3,480.3 L290.5,479.6 L292.7,479.0 L294.9,478.4 L297.1,477.8 L299.3,477.2 L301.5,476.6 L303.7,476.0 L305.9,475.4 L308.2,474.8 L310.4,474.1 L312.6,473.5 L314.8,472.9 L317.0,472.3 L319.2,471.7 L321.4,471.1 L323.6,470.5 L325.8,469.9 L328.1,469.3 L330.3,468.6 L332.5,468.0 L334.7,467.4 L336.9,466.8 L339.1,466.2 L341.3,465.6 L343.5,465.0 L345.7,464.4 L347.9,463.8 L350.1,463.1 L352.4,462.5 L354.6,461.9 L356.8,461.3 L359.0,460.7 L361.2,460.1 L363.4,459.5 L365.6,458.9 L367.8,458.3 L370.0,457.6 L372.2,457.0 L374.5,456.4 L376.7,455.8 L378.9,455.2 L381.1,454.6 L383.3,454.0 L385.5,453.4 L387.7,452.8 L389.9,452.1 L392.1,451.5 L394.4,450.9 L396.6,450.3 L398.8,449.7 L401.0,449.1 L403.2,448.5 L405.4,447.9 L407.6,447.3 L409.8,446.6 L412.0,446.0 L414.2,445.4 L416.4,444.8 L418.7,444.2 L420.9,443.6 L423.1,443.0 L425.3,442.4 L427.5,441.8 L429.7,441.1 L431.9,440.5 L434.1,439.9 L436.3,439.3 L438.6,438.7 L440.8,438.1 L443.0,437.5 L445.2,436.9 L447.4,436.3 L449.6,435.6 L451.8,435.0 L454.0,434.4 L456.2,433.8 L458.4,433.2 L460.6,432.6 L462.9,432.0 L465.1,431.4 L467.3,430.8 L469.5,430.1 L471.7,429.5 L473.9,428.9 L476.1,428.3 L478.3,427.7 L480.5,427.1 L482.8,426.5 L485.0,425.9 L487.2,425.3 L489.4,424.9 L491.6,424.9 L493.8,424.9 L496.0,424.9 L498.2,424.9 L500.4,424.9 L502.6,424.9 L504.9,424.9 L507.1,424.9 L509.3,424.9 L511.5,424.9 L513.7,424.9 L515.9,424.9 L518.1,424.9 L520.3,424.9 L522.5,424.9 L524.7,424.9 L527.0,424.9 L529.2,424.9 L531.4,424.9 L533.6,424.9 L535.8,424.9 L538.0,424.9 L540.2,424.9 L542.4,424.9 L544.6,424.9 L546.8,424.9 L549.0,424.9 L551.3,424.9 L553.5,424.9 L555.7,424.9 L557.9,424.9 L560.1,424.9 L562.3,424.9 L564.5,424.9 L566.7,424.9 L568.9,424.4 L571.1,423.8 L573.4,423.3 L575.6,422.7 L577.8,422.1 L580.0,421.5 L582.2,420.9 L584.4,420.3 L586.6,419.7 L588.8,419.1 L591.0,418.4 L593.2,417.8 L595.5,417.1 L597.7,416.5 L599.9,415.8 L602.1,415.1 L604.3,414.4 L606.5,413.7 L608.7,412.9 L610.9,412.2 L613.1,411.5 L615.4,410.7 L617.6,409.9 L619.8,409.2 L622.0,408.4 L624.2,407.6 L626.4,406.8 L628.6,405.9 L630.8,405.1 L633.0,404.3 L635.2,403.4 L637.5,402.5 L639.7,401.7 L641.9,400.8 L644.1,399.9 L646.3,399.0 L648.5,398.1 L650.7,397.1 L652.9,396.2 L655.1,395.3 L657.3,394.3 L659.5,393.3 L661.8,392.4 L664.0,391.4 L666.2,390.4 L668.4,389.4 L670.6,388.3 L672.8,387.3 L675.0,386.3 L677.2,385.2 L679.4,384.1 L681.6,383.1 L683.9,382.0 L686.1,380.9 L688.3,379.8 L690.5,378.7 L692.7,377.5 L694.9,376.4 L697.1,375.2 L699.3,374.1 L701.5,372.9 L703.8,371.7 L706.0,370.5 L708.2,369.3 L710.4,368.1 L712.6,366.9 L714.8,365.7 L717.0,364.4 L719.2,363.2 L721.4,361.9 L723.6,360.6 L725.9,359.3 L728.1,358.0 L730.3,356.7 L732.5,355.4 L734.7,354.1 L736.9,352.8 L739.1,351.4 L741.3,350.0 L743.5,348.7 L745.7,347.3 L748.0,345.9 L750.2,344.5 L752.4,343.1 L754.6,341.7 L756.8,340.2 L759.0,338.8 L761.2,337.3 L763.4,335.8 L765.6,334.4 L767.8,332.9 L770.0,331.4 L772.3,329.9 L774.5,328.3 L776.7,326.8 L778.9,325.3 L781.1,323.7 L783.3,322.2 L785.5,320.6 L787.7,319.0 L789.9,317.4 L792.1,315.8 L794.4,314.2 L796.6,312.6 L798.8,310.9 L801.0,309.3 L803.2,307.6 L805.4,306.0 L807.6,304.3 L809.8,302.6 L812.0,300.9 L814.2,299.2 L816.5,297.4 L818.7,295.7 L820.9,294.0 L823.1,292.2 L825.3,290.5 L827.5,288.7 L829.7,286.9 L831.9,285.1 L834.1,283.3 L836.4,281.5 L838.6,279.6 L840.8,277.8 L843.0,276.0 L845.2,274.1 L847.4,272.2 L849.6,270.3 L851.8,268.5 L854.0,266.6 L856.2,264.6 L858.5,262.7 L860.7,260.8 L862.9,258.8 L865.1,256.9 L867.3,254.9 L869.5,252.9 L871.7,251.0 L873.9,249.0 L876.1,246.9 L878.3,244.9 L880.5,242.9 L882.8,240.9 L885.0,238.8 L887.2,236.7 L889.4,234.7 L891.6,232.6 L893.8,230.5 L896.0,228.4 L898.2,226.3 L900.4,224.2 L902.6,222.0 L904.9,219.9 L907.1,217.7 L909.3,215.5 L911.5,213.4 L913.7,211.2 L915.9,209.0 L918.1,206.8 L920.3,204.5 L922.5,202.3 L924.8,200.1 L927.0,197.8 L929.2,195.6 L931.4,193.3 L933.6,191.0 L935.8,188.7 L938.0,186.4 L940.2,184.1 L942.4,181.8 L944.6,179.4 L946.9,177.1 L949.1,174.7 L951.3,172.3 L953.5,170.0 L955.7,167.6 L957.9,165.2 L960.1,162.8 L962.3,160.3 L964.5,157.9 L966.7,155.5 L969.0,153.0 L971.2,150.5 L973.4,148.1 L975.6,145.6 L977.8,143.1 L980.0,140.6 L980.0,24.0 L96.0,24.0 Z"/>
            <g data-step="2"><path class="preg" d="M96.0,480.1 L98.2,479.2 L100.4,478.3 L102.6,477.4 L104.8,476.5 L107.0,475.6 L109.3,474.6 L111.5,473.7 L113.7,472.8 L115.9,471.9 L118.1,471.0 L120.3,470.0 L122.5,469.1 L124.7,468.2 L126.9,467.3 L129.2,466.4 L131.4,465.5 L133.6,464.6 L135.8,463.6 L138.0,462.7 L140.2,461.8 L142.4,460.9 L144.6,460.0 L146.8,459.0 L149.0,458.1 L151.2,457.2 L153.5,456.3 L155.7,455.4 L157.9,454.5 L160.1,453.6 L162.3,452.6 L164.5,451.7 L166.7,450.8 L168.9,449.9 L171.1,449.0 L173.3,448.1 L175.6,447.1 L177.8,446.2 L180.0,445.3 L182.2,444.4 L184.4,443.5 L186.6,442.5 L188.8,441.6 L191.0,440.7 L193.2,439.8 L195.4,438.9 L197.7,438.0 L199.9,437.1 L202.1,436.1 L204.3,435.2 L206.5,434.3 L208.7,433.4 L210.9,432.5 L213.1,431.5 L215.3,430.6 L217.6,429.7 L219.8,428.8 L222.0,427.9 L224.2,427.0 L226.4,426.1 L228.6,425.1 L230.8,424.2 L233.0,423.3 L235.2,422.4 L237.4,421.5 L239.7,420.5 L241.9,419.6 L244.1,418.7 L246.3,417.8 L248.5,416.9 L250.7,416.0 L252.9,415.1 L255.1,414.1 L257.3,413.2 L259.5,412.3 L261.8,411.4 L264.0,410.5 L266.2,409.6 L268.4,408.6 L270.6,407.7 L272.8,406.8 L275.0,405.9 L277.2,405.0 L279.4,404.0 L281.6,403.1 L283.9,402.2 L286.1,401.3 L288.3,400.4 L290.5,399.5 L292.7,398.6 L294.9,397.6 L297.1,396.7 L299.3,395.8 L301.5,394.9 L303.7,394.0 L305.9,393.0 L308.2,392.1 L310.4,391.2 L312.6,390.3 L314.8,389.4 L317.0,388.5 L319.2,387.6 L321.4,386.6 L323.6,385.7 L325.8,384.8 L328.1,383.9 L330.3,383.0 L332.5,382.1 L334.7,381.1 L336.9,380.2 L339.1,379.3 L341.3,378.4 L343.5,377.5 L345.7,376.6 L347.9,375.6 L350.1,374.7 L352.4,373.8 L354.6,372.9 L356.8,372.0 L359.0,371.1 L361.2,370.1 L363.4,369.2 L365.6,368.3 L367.8,367.4 L370.0,366.5 L372.2,365.6 L374.5,364.6 L376.7,363.7 L378.9,362.8 L381.1,361.9 L383.3,361.0 L385.5,360.1 L387.7,359.1 L389.9,358.2 L392.1,357.3 L394.4,356.4 L396.6,355.5 L398.8,354.6 L401.0,353.6 L403.2,352.7 L405.4,351.8 L407.6,350.9 L409.8,350.0 L412.0,349.1 L414.2,348.1 L416.4,347.2 L418.7,346.3 L420.9,345.4 L423.1,344.5 L425.3,343.6 L427.5,342.6 L429.7,341.7 L431.9,340.8 L434.1,339.9 L436.3,339.0 L438.6,338.1 L440.8,337.1 L443.0,336.2 L445.2,335.3 L447.4,334.4 L449.6,333.5 L451.8,332.6 L454.0,331.6 L456.2,330.7 L458.4,329.8 L460.6,328.9 L462.9,328.0 L465.1,327.1 L467.3,326.1 L469.5,325.2 L471.7,324.3 L473.9,323.4 L476.1,322.5 L478.3,321.5 L480.5,320.6 L482.8,319.7 L485.0,318.8 L487.2,317.9 L489.4,317.3 L491.6,317.3 L493.8,317.3 L496.0,317.3 L498.2,317.3 L500.4,317.3 L502.6,317.3 L504.9,317.3 L507.1,317.3 L509.3,317.3 L511.5,317.3 L513.7,317.3 L515.9,317.3 L518.1,317.3 L520.3,317.3 L522.5,317.3 L524.7,317.3 L527.0,317.3 L529.2,317.3 L531.4,317.3 L533.6,317.3 L535.8,317.3 L538.0,317.3 L540.2,317.3 L542.4,317.3 L544.6,317.3 L546.8,317.3 L549.0,317.3 L551.3,317.3 L553.5,317.3 L555.7,317.3 L557.9,317.3 L560.1,317.3 L562.3,317.3 L564.5,317.3 L566.7,317.3 L568.9,316.5 L571.1,315.7 L573.4,314.9 L575.6,314.0 L577.8,313.2 L580.0,312.3 L582.2,311.4 L584.4,310.5 L586.6,309.6 L588.8,308.6 L591.0,307.7 L593.2,306.7 L595.5,305.7 L597.7,304.7 L599.9,303.7 L602.1,302.6 L604.3,301.6 L606.5,300.5 L608.7,299.4 L610.9,298.3 L613.1,297.2 L615.4,296.0 L617.6,294.9 L619.8,293.7 L622.0,292.5 L624.2,291.3 L626.4,290.1 L628.6,288.9 L630.8,287.7 L633.0,286.4 L635.2,285.1 L637.5,283.8 L639.7,282.5 L641.9,281.2 L644.1,279.8 L646.3,278.5 L648.5,277.1 L650.7,275.7 L652.9,274.3 L655.1,272.9 L657.3,271.5 L659.5,270.0 L661.8,268.5 L664.0,267.1 L666.2,265.6 L668.4,264.0 L670.6,262.5 L672.8,261.0 L675.0,259.4 L677.2,257.8 L679.4,256.2 L681.6,254.6 L683.9,253.0 L686.1,251.3 L688.3,249.7 L690.5,248.0 L692.7,246.3 L694.9,244.6 L697.1,242.9 L699.3,241.1 L701.5,239.4 L703.8,237.6 L706.0,235.8 L708.2,234.0 L710.4,232.2 L712.6,230.4 L714.8,228.5 L717.0,226.6 L719.2,224.8 L721.4,222.9 L723.6,220.9 L725.9,219.0 L728.1,217.1 L730.3,215.1 L732.5,213.1 L734.7,211.1 L736.9,209.1 L739.1,207.1 L741.3,205.1 L743.5,203.0 L745.7,200.9 L748.0,198.8 L750.2,196.7 L752.4,194.6 L754.6,192.5 L756.8,190.3 L759.0,188.2 L761.2,186.0 L763.4,183.8 L765.6,181.6 L767.8,179.3 L770.0,177.1 L772.3,174.8 L774.5,172.5 L776.7,170.2 L778.9,167.9 L781.1,165.6 L783.3,163.2 L785.5,160.9 L787.7,158.5 L789.9,156.1 L792.1,153.7 L794.4,151.3 L796.6,148.8 L798.8,146.4 L801.0,143.9 L803.2,141.4 L805.4,138.9 L807.6,136.4 L809.8,133.9 L812.0,131.3 L814.2,128.8 L816.5,126.2 L818.7,123.6 L820.9,121.0 L823.1,118.3 L825.3,115.7 L827.5,113.0 L829.7,110.3 L831.9,107.6 L834.1,104.9 L836.4,102.2 L838.6,99.5 L840.8,96.7 L843.0,93.9 L845.2,91.1 L847.4,88.3 L849.6,85.5 L851.8,82.7 L854.0,79.8 L856.2,77.0 L858.5,74.1 L860.7,71.2 L862.9,68.3 L865.1,65.3 L867.3,62.4 L869.5,59.4 L871.7,56.4 L873.9,53.4 L876.1,50.4 L878.3,47.4 L880.5,44.3 L882.8,41.3 L885.0,38.2 L887.2,35.1 L889.4,32.0 L891.6,28.9 L893.8,25.7 L895.0,24.0 L895.0,24.0 L96.0,24.0 Z"/></g>
            <g class="grid"><line x1="96.0" y1="24" x2="96.0" y2="640"/><line x1="272.8" y1="24" x2="272.8" y2="640"/><line x1="449.6" y1="24" x2="449.6" y2="640"/><line x1="626.4" y1="24" x2="626.4" y2="640"/><line x1="803.2" y1="24" x2="803.2" y2="640"/><line x1="980.0" y1="24" x2="980.0" y2="640"/><line x1="96" y1="640.0" x2="980" y2="640.0"/><line x1="96" y1="530.0" x2="980" y2="530.0"/><line x1="96" y1="420.0" x2="980" y2="420.0"/><line x1="96" y1="310.0" x2="980" y2="310.0"/><line x1="96" y1="200.0" x2="980" y2="200.0"/><line x1="96" y1="90.0" x2="980" y2="90.0"/></g>
            <g data-step="2"><path class="pref" d="M96.0,480.1 L98.2,479.2 L100.4,478.3 L102.6,477.4 L104.8,476.5 L107.0,475.6 L109.3,474.6 L111.5,473.7 L113.7,472.8 L115.9,471.9 L118.1,471.0 L120.3,470.0 L122.5,469.1 L124.7,468.2 L126.9,467.3 L129.2,466.4 L131.4,465.5 L133.6,464.6 L135.8,463.6 L138.0,462.7 L140.2,461.8 L142.4,460.9 L144.6,460.0 L146.8,459.0 L149.0,458.1 L151.2,457.2 L153.5,456.3 L155.7,455.4 L157.9,454.5 L160.1,453.6 L162.3,452.6 L164.5,451.7 L166.7,450.8 L168.9,449.9 L171.1,449.0 L173.3,448.1 L175.6,447.1 L177.8,446.2 L180.0,445.3 L182.2,444.4 L184.4,443.5 L186.6,442.5 L188.8,441.6 L191.0,440.7 L193.2,439.8 L195.4,438.9 L197.7,438.0 L199.9,437.1 L202.1,436.1 L204.3,435.2 L206.5,434.3 L208.7,433.4 L210.9,432.5 L213.1,431.5 L215.3,430.6 L217.6,429.7 L219.8,428.8 L222.0,427.9 L224.2,427.0 L226.4,426.1 L228.6,425.1 L230.8,424.2 L233.0,423.3 L235.2,422.4 L237.4,421.5 L239.7,420.5 L241.9,419.6 L244.1,418.7 L246.3,417.8 L248.5,416.9 L250.7,416.0 L252.9,415.1 L255.1,414.1 L257.3,413.2 L259.5,412.3 L261.8,411.4 L264.0,410.5 L266.2,409.6 L268.4,408.6 L270.6,407.7 L272.8,406.8 L275.0,405.9 L277.2,405.0 L279.4,404.0 L281.6,403.1 L283.9,402.2 L286.1,401.3 L288.3,400.4 L290.5,399.5 L292.7,398.6 L294.9,397.6 L297.1,396.7 L299.3,395.8 L301.5,394.9 L303.7,394.0 L305.9,393.0 L308.2,392.1 L310.4,391.2 L312.6,390.3 L314.8,389.4 L317.0,388.5 L319.2,387.6 L321.4,386.6 L323.6,385.7 L325.8,384.8 L328.1,383.9 L330.3,383.0 L332.5,382.1 L334.7,381.1 L336.9,380.2 L339.1,379.3 L341.3,378.4 L343.5,377.5 L345.7,376.6 L347.9,375.6 L350.1,374.7 L352.4,373.8 L354.6,372.9 L356.8,372.0 L359.0,371.1 L361.2,370.1 L363.4,369.2 L365.6,368.3 L367.8,367.4 L370.0,366.5 L372.2,365.6 L374.5,364.6 L376.7,363.7 L378.9,362.8 L381.1,361.9 L383.3,361.0 L385.5,360.1 L387.7,359.1 L389.9,358.2 L392.1,357.3 L394.4,356.4 L396.6,355.5 L398.8,354.6 L401.0,353.6 L403.2,352.7 L405.4,351.8 L407.6,350.9 L409.8,350.0 L412.0,349.1 L414.2,348.1 L416.4,347.2 L418.7,346.3 L420.9,345.4 L423.1,344.5 L425.3,343.6 L427.5,342.6 L429.7,341.7 L431.9,340.8 L434.1,339.9 L436.3,339.0 L438.6,338.1 L440.8,337.1 L443.0,336.2 L445.2,335.3 L447.4,334.4 L449.6,333.5 L451.8,332.6 L454.0,331.6 L456.2,330.7 L458.4,329.8 L460.6,328.9 L462.9,328.0 L465.1,327.1 L467.3,326.1 L469.5,325.2 L471.7,324.3 L473.9,323.4 L476.1,322.5 L478.3,321.5 L480.5,320.6 L482.8,319.7 L485.0,318.8 L487.2,317.9 L489.4,317.3 L491.6,317.3 L493.8,317.3 L496.0,317.3 L498.2,317.3 L500.4,317.3 L502.6,317.3 L504.9,317.3 L507.1,317.3 L509.3,317.3 L511.5,317.3 L513.7,317.3 L515.9,317.3 L518.1,317.3 L520.3,317.3 L522.5,317.3 L524.7,317.3 L527.0,317.3 L529.2,317.3 L531.4,317.3 L533.6,317.3 L535.8,317.3 L538.0,317.3 L540.2,317.3 L542.4,317.3 L544.6,317.3 L546.8,317.3 L549.0,317.3 L551.3,317.3 L553.5,317.3 L555.7,317.3 L557.9,317.3 L560.1,317.3 L562.3,317.3 L564.5,317.3 L566.7,317.3 L568.9,316.5 L571.1,315.7 L573.4,314.9 L575.6,314.0 L577.8,313.2 L580.0,312.3 L582.2,311.4 L584.4,310.5 L586.6,309.6 L588.8,308.6 L591.0,307.7 L593.2,306.7 L595.5,305.7 L597.7,304.7 L599.9,303.7 L602.1,302.6 L604.3,301.6 L606.5,300.5 L608.7,299.4 L610.9,298.3 L613.1,297.2 L615.4,296.0 L617.6,294.9 L619.8,293.7 L622.0,292.5 L624.2,291.3 L626.4,290.1 L628.6,288.9 L630.8,287.7 L633.0,286.4 L635.2,285.1 L637.5,283.8 L639.7,282.5 L641.9,281.2 L644.1,279.8 L646.3,278.5 L648.5,277.1 L650.7,275.7 L652.9,274.3 L655.1,272.9 L657.3,271.5 L659.5,270.0 L661.8,268.5 L664.0,267.1 L666.2,265.6 L668.4,264.0 L670.6,262.5 L672.8,261.0 L675.0,259.4 L677.2,257.8 L679.4,256.2 L681.6,254.6 L683.9,253.0 L686.1,251.3 L688.3,249.7 L690.5,248.0 L692.7,246.3 L694.9,244.6 L697.1,242.9 L699.3,241.1 L701.5,239.4 L703.8,237.6 L706.0,235.8 L708.2,234.0 L710.4,232.2 L712.6,230.4 L714.8,228.5 L717.0,226.6 L719.2,224.8 L721.4,222.9 L723.6,220.9 L725.9,219.0 L728.1,217.1 L730.3,215.1 L732.5,213.1 L734.7,211.1 L736.9,209.1 L739.1,207.1 L741.3,205.1 L743.5,203.0 L745.7,200.9 L748.0,198.8 L750.2,196.7 L752.4,194.6 L754.6,192.5 L756.8,190.3 L759.0,188.2 L761.2,186.0 L763.4,183.8 L765.6,181.6 L767.8,179.3 L770.0,177.1 L772.3,174.8 L774.5,172.5 L776.7,170.2 L778.9,167.9 L781.1,165.6 L783.3,163.2 L785.5,160.9 L787.7,158.5 L789.9,156.1 L792.1,153.7 L794.4,151.3 L796.6,148.8 L798.8,146.4 L801.0,143.9 L803.2,141.4 L805.4,138.9 L807.6,136.4 L809.8,133.9 L812.0,131.3 L814.2,128.8 L816.5,126.2 L818.7,123.6 L820.9,121.0 L823.1,118.3 L825.3,115.7 L827.5,113.0 L829.7,110.3 L831.9,107.6 L834.1,104.9 L836.4,102.2 L838.6,99.5 L840.8,96.7 L843.0,93.9 L845.2,91.1 L847.4,88.3 L849.6,85.5 L851.8,82.7 L854.0,79.8 L856.2,77.0 L858.5,74.1 L860.7,71.2 L862.9,68.3 L865.1,65.3 L867.3,62.4 L869.5,59.4 L871.7,56.4 L873.9,53.4 L876.1,50.4 L878.3,47.4 L880.5,44.3 L882.8,41.3 L885.0,38.2 L887.2,35.1 L889.4,32.0 L891.6,28.9 L893.8,25.7 L895.0,24.0"/>
              <text class="lab pf" x="122.5" y="76.8">preferred region, <tspan class="mi">m</tspan> = 1.5</text></g>
            <path class="bnd" d="M96.0,533.4 L98.2,532.8 L100.4,532.2 L102.6,531.6 L104.8,531.0 L107.0,530.4 L109.3,529.8 L111.5,529.1 L113.7,528.5 L115.9,527.9 L118.1,527.3 L120.3,526.7 L122.5,526.1 L124.7,525.5 L126.9,524.9 L129.2,524.3 L131.4,523.6 L133.6,523.0 L135.8,522.4 L138.0,521.8 L140.2,521.2 L142.4,520.6 L144.6,520.0 L146.8,519.4 L149.0,518.8 L151.2,518.1 L153.5,517.5 L155.7,516.9 L157.9,516.3 L160.1,515.7 L162.3,515.1 L164.5,514.5 L166.7,513.9 L168.9,513.3 L171.1,512.6 L173.3,512.0 L175.6,511.4 L177.8,510.8 L180.0,510.2 L182.2,509.6 L184.4,509.0 L186.6,508.4 L188.8,507.8 L191.0,507.1 L193.2,506.5 L195.4,505.9 L197.7,505.3 L199.9,504.7 L202.1,504.1 L204.3,503.5 L206.5,502.9 L208.7,502.3 L210.9,501.6 L213.1,501.0 L215.3,500.4 L217.6,499.8 L219.8,499.2 L222.0,498.6 L224.2,498.0 L226.4,497.4 L228.6,496.8 L230.8,496.1 L233.0,495.5 L235.2,494.9 L237.4,494.3 L239.7,493.7 L241.9,493.1 L244.1,492.5 L246.3,491.9 L248.5,491.3 L250.7,490.6 L252.9,490.0 L255.1,489.4 L257.3,488.8 L259.5,488.2 L261.8,487.6 L264.0,487.0 L266.2,486.4 L268.4,485.8 L270.6,485.1 L272.8,484.5 L275.0,483.9 L277.2,483.3 L279.4,482.7 L281.6,482.1 L283.9,481.5 L286.1,480.9 L288.3,480.3 L290.5,479.6 L292.7,479.0 L294.9,478.4 L297.1,477.8 L299.3,477.2 L301.5,476.6 L303.7,476.0 L305.9,475.4 L308.2,474.8 L310.4,474.1 L312.6,473.5 L314.8,472.9 L317.0,472.3 L319.2,471.7 L321.4,471.1 L323.6,470.5 L325.8,469.9 L328.1,469.3 L330.3,468.6 L332.5,468.0 L334.7,467.4 L336.9,466.8 L339.1,466.2 L341.3,465.6 L343.5,465.0 L345.7,464.4 L347.9,463.8 L350.1,463.1 L352.4,462.5 L354.6,461.9 L356.8,461.3 L359.0,460.7 L361.2,460.1 L363.4,459.5 L365.6,458.9 L367.8,458.3 L370.0,457.6 L372.2,457.0 L374.5,456.4 L376.7,455.8 L378.9,455.2 L381.1,454.6 L383.3,454.0 L385.5,453.4 L387.7,452.8 L389.9,452.1 L392.1,451.5 L394.4,450.9 L396.6,450.3 L398.8,449.7 L401.0,449.1 L403.2,448.5 L405.4,447.9 L407.6,447.3 L409.8,446.6 L412.0,446.0 L414.2,445.4 L416.4,444.8 L418.7,444.2 L420.9,443.6 L423.1,443.0 L425.3,442.4 L427.5,441.8 L429.7,441.1 L431.9,440.5 L434.1,439.9 L436.3,439.3 L438.6,438.7 L440.8,438.1 L443.0,437.5 L445.2,436.9 L447.4,436.3 L449.6,435.6 L451.8,435.0 L454.0,434.4 L456.2,433.8 L458.4,433.2 L460.6,432.6 L462.9,432.0 L465.1,431.4 L467.3,430.8 L469.5,430.1 L471.7,429.5 L473.9,428.9 L476.1,428.3 L478.3,427.7 L480.5,427.1 L482.8,426.5 L485.0,425.9 L487.2,425.3 L489.4,424.9 L491.6,424.9 L493.8,424.9 L496.0,424.9 L498.2,424.9 L500.4,424.9 L502.6,424.9 L504.9,424.9 L507.1,424.9 L509.3,424.9 L511.5,424.9 L513.7,424.9 L515.9,424.9 L518.1,424.9 L520.3,424.9 L522.5,424.9 L524.7,424.9 L527.0,424.9 L529.2,424.9 L531.4,424.9 L533.6,424.9 L535.8,424.9 L538.0,424.9 L540.2,424.9 L542.4,424.9 L544.6,424.9 L546.8,424.9 L549.0,424.9 L551.3,424.9 L553.5,424.9 L555.7,424.9 L557.9,424.9 L560.1,424.9 L562.3,424.9 L564.5,424.9 L566.7,424.9 L568.9,424.4 L571.1,423.8 L573.4,423.3 L575.6,422.7 L577.8,422.1 L580.0,421.5 L582.2,420.9 L584.4,420.3 L586.6,419.7 L588.8,419.1 L591.0,418.4 L593.2,417.8 L595.5,417.1 L597.7,416.5 L599.9,415.8 L602.1,415.1 L604.3,414.4 L606.5,413.7 L608.7,412.9 L610.9,412.2 L613.1,411.5 L615.4,410.7 L617.6,409.9 L619.8,409.2 L622.0,408.4 L624.2,407.6 L626.4,406.8 L628.6,405.9 L630.8,405.1 L633.0,404.3 L635.2,403.4 L637.5,402.5 L639.7,401.7 L641.9,400.8 L644.1,399.9 L646.3,399.0 L648.5,398.1 L650.7,397.1 L652.9,396.2 L655.1,395.3 L657.3,394.3 L659.5,393.3 L661.8,392.4 L664.0,391.4 L666.2,390.4 L668.4,389.4 L670.6,388.3 L672.8,387.3 L675.0,386.3 L677.2,385.2 L679.4,384.1 L681.6,383.1 L683.9,382.0 L686.1,380.9 L688.3,379.8 L690.5,378.7 L692.7,377.5 L694.9,376.4 L697.1,375.2 L699.3,374.1 L701.5,372.9 L703.8,371.7 L706.0,370.5 L708.2,369.3 L710.4,368.1 L712.6,366.9 L714.8,365.7 L717.0,364.4 L719.2,363.2 L721.4,361.9 L723.6,360.6 L725.9,359.3 L728.1,358.0 L730.3,356.7 L732.5,355.4 L734.7,354.1 L736.9,352.8 L739.1,351.4 L741.3,350.0 L743.5,348.7 L745.7,347.3 L748.0,345.9 L750.2,344.5 L752.4,343.1 L754.6,341.7 L756.8,340.2 L759.0,338.8 L761.2,337.3 L763.4,335.8 L765.6,334.4 L767.8,332.9 L770.0,331.4 L772.3,329.9 L774.5,328.3 L776.7,326.8 L778.9,325.3 L781.1,323.7 L783.3,322.2 L785.5,320.6 L787.7,319.0 L789.9,317.4 L792.1,315.8 L794.4,314.2 L796.6,312.6 L798.8,310.9 L801.0,309.3 L803.2,307.6 L805.4,306.0 L807.6,304.3 L809.8,302.6 L812.0,300.9 L814.2,299.2 L816.5,297.4 L818.7,295.7 L820.9,294.0 L823.1,292.2 L825.3,290.5 L827.5,288.7 L829.7,286.9 L831.9,285.1 L834.1,283.3 L836.4,281.5 L838.6,279.6 L840.8,277.8 L843.0,276.0 L845.2,274.1 L847.4,272.2 L849.6,270.3 L851.8,268.5 L854.0,266.6 L856.2,264.6 L858.5,262.7 L860.7,260.8 L862.9,258.8 L865.1,256.9 L867.3,254.9 L869.5,252.9 L871.7,251.0 L873.9,249.0 L876.1,246.9 L878.3,244.9 L880.5,242.9 L882.8,240.9 L885.0,238.8 L887.2,236.7 L889.4,234.7 L891.6,232.6 L893.8,230.5 L896.0,228.4 L898.2,226.3 L900.4,224.2 L902.6,222.0 L904.9,219.9 L907.1,217.7 L909.3,215.5 L911.5,213.4 L913.7,211.2 L915.9,209.0 L918.1,206.8 L920.3,204.5 L922.5,202.3 L924.8,200.1 L927.0,197.8 L929.2,195.6 L931.4,193.3 L933.6,191.0 L935.8,188.7 L938.0,186.4 L940.2,184.1 L942.4,181.8 L944.6,179.4 L946.9,177.1 L949.1,174.7 L951.3,172.3 L953.5,170.0 L955.7,167.6 L957.9,165.2 L960.1,162.8 L962.3,160.3 L964.5,157.9 L966.7,155.5 L969.0,153.0 L971.2,150.5 L973.4,148.1 L975.6,145.6 L977.8,143.1 L980.0,140.6"/>
            <text class="lab bl" x="741.3" y="384.0">capability boundary</text>
            
            <text class="lab fu" x="962.3" y="76.8" text-anchor="end">skill fulfilled</text>
            <text class="lab nf" x="820.9" y="596.0" text-anchor="middle">not fulfilled</text>
            <g class="ax"><line x1="96" y1="640" x2="980" y2="640"/><line x1="96" y1="24" x2="96" y2="640"/></g>
            <g class="tk"><text x="96.0" y="670" text-anchor="middle">40</text><text x="272.8" y="670" text-anchor="middle">60</text><text x="449.6" y="670" text-anchor="middle">80</text><text x="626.4" y="670" text-anchor="middle">100</text><text x="803.2" y="670" text-anchor="middle">120</text><text x="980.0" y="670" text-anchor="middle">140</text><text x="84" y="648.0" text-anchor="end">0</text><text x="84" y="538.0" text-anchor="end">25</text><text x="84" y="428.0" text-anchor="end">50</text><text x="84" y="318.0" text-anchor="end">75</text><text x="84" y="208.0" text-anchor="end">100</text><text x="84" y="98.0" text-anchor="end">125</text></g>
            <text class="axl" x="538.0" y="732" text-anchor="middle">ego-vehicle velocity <tspan class="mi">v</tspan><tspan class="sb" dy="6">ego</tspan><tspan dy="-6"> [km/h]</tspan></text>
            <text class="axl" transform="translate(26,332.0) rotate(-90)" text-anchor="middle">available perception range <tspan class="mi">d</tspan><tspan class="sb" dy="6">PE</tspan><tspan dy="-6"> [m]</tspan></text>
            <line class="gap" x1="714.8" y1="128.0" x2="714.8" y2="363.7" marker-end="url(#mg-ar)"/>
            <text class="lab sm" x="730.8" y="234.8">far from the boundary</text>
            <text class="lab sm" x="730.8" y="264.8"><tspan class="mi">ρ</tspan> ≈ 1.9</text>
            <circle class="pt" cx="714.8" cy="112.0" r="13"/><text class="sl" x="692.8" y="94.0" text-anchor="end"><tspan class="mi">S</tspan></text>
            <g data-step="1">
              <line class="fog" x1="96" y1="420.0" x2="980" y2="420.0"/>
              <text class="lab fg" x="972" y="450.0" text-anchor="end">fog, 50 m</text>
              <path class="mv" d="M702.8,126.0 C654.8,252.0 628.0,300.0 548.0,404.0" marker-end="url(#mg-ar)"/>
              <circle class="pt edge" cx="538.0" cy="420.0" r="13"/>
              <text class="lab" x="530.0" y="486.0">90 km/h, on the edge, <tspan class="mi">ρ</tspan> ≈ 1.02</text>
              <line class="cross" x1="585.6" y1="406.0" x2="585.6" y2="434.0"/>
              <text class="lab sm bl" x="593.6" y="452.0">boundary at 95 km/h</text></g>
            <g data-step="2">
              <path class="mv" d="M520.0,394.0 L257.4,394.0" marker-end="url(#mg-ar)"/>
              <text class="lab pf" x="122.5" y="244.0">slow down to 56 km/h</text><text class="lab pf sm" x="122.5" y="274.0"><tspan class="mi">ρ</tspan> = <tspan class="mi">m</tspan> = 1.5, <tspan class="mi">w</tspan> = 1</text>
              <circle class="pt pr" cx="237.4" cy="420.0" r="13"/></g>
          </svg>
          <p class="xs mute" style="margin:0">Required range for zones B and C, traffic ahead at 110 km/h</p></div>
        <div class="col" style="flex:1 1 0;gap:18px">
          <div class="card tight col" style="gap:8px"><h4>How far from the boundary ${R("salvi2022fuzzy")}</h4>
            <div class="eq" style="font-size:30px;text-align:center"><i>ρ<sub>k</sub></i>(<i>s</i>) = <span class="fr"><span><i>g<sub>k</sub></i><sup>av</sup>(<i>s</i>)</span><span><i>g<sub>k</sub></i><sup>req</sup>(<i>s</i>)</span></span> &nbsp;=&nbsp; <span class="fr"><span><i>d</i><sub>PE</sub></span><span><i>d</i><sub>req</sub>(<i>v</i><sub>ego</sub>)</span></span></div>
            <p class="small" style="margin:0">Available over required, <b>1 on the boundary</b></p></div>
          <div class="card tight col" data-step="2" style="gap:8px"><h4>Strategic margin ${R("hullermeier2021aleatoric")}</h4>
            <div class="eq" style="font-size:30px;text-align:center"><i>w<sub>k</sub></i>(<i>s</i>) = min(1, <span class="fr"><span><i>ρ<sub>k</sub></i>(<i>s</i>) − 1</span><span><i>m<sub>k</sub></i> − 1</span></span>)</div>
            <p class="small" style="margin:0">0 on the boundary, 1 in the preferred region<br><i class="m">w<sub>a</sub></i> = min<sub><i class="m">k</i></sub> <i class="m">w<sub>k</sub></i>, the most constrained skill</p></div>
          <div class="card tight col grow" data-step="3" style="gap:8px"><h4>In the reward, not a second boundary</h4>
            <div class="eq" style="font-size:28px;text-align:center"><i>R</i><sub>op</sub>(<i>s</i>) = −( 1 − <sup>1</sup>⁄<sub>|<i>A</i>|</sub> <span class="lim sum"><span class="o">∑</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> <i>w<sub>a</sub></i>(<i>s</i>) )</div>
            <p class="small" style="margin:0">The planner slows down before the boundary<br>No maneuver is removed</p></div>
        </div></div>` },

    { id: "pomcp", cite: ["auer2002finite", "silver_monte-carlo_2010"], sec: "backup", c: ["C3"], kicker: "Appendix", time: 50,
      title: "The MCE filters selection, expansion and rollout",
      notes: "POMCP with the capability filter at the three stages where actions are chosen. The final action is the best ensured action at the root. The particles carry the intentions of the other drivers.",
      backups: ["b-pomcp", "b-cost"],
      html: `<div class="g4">
          ${[["Selection", "UCB1 among ensured actions " + R("auer2002finite"), 1], ["Expansion", "Only ensured actions", 1], ["Rollout", "Random among ensured actions", 1], ["Backpropagation", "Values and visit counts " + R("silver_monte-carlo_2010"), 0]]
            .map(([t, d, f], j) => `<div class="card col" style="gap:10px"><div class="row" style="align-items:center;gap:12px"><div class="num-badge" style="width:44px;height:44px;font-size:21px">${j + 1}</div><h3 style="margin:0">${t}</h3></div>
              <p class="small">${d}</p>${f ? '<span class="pill ok" style="align-self:flex-start;margin-top:auto">MCE filter</span>' : ""}</div>`).join("")}
        </div>
        <div class="row grow">
          <div class="card col grow" style="justify-content:center;gap:22px;padding:26px 60px">
            <div class="eqn"><span class="nm">Selection · UCB1<small>good actions, and rarely tried ones</small></span><div class="eq"><i>a</i> = argmax<sub><i>a</i> ∈ ${Aens("b<sub>h</sub>")}</sub> [ <i>Q</i>(<i>h</i>, <i>a</i>) + <i>c</i> √( ln <i>N</i>(<i>h</i>) / <i>N</i>(<i>h</i>, <i>a</i>) ) ]</div></div>
            <div class="eqn"><span class="nm">Return of a simulation<small>discounted sum of rewards</small></span><div class="eq"><i>G</i> = Σ<sub><i>k</i>=0</sub><sup><i>H</i></sup> <i>γ</i><sup><i>k</i></sup> <i>R</i>(<i>s<sub>k</sub></i>, <i>a<sub>k</sub></i>)</div></div>
            <div class="eqn"><span class="nm">Value update<small>running mean of the returns</small></span><div class="eq"><i>Q</i>(<i>h</i>, <i>a</i>) ← <i>Q</i>(<i>h</i>, <i>a</i>) + ( <i>G</i> − <i>Q</i>(<i>h</i>, <i>a</i>) ) / <i>N</i>(<i>h</i>, <i>a</i>)</div></div>
            <div class="eqn"><span class="nm">Decision<small>the best ensured action at the root</small></span><div class="eq"><i>a<sub>t</sub></i> = argmax<sub><i>a</i> ∈ ${Aens("b<sub>t</sub>")}</sub> <i>Q</i>(<i>h</i><sub>0</sub>, <i>a</i>)</div></div>
            <div class="lgd" style="margin-top:6px"><span class="s"><i>h</i>, <i>b<sub>h</sub></i></span><span>a node and its particles</span><span class="s"><i>Q</i>, <i>N</i></span><span>value and visit counts</span>
              <span class="s"><i>c</i></span><span>exploration weight</span><span class="s"><i>γ</i>, <i>H</i></span><span>discount and horizon</span></div></div>
        </div>` },

    { id: "v-fog", type: "video", sec: "backup", kicker: "Anexo · simulación", time: 75,
      title: "En niebla, un solo paso de decisión frente a ODD-aptive",
      notes: "Las hipótesis del escenario de niebla y luego el planificador de referencia, con un solo paso de decisión, frente a ODD-aptive con cuatro pasos, en el mismo tráfico.",
      video: { src: V + "fog.mp4", parts: [[61.5, "Las simulaciones y cómo leer la visualización"], [81.0, "Un paso de decisión frente a cuatro, hasta la niebla"]] } },

    { id: "fog-b", sec: "backup", c: ["C2", "C4"], kicker: "Appendix", time: 60,
      title: "With traffic, more returns in time and more overtaking",
      notes: "Configuration B. ODD-aptive plans the return in every run. Its remaining failures are mostly returns blocked by a vehicle alongside in the last 300 m. And it overtakes more, so anticipation is not conservative. One run with m = 1.2 is excluded, a simulator artefact.",
      backups: ["b-outcomes", "b-conf"],
      html: `<div class="row grow">
        <div class="card col" style="flex:1.1 1 0"><h4>Lane occupied before the fog</h4>${fig("fog_lane_occupancy.png", "Lane occupancy before the fog")}</div>
        <div class="card grow"><h4>Setup</h4><ul class="list small">
          <li>Three lanes, slower trucks on the right</li>
          <li>No lane change ensured in the fog</li>
          <li>MRM on the hard shoulder, from the right lane</li>
          <li>100 seeds per planner</li></ul></div>
        </div>
        <table class="tbl"><tr><th>Planner</th><th class="c">Right lane at the fog</th><th class="c">Blocked by traffic</th><th class="c">Planned too late</th><th class="c">Never planned</th><th class="c">Runs with overtaking</th><th class="c">Mean speed</th></tr>
          <tr><td>Reference, one step</td><td class="c">76 / 100</td><td class="c">5</td><td class="c">10</td><td class="c">9</td><td class="c">45</td><td class="c">90.7 km/h</td></tr>
          <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1</td><td class="c"><b>90 / 100</b></td><td class="c">7</td><td class="c">3</td><td class="c"><b>0</b></td><td class="c"><b>82</b></td><td class="c">96.1 km/h</td></tr>
          <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.2</td><td class="c"><b>92 / 99</b></td><td class="c">6</td><td class="c">1</td><td class="c"><b>0</b></td><td class="c">76</td><td class="c">94.3 km/h</td></tr></table>` },

    { id: "congestion", sec: "backup", c: ["C2", "C4"], kicker: "Appendix", time: 50,
      title: "Announced congestion brings the return ≈ 400 m earlier",
      notes: "The planner only models the nearest vehicles, so it cannot see the congestion before reaching it. The announced density is the only way to know that the lane changes will become harder. We frame it as a capability limit.",
      html: `<div class="row">
        <div class="card grow small">Density rises over the last 1.5 km, announced ahead</div>
        <div class="card grow small">Lane change ensured only below a maximum density</div>
        <div class="card grow small">Same 20 seeds, with and without the announcement</div></div>
        <div class="card tight grow">${fig("congestion.png", "Returns with and without the announced density")}</div>
        <div class="g4">
          <div class="card tight stat"><span class="v" style="font-size:40px">471 → 876 m</span><span class="l">median final return, without then with</span></div>
          <div class="card tight stat"><span class="v" style="font-size:40px">94 → 218 m</span><span class="l">latest return before the exit</span></div>
          <div class="card tight stat"><span class="v ok" style="font-size:40px">20 / 20</span><span class="l">exits taken by both</span></div>
          <div class="card tight stat"><span class="v" style="font-size:40px">83.4 → 85.0</span><span class="l">km/h mean speed, no loss</span></div>
        </div>` },

    { id: "r-forecast-tau", sec: "backup", c: ["C3", "C4"], kicker: "Appendix", time: 50,
      title: "The threshold τ turns a probability into a boundary",
      notes: "Top: share of hypotheses for which Keep Lane is ensured, in the plane of speed and forecast visibility. The threshold tau turns this probability into a boundary. Bottom: the higher tau, the earlier and smoother the slowdown.",
      html: `<div class="row grow">
        <div class="col" style="flex:1.2 1 0">
          <div class="card tight grow">${fig("capability_plane.png", "Share of hypotheses where Keep Lane is ensured")}</div>
          <div class="card tight grow">${fig("admissible_speed.png", "Admissible speed for several thresholds")}</div>
        </div>
        <div class="col grow">
          <div class="card small">32 fog hypotheses, corrected on board as the fog nears</div>
          <div class="card tight stat"><span class="v" style="font-size:42px">75 → 92 m</span><span class="l">visibility needed at 120 km/h, exact forecast then <i class="m">τ</i> = 0.9</span></div>
          <div class="card tight stat"><span class="v" style="font-size:42px">95 → 165 m</span><span class="l">slowdown starts earlier</span></div>
          <div class="card tight stat"><span class="v" style="font-size:42px"><i class="m">τ</i> = 0.9</span><span class="l">chosen, <i class="m">τ</i> = 1 too conservative</span></div>
        </div></div>` },

    { id: "v-intentions", type: "video", sec: "backup", kicker: "Appendix", c: ["C3", "C4"], time: 95,
      title: "Uncertain tactical intentions",
      notes: "An intention cannot be measured: it is estimated from the kinematics. The particles hold the possible maneuvers, and each future is evaluated with its consequences. Two use cases: a cut-in, and a vehicle entering the highway.",
      video: { src: V + "intentions.mp4", parts: [[12.0, "An intention cannot be measured"], [19.75, "The tactical state of each vehicle"], [29.25, "The belief: a set of particles"], [38.75, "Each future is evaluated with its consequences"], [52.5, "The simulations, and how to read the display"], [69.75, "A cut-in, and a vehicle entering the highway"]] } },

    { id: "v-rss", type: "video", sec: "backup", kicker: "Appendix", c: ["C1"], time: 40,
      title: "What distance to keep behind the front vehicle?",
      notes: "The safe distance of RSS: enough to stop in time, and enough for the ACC to settle in smoothly behind a vehicle that slows down. It builds the required perception range of the Sense skill.",
      video: { src: A + "rss.mp4", parts: [[0.0, "How much distance to stop in time?"], [16.91, "How much distance to settle in smoothly behind it?"]] } },
  ];

  // citations numbered in order of first appearance over the defense, as in an article: the
  // in-text markers of a slide first, then its cite list. The References pages close the appendix.
  const NUM = {}, ORDER = [];
  slides.concat(backups).forEach((x) => {
    const inText = [...String(x.html || "").matchAll(/data-k="([^"]+)"/g)].flatMap((m) => m[1].split(","));
    x.refs = [...new Set(inText.concat(x.cite || []))].filter((k) => BIB[k]);
    x.refs.forEach((k) => { if (!NUM[k]) { ORDER.push(k); NUM[k] = ORDER.length; } });
    x.refs.sort((p, q) => NUM[p] - NUM[q]);
  });
  const PER = 7, refpage = {};
  for (let j = 0; j < ORDER.length; j += PER) {
    const part = ORDER.slice(j, j + PER), id = `b-refs-${j / PER + 1}`;
    part.forEach((k) => { refpage[k] = id; });
    backups.push({ id, sec: "backup", kicker: "Anexo", title: `Referencias [${j + 1}]–[${j + part.length}]`,
      html: `<ol class="refs">${part.map((k) => `<li><span class="n">[${NUM[k]}]</span><span>${BIB[k][1]}</span></li>`).join("")}</ol>` });
  }

  // CEDIM appendix slides
  backups.push({ id: "risk", cite: ["WANG2021surrogate", "glaser2010ttctiv"], sec: "backup", kicker: "Anexo · ¿qué tan riesgoso es un estado predicho?", time: 60,
      title: "Riesgo longitudinal con el vehículo delantero, TTC y TIV",
      notes: "¿Qué tan riesgoso es un estado, por ejemplo el estado predicho después de un cambio de carril? Con el vehículo delantero en el nuevo carril, usamos dos indicadores. El tiempo hasta la colisión, TTC, es el tiempo que queda antes de chocar si ambos mantienen sus velocidades; solo existe cuando el vehículo ego es más rápido. El tiempo intervehicular, TIV, es la separación en tiempo con el vehículo de adelante. Cada uno se convierte en un riesgo entre 0 y 1 con una función lineal por tramos. El TTC es crítico por debajo de 1 segundo e inofensivo por encima de 10; el TIV es crítico por debajo de medio segundo e inofensivo por encima de 2 segundos, la separación del código de tránsito francés. Se combinan con alfa, que crece con la velocidad de acercamiento. Si nos acercamos a un vehículo más lento, pesa más el TTC; a velocidades parecidas, pesa más el TIV. Con varios vehículos se toma el más crítico, y este riesgo entra en la recompensa como una penalización. Si el cambio de carril está permitido o no, eso lo decide antes la capacidad, y lo vemos en la siguiente diapositiva.",
      html: `<div class="row grow" style="gap:22px;align-items:stretch">
        <div class="card col" style="flex:1 1 0;gap:14px"><h4 style="margin:0">Dos indicadores con el vehículo delantero <i class="m">i</i> ${R("WANG2021surrogate")}</h4>
          <div class="eq" style="font-size:28px">TTC<sub><i>i</i></sub> = <span class="fr"><span><i>d<sub>i</sub></i></span><span><i>v</i><sub>ego</sub> − <i>v<sub>i</sub></i></span></span> &nbsp;<small style="font-size:18px">si <i>v</i><sub>ego</sub> &gt; <i>v<sub>i</sub></i>, si no +∞</small></div>
          <div class="eq" style="font-size:28px">TIV<sub><i>i</i></sub> = <span class="fr"><span><i>d<sub>i</sub></i></span><span><i>v</i><sub>ego</sub></span></span></div>
          <div class="eq" style="font-size:26px"><i>α<sub>i</sub></i> = max(0, min(1, (<i>v</i><sub>ego</sub> − <i>v<sub>i</sub></i>) / <i>v</i><sub>max</sub>))</div>
          <div class="eq" style="font-size:26px"><i>R<sub>i</sub></i> = <i>α<sub>i</sub></i> <i>r</i><sub>TTC</sub>(TTC<sub><i>i</i></sub>) + (1 − <i>α<sub>i</sub></i>) <i>r</i><sub>TIV</sub>(TIV<sub><i>i</i></sub>)</div>
          <div class="eq" style="font-size:26px"><i>R</i><sub>risk</sub>(<i>s</i>) = − max<sub><i>i</i></sub> <i>R<sub>i</sub></i>(<i>s</i>)</div>
          <div class="lgd one"><span class="s"><i>d<sub>i</sub></i></span><span>distancia al vehículo delantero, en el carril del estado predicho</span><span class="s"><i>α<sub>i</sub></i></span><span>si se acerca rápido, pesa más el TTC; a velocidades parecidas, el TIV</span><span class="s"><i>v</i><sub>max</sub></span><span>el límite de velocidad actual</span></div>
          <div class="card navy tight" style="margin-top:auto"><p style="margin:0;font-size:22px">Si el cambio de carril está <b>permitido</b> lo decide antes la capacidad</p></div></div>
        <div class="col" style="flex:1 1 0;gap:18px">
          <div class="card col" style="gap:6px"><h4 style="margin:0">Riesgo del tiempo hasta la colisión, <i class="m">r</i><sub>TTC</sub> ${R("glaser2010ttctiv")}</h4><svg viewBox="0 0 560 230" style="width:100%;display:block" aria-hidden="true"><line x1="58" y1="184.0" x2="536" y2="184.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="190.0" text-anchor="end" font-size="17" fill="#5b6470">0</text><line x1="58" y1="100.0" x2="536" y2="100.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="106.0" text-anchor="end" font-size="17" fill="#5b6470">0.5</text><line x1="58" y1="16.0" x2="536" y2="16.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="22.0" text-anchor="end" font-size="17" fill="#5b6470">1</text><line x1="58.0" y1="184.0" x2="58.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="58.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">0</text><line x1="97.8" y1="184.0" x2="97.8" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="97.8" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">1</text><line x1="137.7" y1="184.0" x2="137.7" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="137.7" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">2</text><line x1="217.3" y1="184.0" x2="217.3" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="217.3" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">4</text><line x1="297.0" y1="184.0" x2="297.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="297.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">6</text><line x1="376.7" y1="184.0" x2="376.7" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="376.7" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">8</text><line x1="456.3" y1="184.0" x2="456.3" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="456.3" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">10</text><line x1="536.0" y1="184.0" x2="536.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="536.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">12</text><line x1="58" y1="184.0" x2="536" y2="184.0" stroke="#262626" stroke-width="2"/><line x1="58" y1="16" x2="58" y2="184.0" stroke="#262626" stroke-width="2"/><path d="M58.0,16.0 L97.8,16.0 L456.3,184.0 L536.0,184.0 L536.0,184.0 L58.0,184.0 Z" fill="#c0392b" fill-opacity=".10"/><polyline points="58.0,16.0 97.8,16.0 456.3,184.0 536.0,184.0" fill="none" stroke="#063669" stroke-width="4" stroke-linejoin="round"/><text x="536" y="226" text-anchor="end" font-size="18" font-weight="600" fill="#262626">TTC (s)</text></svg></div>
          <div class="card col" style="gap:6px"><h4 style="margin:0">Riesgo del tiempo intervehicular, <i class="m">r</i><sub>TIV</sub> ${R("glaser2010ttctiv")}</h4><svg viewBox="0 0 560 230" style="width:100%;display:block" aria-hidden="true"><line x1="58" y1="184.0" x2="536" y2="184.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="190.0" text-anchor="end" font-size="17" fill="#5b6470">0</text><line x1="58" y1="100.0" x2="536" y2="100.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="106.0" text-anchor="end" font-size="17" fill="#5b6470">0.5</text><line x1="58" y1="16.0" x2="536" y2="16.0" stroke="#dde3ea" stroke-width="1.5"/><text x="48" y="22.0" text-anchor="end" font-size="17" fill="#5b6470">1</text><line x1="58.0" y1="184.0" x2="58.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="58.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">0</text><line x1="137.7" y1="184.0" x2="137.7" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="137.7" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">0.5</text><line x1="217.3" y1="184.0" x2="217.3" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="217.3" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">1</text><line x1="297.0" y1="184.0" x2="297.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="297.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">1.5</text><line x1="376.7" y1="184.0" x2="376.7" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="376.7" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">2</text><line x1="456.3" y1="184.0" x2="456.3" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="456.3" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">2.5</text><line x1="536.0" y1="184.0" x2="536.0" y2="190.0" stroke="#5b6470" stroke-width="1.5"/><text x="536.0" y="209.0" text-anchor="middle" font-size="17" fill="#5b6470">3</text><line x1="58" y1="184.0" x2="536" y2="184.0" stroke="#262626" stroke-width="2"/><line x1="58" y1="16" x2="58" y2="184.0" stroke="#262626" stroke-width="2"/><path d="M58.0,16.0 L137.7,16.0 L217.3,100.0 L376.7,184.0 L536.0,184.0 L536.0,184.0 L58.0,184.0 Z" fill="#c0392b" fill-opacity=".10"/><polyline points="58.0,16.0 137.7,16.0 217.3,100.0 376.7,184.0 536.0,184.0" fill="none" stroke="#063669" stroke-width="4" stroke-linejoin="round"/><text x="536" y="226" text-anchor="end" font-size="18" font-weight="600" fill="#262626">TIV (s)</text></svg></div>
        </div></div>` },
    { id: "rss", cite: ["shwartz2017RSS", "CARDENAS2025162"], sec: "backup", kicker: "Anexo · ¿está garantizado un cambio de carril?", time: 90, steps: 2,
      title: "¿Hasta dónde debe ver el vehículo?",
      notes: "Para evaluar esta habilidad de percepción (Sense), necesitamos saber hasta dónde debe ver el vehículo en cada zona. ¿Por qué RSS, Responsibility-Sensitive Safety, de Mobileye? Porque es una medida, una distancia de seguridad formal e interpretable entre un vehículo trasero y uno delantero, cuyos parámetros pueden seguir el contexto. Garantiza que el vehículo trasero nunca choque con el delantero, aun si el delantero frena lo más fuerte posible hasta detenerse. v_r y v_f son las velocidades de los vehículos trasero y delantero, rho el tiempo de reacción del vehículo trasero, a_max su aceleración máxima durante ese tiempo, b_min su frenado mínimo después, y b_max el frenado máximo del vehículo delantero. Es un peor caso, una emergencia que atiende la maniobra de riesgo mínimo, demasiado restrictivo para regular la velocidad o para cambiar de carril. (1) Nuestra adaptación, del artículo de IFAC. El vehículo delantero no se detiene, desacelera hasta una fracción R de su velocidad; el vehículo trasero reacciona como en RSS y luego mantiene un tiempo intervehicular T_IV, de 2 segundos como en el código de tránsito francés. Si el vehículo trasero nunca se acerca, solo queda su propio tiempo intervehicular. Los parámetros de frenado pueden seguir el OD, con lluvia o con la adherencia de la vía. (2) En las zonas B y C el vehículo ego es el trasero; en la zona A, el trasero es el auto de atrás. La habilidad se cumple cuando el alcance de percepción disponible cubre el requerido en las tres zonas.",
      html: `<div class="row grow" style="gap:22px;align-items:stretch">
        <div class="card col" style="flex:1 1 0;gap:12px"><h4 style="margin:0">RSS, una medida de la distancia de seguridad ${R("shwartz2017RSS")}</h4>
          <p style="margin:0;font-size:25px">El vehículo trasero nunca choca con el delantero, aun si este <b>frena hasta detenerse</b></p>
          <div class="eq" style="font-size:32px;text-align:center;margin:6px 0"><i>d</i><sub>min</sub><sup>RSS</sup>(<i>v<sub>r</sub></i>&thinsp;, <i>v<sub>f</sub></i>&thinsp;) = [ <i>v<sub>r</sub> ρ</i> + ½ <i>a</i><sub>max</sub><i>ρ</i><sup>2</sup> + <span class="fr"><span>(<i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub>)<sup>2</sup></span><span>2 <i>b</i><sub>min</sub></span></span> − <span class="fr"><span><i>v<sub>f</sub></i><sup>2</sup></span><span>2 <i>b</i><sub>max</sub></span></span> ]<sub>+</sub></div>
          <div class="lgd one"><span class="s"><i>v<sub>r</sub></i>, <i>v<sub>f</sub></i></span><span>velocidades de los vehículos trasero y delantero</span><span class="s"><i>ρ</i></span><span>tiempo de reacción del vehículo trasero</span><span class="s"><i>a</i><sub>max</sub></span><span>su aceleración máxima durante la reacción</span><span class="s"><i>b</i><sub>min</sub></span><span>su frenado mínimo después</span><span class="s"><i>b</i><sub>max</sub></span><span>frenado máximo del vehículo delantero</span><span class="s">[ · ]<sub>+</sub></span><span>nunca negativo</span></div>
          <div style="margin-top:auto">${rssFig(false)}</div>
          <p class="small" style="margin:0;color:var(--bad)">Un peor caso, demasiado restrictivo para regular la velocidad o cambiar de carril</p></div>
        <div class="card ok col" data-step="1" style="flex:1.1 1 0;gap:12px"><h4 style="margin:0">Nuestra adaptación, el alcance requerido ${R("CARDENAS2025162")}</h4>
          <p style="margin:0;font-size:25px">El vehículo delantero <b>desacelera</b> y luego queda un <b>tiempo intervehicular</b></p>
          <div class="eq" style="font-size:28px;margin:6px 0"><i>d</i><sub>req</sub>(<i>v<sub>r</sub></i>&thinsp;, <i>v<sub>f</sub></i>&thinsp;) = <span class="cases"><span><i>T</i><sub>IV</sub> <i>R v<sub>f</sub></i> + <i>d</i><sub>min</sub><sup>RSS</sup>(<i>v<sub>r</sub></i> − <i>R v<sub>f</sub></i>&thinsp;, (1 − <i>R</i>) <i>v<sub>f</sub></i>&thinsp;)<small>si <i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub> ≥ <i>R v<sub>f</sub></i></small></span><span><i>T</i><sub>IV</sub> (<i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub>)<small>en otro caso</small></span></span></div>
          <div class="lgd one"><span class="s"><i>R</i></span><span>fracción de su velocidad que conserva el vehículo delantero</span><span class="s"><i>T</i><sub>IV</sub></span><span>tiempo intervehicular que se mantiene al final</span><span class="s"><i>d</i><sub>min</sub><sup>RSS</sup>(·,·)</span><span>RSS con velocidades relativas a <i>R v<sub>f</sub></i></span></div>
          ${rssFig(true)}
          <div class="card navy tight" data-step="2" style="margin-top:auto"><p style="margin:0;font-size:24px">La habilidad se cumple cuando el alcance de percepción <b>disponible</b> cubre <i class="m">d</i><sub>req</sub> en las zonas A, B y C</p></div></div>
        </div>` },
    { id: "methods", cite: ["olsson2016BT", "Hwang2022RLhsm", "hubmann2018uncertainty", "reschka2015ability", "colwell_automated_2018"], sec: "backup", kicker: "Anexo · otros métodos", time: 90, steps: 3,
      title: "¿Cómo deciden los vehículos y cómo saben qué pueden hacer?",
      notes: "Primero, cómo decide el vehículo. Los enfoques basados en reglas, árboles de comportamiento o máquinas de estados como esta para una incorporación a la autopista, son explícitos pero se limitan a los casos que se codificaron. Los enfoques probabilísticos, MDP y POMDP, planifican sobre un horizonte y representan la incertidumbre, aquí las intenciones desconocidas en una intersección. (1) Segundo, cómo sabe el vehículo qué puede hacer. Los grafos de aptitudes y de habilidades descomponen un comportamiento en habilidades con un nivel de desempeño. El dominio operacional restringido elimina las maniobras que una capacidad perdida ya no permite. (2) Lo que tomamos para una decisión fail-operational. De la familia probabilística, una decisión a largo plazo, basada en modelos y consciente de la incertidumbre. (3) Del lado de la capacidad, una representación modular, construida de abajo hacia arriba, habilidad por habilidad, para poder extenderla. También existe una familia basada en aprendizaje; por qué no la usamos está en el anexo.",
      backups: ["b-learning"],
      html: `<div class="mth m5 grow">
          <div class="mh d">Cómo decide</div><div class="mh c" data-step="1">Cómo conoce su capacidad</div>
          <div class="mcol"><h4>Basados en reglas</h4><div class="card tight col"><div class="mimg"><img src="${F}sota_rule_fsm_left.png" alt="Máquina de estados para una incorporación a la autopista"></div><p>Árboles de comportamiento ${R("olsson2016BT")}, máquinas de estados ${R("Hwang2022RLhsm")}</p></div></div>
          <div class="mcol" data-dim="2"><h4>Probabilísticos</h4><div class="card tight col"><div class="mimg"><img src="${F}sota_prob_pomdp_left.png" alt="POMDP en una intersección con intenciones desconocidas"></div><p>MDP, POMDP ${R("hubmann2018uncertainty")}</p></div></div>
          <div class="mcol capc" data-step="1" data-dim="3"><h4>Aptitudes y habilidades</h4><div class="card tight col"><div class="mimg"><img src="${F}rw_ability_graph.png" alt="Grafo de aptitudes para un comportamiento ACC"></div><p>Grafos de aptitudes y de habilidades ${R("reschka2015ability")}</p></div></div>
          <div class="mcol capc" data-step="1" data-dim="3"><h4>Dominio restringido</h4><div class="card tight col"><div class="mimg"><img src="${F}rw_rod.png" alt="Dominio operacional restringido"></div><p>Dominio operacional restringido ${R("colwell_automated_2018")}</p></div></div>
          <div class="mres2 d" data-step="2"><span>✓ Largo plazo</span><span>✓ Basado en modelos</span><span>✓ Consciente de la incertidumbre</span></div>
          <div class="mres2 c" data-step="3"><span>✓ Modular</span><span>✓ Ascendente</span></div>
        </div>` },

    // ================================================================ 3. C1 · capability: the architecture and the MCE, illustrated by its animations,
    { id: "competencies", sec: "backup", kicker: "Anexo · ¿qué debe saber hacer un vehículo autónomo?", time: 60,
      title: "Competencias de comportamiento, de California PATH y Waymo",
      notes: "La industria y los reguladores dividen la tarea de conducción en competencias de comportamiento. California PATH propuso una lista de 28, citada por la NHTSA; Waymo la amplió con 19 más, 47 en total, que usa para probar sus vehículos. Van desde detectar la envolvente operativa, es decir el ODD, hasta circular por rotondas o responder a buses escolares. Resaltadas están las más cercanas a este trabajo. Detectar la envolvente operativa y los fallos, salir del carril para detenerse, que es la maniobra de riesgo mínimo, incorporarse, cambiar de carril, seguir a otro vehículo, y responder al clima y a la falta de marcas viales. Nuestras maniobras siguen la misma idea, la tarea de conducción descompuesta en maniobras, cada una con sus propios requisitos.",
      html: `<div class="col grow" style="gap:12px"><ol class="bcl"><li class="hl"><b>1</b><span>Detectar la envolvente operativa</span></li><li class="hl"><b>2</b><span>Detectar fallos y averías del vehículo, del sistema y de los sensores</span></li><li class="hl"><b>3</b><span>Salir del carril de circulación y estacionar</span></li><li class="hl"><b>4</b><span>Detectar y responder a cambios del límite de velocidad</span></li><li class="hl"><b>5</b><span>Realizar una incorporación a alta velocidad</span></li><li class="hl"><b>6</b><span>Realizar un cambio de carril / incorporación a baja velocidad</span></li><li class=""><b>7</b><span>Detectar y responder a un vehículo en sentido contrario que invade el carril</span></li><li class=""><b>8</b><span>Detectar zonas de adelantamiento permitido y prohibido, y actuar en ellas</span></li><li class="hl"><b>9</b><span>Realizar el seguimiento vehicular (incluido stop & go)</span></li><li class=""><b>10</b><span>Detectar y responder a vehículos detenidos</span></li><li class="hl"><b>11</b><span>Detectar y responder a cambios de carril</span></li><li class=""><b>12</b><span>Detectar y responder a obstáculos estáticos en la vía</span></li><li class=""><b>13</b><span>Detectar bicicletas, peatones, animales, etc.</span></li><li class=""><b>14</b><span>Responder a bicicletas, peatones, animales, etc.</span></li><li class=""><b>15</b><span>Detectar semáforos y señales de pare / ceda el paso</span></li><li class=""><b>16</b><span>Responder a semáforos y señales de pare / ceda el paso</span></li><li class=""><b>17</b><span>Circular por intersecciones y realizar giros</span></li><li class=""><b>18</b><span>Circular en un estacionamiento y ubicar espacios libres</span></li><li class=""><b>19</b><span>Detectar y responder a restricciones de acceso</span></li><li class=""><b>20</b><span>Detectar zonas de obras y/o personal de seguridad</span></li><li class=""><b>21</b><span>Circular por zonas de obras y/o junto a personal de seguridad</span></li><li class=""><b>22</b><span>Detectar vehículos de emergencia</span></li><li class=""><b>23</b><span>Responder a vehículos de emergencia</span></li><li class=""><b>24</b><span>Circular por rotondas</span></li><li class=""><b>25</b><span>Tomar decisiones adecuadas de prioridad de paso</span></li><li class=""><b>26</b><span>Respetar las leyes de tránsito locales y estatales</span></li><li class=""><b>27</b><span>Seguir las indicaciones de policías / personal de emergencia que dirigen el tránsito</span></li><li class=""><b>28</b><span>Responder a ciudadanos que dirigen el tránsito tras un accidente</span></li><li class=""><b>29</b><span>Detectar y responder a dispositivos temporales de control del tránsito</span></li><li class=""><b>30</b><span>Ceder el paso a peatones y ciclistas en intersecciones y cruces peatonales</span></li><li class=""><b>31</b><span>Mantener distancia de seguridad con vehículos, peatones y ciclistas al borde de la vía</span></li><li class=""><b>32</b><span>Detectar y responder a desvíos u otros cambios temporales en la circulación</span></li><li class=""><b>33</b><span>Detectar y responder a un vehículo que se incorpora</span></li><li class=""><b>34</b><span>Detectar y responder a peatones en la vía</span></li><li class=""><b>35</b><span>Mantener distancia de seguridad con ciclistas que circulan por la vía</span></li><li class=""><b>36</b><span>Detectar y responder a animales</span></li><li class=""><b>37</b><span>Detectar y responder a motociclistas</span></li><li class=""><b>38</b><span>Detectar y responder a buses escolares</span></li><li class=""><b>39</b><span>Sortear cierres de vía imprevistos</span></li><li class=""><b>40</b><span>Cruzar pasos a nivel</span></li><li class=""><b>41</b><span>Realizar maniobras de retroceso adecuadas</span></li><li class=""><b>42</b><span>Detectar y responder a la pérdida de control del vehículo (p. ej., menor adherencia)</span></li><li class="hl"><b>43</b><span>Detectar y responder a clima o iluminación imprevistos fuera de la capacidad del vehículo</span></li><li class=""><b>44</b><span>Detectar y responder a condiciones de iluminación imprevistas (p. ej., cortes de energía)</span></li><li class=""><b>45</b><span>Detectar y responder a situaciones de seguridad sin colisión (p. ej., puertas entreabiertas)</span></li><li class="hl"><b>46</b><span>Detectar y responder a marcas viales o señalización desgastadas o ausentes</span></li><li class=""><b>47</b><span>Detectar y responder a vehículos que se estacionan en la calzada</span></li></ol>
        <div class="row" style="justify-content:space-between;align-items:center;gap:20px"><span class="pill">Resaltadas · las más cercanas a este trabajo</span><span class="xs mute">Fuentes · NHTSA, DOT HS 813 073 (2021), Tabla 3.3 · Nowakowski et al., California PATH (2015) · Waymo Safety Report (2018)</span></div></div>` });

  // appendix index: one link per appendix slide
  backups[0].html = `<div class="body"><div class="bindex">${backups.slice(1).map((b, j) =>
    `<a data-go="${b.id}"><b>A${j + 1}</b><span>${b.title}</span></a>`).join("")}</div></div>`;

  // CEDIM: a short appendix for the questions
  const APX = [backups[0]].concat(["v-fog", "risk", "rss", "methods", "competencies"].map((id) => backups.find((b) => b.id === id)));
  APX[0].html = `<div class="body"><div class="bindex">${APX.slice(1).map((b, j) =>
    `<a data-go="${b.id}"><b>A${j + 1}</b><span>${b.title}</span></a>`).join("")}</div></div>`;

  window.TALK = {
    footer: "Rhandy Pablo Cardenas Curo  ·  CEDIM  ·  Toma de decisiones fail-operational para vehículos inteligentes",
    // CEDIM version: a short appendix
    sections, slides, backups: APX, bib: BIB, bibnum: NUM, refpage: {},
  };
})();
