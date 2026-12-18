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
        <div class="frm" style="left:0;top:0;width:340px;height:712px"><span class="frt">Input preparation</span></div>
        <div class="pn" style="left:14px;top:40px;width:312px;height:160px"><div class="ph"><span class="k">A</span>Context sources</div>
          <div class="pb"><div><b>Perception &amp; localization</b><div class="t">cameras · LiDAR · radar · GNSS</div></div><div><b>V2X</b> <span class="t">vehicles, infrastructure</span></div><div><b>Digital map</b> <span class="t">road topology</span></div></div></div>
        <div class="pn" style="left:14px;top:238px;width:312px;height:92px"><div class="ph"><span class="k">B</span>World model</div><div class="pb">Fusion, tracking, context update</div></div>
        <div class="pn" style="left:14px;top:368px;width:312px;height:334px"><div class="ph"><span class="k">C</span>State representation</div>
          <div class="pb ctr"><div class="eqs"><i>𝒮</i> = OD × <i>p</i><sub>ego</sub> × {<i>p<sub>i</sub></i>}</div><div class="t">Operational domain (OD)</div><img src="${F}arch_od.jpg" alt="Operational domain: weather, road type, speed limit" style="width:270px"><div class="t">Dynamic scenario, ego and other vehicles</div><img src="${F}arch_scen.jpg" alt="Ego vehicle and surrounding vehicles" style="width:228px"></div></div>
        <div class="pn" style="left:0;top:752px;width:340px;height:100px"><div class="ph"><span class="k">G</span>Input environment</div><img class="cover" src="${F}arch_env.jpg" alt="Highway traffic"></div>

        <div class="pn" style="left:430px;top:0;width:940px;height:196px"><div class="ph"><span class="k">D</span>Strategic layer<span class="s">Mission and route planning at the road-network level</span></div>
          <div class="pb row"><img src="${F}arch_city.jpg" alt="Route on a city map" style="width:640px;height:107px;border-radius:8px"><div class="rp"><b>Route plan <i>𝓡</i></b><ul><li>Road segments</li><li>Upcoming exit</li><li>Destination</li></ul></div></div></div>

        <div class="pn tac" style="left:430px;top:262px;width:940px;height:447px"><div class="ph"><span class="k">E</span>Tactical layer<span class="s">Maneuver decisions with ensured maneuver capabilities</span><span class="tag">Contribution</span></div></div>

        <div class="pn" style="left:1460px;top:262px;width:332px;height:447px"><div class="ph"><span class="k">F</span>Operational layer</div></div>
        <div class="pn sb" style="left:1474px;top:304px;width:304px;height:164px"><div class="ph"><span class="k">F1</span>ADAS features selector</div><img src="${F}arch_adas.png" alt="ACC, LCA, SALC and MRM execution" style="width:288px;margin:6px 6px 0"></div>
        <div class="pn sb" style="left:1474px;top:498px;width:304px;height:96px"><div class="ph"><span class="k">F2</span>Trajectory planner</div><img src="${F}arch_traj2.jpg" alt="Reference trajectory" style="height:40px;width:auto;display:block;margin:2px auto 0"></div>
        <div class="pn sb" style="left:1474px;top:622px;width:304px;height:78px"><div class="ph"><span class="k">F3</span>Low-level control</div><div class="pb ctr" style="justify-content:center;flex:1;padding:4px 8px">Lateral and longitudinal control</div></div>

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
          <text class="vl" transform="translate(381 192) rotate(-90)" text-anchor="middle">Map + ego pose</text>
        </svg>
        <div class="sig" style="left:182px;top:207px">Observations</div>
        <div class="sig" style="left:182px;top:331px;font-size:13.5px;line-height:1.15">Integrated world<br>representation</div>
        <div class="sig" style="left:346px;top:466px">Current<br>state <i>s</i><sub>0</sub></div>
        <div class="sig" style="left:914px;top:214px">Route plan <i>𝓡</i></div>
        <div class="sig zh" style="left:1080px;top:344px;width:282px;text-align:right">Current action <i>a<sub>t</sub></i> = (<i>m<sub>t</sub></i>, <i>θ<sub>t</sub></i>)</div>
        <div class="sig" style="left:1634px;top:471px;font-size:13.5px">Selected feature + <i>θ<sub>t</sub></i></div>
        <div class="sig" style="left:1634px;top:597px;font-size:13.5px">Reference trajectory <i>T</i></div>
        <div class="sig" style="left:1180px;top:778px">Control commands <i>u<sub>t</sub></i></div>
        <div class="sig" style="left:182px;top:722px">Measurements</div>
        </div>
        <div class="q" data-until="1" style="left:430px;top:372px;width:940px"><div class="qm">?</div><div class="qt">Which maneuver, and when?</div></div>

        <div class="dt">
        <div class="pn after" data-step="1" style="left:110px;top:386px;width:552px;height:240px"><div class="ph"><span class="k">E2</span>Planning horizon builder<span class="s">states (MDP) · beliefs (POMDP)</span></div></div>

        <div class="pn" data-step="2" style="left:110px;top:96px;width:552px;height:240px"><div class="ph"><span class="k">E1</span>Maneuver Capability Estimator<span class="tag cap">Monitoring</span></div>
          <div class="mce">
            <div><h5>Sense</h5><span class="sk l">Sense skill 1</span><span class="sk b">Sense skill 2</span><span class="sk k">Sense skill 3</span></div>
            <div><h5>Think</h5><span class="sk l">Think skill 1</span><span class="sk b">Think skill 2</span><span class="sk k">Think skill 3</span></div>
            <div><h5>Act</h5><span class="sk b">Act skill 1</span><span class="sk l">Act skill 2</span><span class="sk k">Act skill 3</span></div>
          </div>
          <div class="lg"><span class="sk k sw"></span>KL requires <span class="sk l sw"></span>LCL requires · ensured if all its skills hold in <i>s<sub>i</sub></i></div></div>

        <div class="pn mg" data-step="4" style="left:760px;top:96px;width:400px;height:240px"><div class="ph"><span class="k"><i>𝓜</i></span>MDP / POMDP with ensured maneuvers</div>
          <div class="pb"><ul class="ls"><li>States <i>s<sub>i</sub></i>, or beliefs <i>b<sub>i</sub></i>, up to horizon <i>H</i></li><li>Actions restricted to <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</li><li>Predicted transitions (<i>s<sub>i</sub></i>, <i>a</i>, <i>s′</i>)</li></ul><div class="t" style="margin-top:4px"><b class="mgt">Capability enters the model</b> before the policy is optimized</div></div></div>

        <div class="pn" data-step="3" style="left:760px;top:430px;width:400px;height:196px"><div class="ph"><span class="k">E3</span>State predictor<span class="s">+ electronic horizon (V2X)</span></div>
          <div class="e3"><figure><img src="${F}arch_e3in.jpg" alt="Input state and lane change to the left"><figcaption>state <i>s<sub>i</sub></i> + maneuver <i>a</i></figcaption></figure><span class="ar1">→</span><figure><img src="${F}arch_e3out.jpg" alt="Predicted state"><figcaption>predicted state <i>s′</i></figcaption></figure></div>
          <div class="eqs" style="text-align:center;font-size:19px"><i>s′</i> = <i>f</i>(<i>s<sub>i</sub></i>, <i>a</i>), &nbsp;<i>a</i> ∈ <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div></div>

        <div class="pn" data-step="4" style="left:1210px;top:130px;width:566px;height:496px"><div class="ph"><span class="k">E4</span>Policy planner<span class="tag cho">Choice</span></div>
          <div class="e4">
            <div class="blk"><div class="sh"><span class="k">E4.1</span>Reward evaluation</div>
              <table class="rw"><tr><td>Safety</td><td>collision, TTC / TIV risk</td><td><i>R</i><sub>collision</sub>, <i>R</i><sub>risk</sub></td></tr>
                <tr><td>Legal</td><td>speed limit</td><td><i>R</i><sub>legal</sub></td></tr>
                <tr><td>Progress</td><td>driving speed</td><td><i>R</i><sub>speed</sub></td></tr>
                <tr><td>Route</td><td>itinerary lane, next exit</td><td><i>R</i><sub>route</sub></td></tr>
                <tr><td>Operability</td><td>ensured maneuvers, MRM</td><td><i>R</i><sub>op</sub>, <i>R</i><sub>time</sub></td></tr></table>
              <div class="eqs" style="text-align:center;margin-top:6px"><i>R</i>(<i>s</i>) = Σ<sub><i>k</i></sub> <i>W<sub>k</sub></i> <i>R<sub>k</sub></i>(<i>s</i>)</div></div>
            <div class="blk"><div class="sh"><span class="k">E4.2</span>Solver</div>
              <div class="eqs" style="font-size:20px;text-align:center"><i>V</i>(<i>s</i>) = max<sub><i>a</i> ∈ <i>A</i><sub>ens</sub>(<i>s</i>)</sub> [ <i>R</i>(<i>s</i>, <i>a</i>) + <i>γ</i> Σ<sub><i>s′</i></sub> <i>P</i>(<i>s′</i> | <i>s</i>, <i>a</i>) <i>V</i>(<i>s′</i>) ]</div>
              <div class="t" style="text-align:center">value iteration (MDP) · Monte Carlo tree search (POMDP)</div>
              <div class="cpc1">max over <i>A</i><sub>ens</sub>(<i>s</i>) only, <b>capability precedes choice</b></div></div>
            <div class="po">Policy <i>π</i></div>
          </div></div>

        <div class="outc" data-step="5" style="left:110px;top:660px;width:1340px;height:176px">
          <div class="o1"><div class="ot">A sequence of maneuvers</div><div class="eqs big"><i>π</i>(<i>s</i><sub>0</sub>) = <i>A</i><sub>1</sub> → <i>A</i><sub>2</sub> → <i>A</i><sub>3</sub></div><div class="t">here keep lane → change left → change right</div></div>
          <img src="${F}arch_pol.jpg" alt="Sequence KL, LCL, LCR" style="width:540px;border-radius:8px">
          <div class="o3"><b>Only <i>A</i><sub>1</sub> is executed</b><div class="t">then the plan is rebuilt from the new state (receding horizon)</div></div></div>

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
              <text class="dl" x="290" y="446">depth 0</text><text class="dl" x="470" y="446">depth 1</text><text class="dl" x="640" y="446">depth 2</text><text class="dl" x="738" y="446">… <tspan font-style="italic" font-family="Cambria Math, serif">H</tspan></text>
              <text class="el bad" x="672" y="616" style="font-size:13px">✕ not ensured</text>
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
        <div class="sig t after" data-step="1" style="left:14px;top:546px">from C</div>
        <div class="sig" data-step="2" style="left:104px;top:349px;width:150px;text-align:right">Query with state <i>s<sub>i</sub></i></div>
        <div class="sig" data-step="2" style="left:532px;top:347px"><i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div>
        <div class="sig" data-step="3" style="left:668px;top:440px"><i>s<sub>i</sub></i>, <i>A</i><sub>ens</sub>(<i>s<sub>i</sub></i>)</div>
        <div class="sig" data-step="3" style="left:672px;top:597px">(<i>s<sub>i</sub></i>, <i>a</i>, <i>s′</i>)</div>
        <div class="sig" data-step="4" style="left:1262px;top:84px">Route plan <i>𝓡</i> from D</div>
        <div class="sig" data-step="5" style="left:1342px;top:630px">policy <i>π</i></div>
        <div class="sig" data-step="5" style="left:1490px;top:714px"><i>a<sub>t</sub></i> = (<i>m<sub>t</sub></i>, <i>θ<sub>t</sub></i>)</div>
        <div class="sig t" data-step="5" style="left:1470px;top:758px;line-height:1.2">current action, to the<br>ADAS features selector (F1)</div>
        </div>
      </div>`;
  // the architecture in its final state (all steps shown), for the later zoom and recap slides
  let archN = 0;
  const REQ = `<i>R</i>(<i>s</i>) = <span class="grp sf"><span><i>W</i><sub>collision</sub><i>R</i><sub>collision</sub> + <i>W</i><sub>risk</sub><i>R</i><sub>risk</sub></span><span class="lab">safety</span></span> + <span class="grp lg"><span><i>W</i><sub>legal</sub><i>R</i><sub>legal</sub></span><span class="lab">legal</span></span> + <span class="grp pr"><span><i>W</i><sub>speed</sub><i>R</i><sub>speed</sub></span><span class="lab">progress</span></span> + <span class="grp rt"><span><i>W</i><sub>route</sub><i>R</i><sub>route</sub></span><span class="lab">route</span></span> + <span class="grp op"><span><span class="tm top"><i>W</i><sub>op</sub><i>R</i><sub>op</sub></span> + <span class="tm ttime"><i>W</i><sub>time</sub><i>R</i><sub>time</sub></span></span><span class="lab">operability</span></span>`;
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
      ${bar(310, fG + 60, 22, "#7d8a9c", adapt ? "front slows down to <tspan font-style='italic'>R v</tspan><tspan font-size='11' font-style='italic'>f</tspan>" : "front brakes, <tspan font-style='italic'>b</tspan><tspan font-size='11'>max</tspan>, until it stops")}
      ${car(20, "#063669")}${car(250, "#7d8a9c")}${car(rG, "#063669", 1)}${car(fG, "#7d8a9c", 1)}
      <text x="50" y="62" text-anchor="middle" font-size="19" font-style="italic" fill="#063669">v<tspan font-size="13" dy="4">r</tspan></text>
      <text x="280" y="62" text-anchor="middle" font-size="19" font-style="italic" fill="#4a5668">v<tspan font-size="13" dy="4">f</tspan></text>
      ${bar(80, 152, 144, "#f2a900", "ρ")}${bar(152, rG + 60, 144, "#063669", adapt ? "brakes, <tspan font-style='italic'>b</tspan><tspan font-size='11'>min</tspan>, to <tspan font-style='italic'>R v</tspan><tspan font-size='11' font-style='italic'>f</tspan>" : "brakes, <tspan font-style='italic'>b</tspan><tspan font-size='11'>min</tspan>")}
      ${brk(80, 250, 186, adapt ? "<tspan font-style='italic'>d</tspan><tspan font-size='13' dy='4'>req</tspan>" : "<tspan font-style='italic'>d</tspan><tspan font-size='13' dy='4'>min</tspan><tspan font-size='13' dy='-12'>RSS</tspan>")}
      ${adapt ? brk(rG + 60, fG, 186, "<tspan font-style='italic'>T</tspan><tspan font-size='13' dy='4'>IV</tspan><tspan dy='-4' font-style='italic'> R v</tspan><tspan font-size='13' dy='4' font-style='italic'>f</tspan>") : `<text x="${(rG + 60 + fG) / 2}" y="212" text-anchor="middle" font-size="16" fill="#1e8a3c" font-weight="700">no collision</text>`}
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
    { id: "intro", short: "Intro", n: 1, page: "sec-intro", kicker: "Introduction", title: "Introduction", toc: "Introduction",
      ch: "Introduction",
      thread: ["The ODD", "Monitored, not decided", "The problem", "The idea", "The aim"],
      sub: "As conditions change, can the vehicle keep deciding safely?" },
    { id: "sota", short: "State of the art", n: 2, page: "sec-sota", kicker: "State of the art", title: "State of the art", toc: "State of the art",
      ch: "State of the art",
      sub: "How is the decision taken today, and where is the ODD?" },
    // ODD-aptive is the whole framework; it follows capability, then choice
    { id: "c1", short: "ODD-aptive", n: 3, page: "sec-c1", kicker: "ODD-aptive", title: "Decisional capability", toc: "Decisional capability",
      ch: "ODD-aptive", c: ["C1"],
      grp: "ODD-aptive", blk: "Capability", part: "Decisional capability",
      sub: "What is the vehicle capable of doing?" },
    { id: "c2", short: "ODD-MDP", n: 3, page: "sec-c2", kicker: "ODD-aptive · Decision-making", title: "ODD-MDP", toc: "Decision-making · ODD-MDP",
      ch: "ODD-aptive · Decision-making", c: ["C2"], pubk: "11097482",
      grp: "ODD-aptive", blk: "Choice", part: "Decision-making", partSub: "What is the best decision to execute?",
      sub: "Which sequence of ensured maneuvers?" },
    { id: "c3", short: "ODD-POMDP", n: 3, page: "sec-c3", kicker: "ODD-aptive · Decision-making", title: "ODD-POMDP", toc: "Decision-making · ODD-POMDP",
      ch: "ODD-aptive · Decision-making", c: ["C3"],
      grp: "ODD-aptive", blk: "Choice", part: "Decision-making", partSub: "What is the best decision to execute?",
      sub: "And when the information is uncertain?" },
    { id: "concl", short: "Conclusion", n: 4, page: "sec-concl", kicker: "Conclusion", title: "Conclusions and perspectives", toc: "Conclusions and perspectives",
      ch: "Conclusion",
      sub: "Contributions, evidence, limitations and future directions" },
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
    { id: "title", type: "title", title: "Fail-operational decision-making for intelligent vehicles", time: 30,
      notes: "Good afternoon, and thank you to CEDIM for the invitation. This work comes from my PhD, carried out between Heudiasyc at UTC and Ampère, Renault Group. Its question: how can a vehicle keep taking safe decisions while its driving conditions change.",
      html: `<div class="ttl"><div class="left"><div class="main"><div class="lbl">CEDIM seminar</div>
        <h1>Fail-operational decision-making for intelligent vehicles</h1><div class="rule"></div>
        <div class="author">Dr. Rhandy Pablo Cardenas Curo</div>
        <div class="aff">Heudiasyc, UMR CNRS 7253 · Université de technologie de Compiègne<br>Renault Group, Ampère</div>
        <div class="date">18 December 2026 · CEDIM</div></div>
        <div class="logos"><img class="hds" src="${F}logo_heudiasyc.png" alt="Heudiasyc"><img class="utc" src="${F}logo_utc.png" alt="Université de technologie de Compiègne"><img class="cnrs" src="${F}logo_cnrs.png" alt="CNRS"><img class="rg" src="${F}logo_renault.png" alt="Renault Group"></div></div>
        <div class="cvside"><svg class="cvart" viewBox="0 0 640 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="cg" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#0b4a8c"/><stop offset="1" stop-color="#063669"/></radialGradient><filter id="fb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><linearGradient id="fade" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fbb515"/><stop offset="1" stop-color="#fbb515" stop-opacity="0"/></linearGradient></defs><rect width="640" height="1080" fill="url(#cg)"/><path d="M70,1080 C70,950.0 95,950.0 95,820 C95,690.0 195,690.0 195,560 C195,480.0 205,480.0 205,400 C205,285.0 150,285.0 150,170 C150,85.0 120,85.0 120,0 L520,0 C520,85.0 490,85.0 490,170 C490,285.0 435,285.0 435,400 C435,480.0 445,480.0 445,560 C445,690.0 545,690.0 545,820 C545,950.0 570,950.0 570,1080 Z" fill="#60a5fa" fill-opacity=".09"/><path d="M70,1080 C70,950.0 95,950.0 95,820 C95,690.0 195,690.0 195,560 C195,480.0 205,480.0 205,400 C205,285.0 150,285.0 150,170 C150,85.0 120,85.0 120,0" fill="none" stroke="#8fb8ec" stroke-opacity=".7" stroke-width="2.5" stroke-dasharray="12 9"/><path d="M570,1080 C570,950.0 545,950.0 545,820 C545,690.0 445,690.0 445,560 C445,480.0 435,480.0 435,400 C435,285.0 490,285.0 490,170 C490,85.0 520,85.0 520,0" fill="none" stroke="#8fb8ec" stroke-opacity=".7" stroke-width="2.5" stroke-dasharray="12 9"/><ellipse cx="150" cy="330" rx="190" ry="70" fill="#dfe9f5" fill-opacity="0.16" filter="url(#fb)"/><ellipse cx="470" cy="300" rx="200" ry="80" fill="#dfe9f5" fill-opacity="0.15" filter="url(#fb)"/><ellipse cx="320" cy="430" rx="240" ry="60" fill="#dfe9f5" fill-opacity="0.12" filter="url(#fb)"/><ellipse cx="330" cy="220" rx="260" ry="70" fill="#dfe9f5" fill-opacity="0.1" filter="url(#fb)"/><path d="M320,860 C320,780.0 110,780.0 110,700" fill="none" stroke="#e86b6b" stroke-opacity=".85" stroke-width="2.2"/><path d="M103,693L117,707M117,693L103,707" stroke="#e86b6b" stroke-width="3" stroke-linecap="round"/><path d="M320,860 C320,780.0 220,780.0 220,700" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M320,860 C320,780.0 425,780.0 425,700" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M320,860 C320,780.0 535,780.0 535,700" fill="none" stroke="#e86b6b" stroke-opacity=".85" stroke-width="2.2"/><path d="M528,693L542,707M542,693L528,707" stroke="#e86b6b" stroke-width="3" stroke-linecap="round"/><path d="M220,700 C220,620.0 150,620.0 150,540" fill="none" stroke="#e86b6b" stroke-opacity=".85" stroke-width="2.2"/><path d="M143,533L157,547M157,533L143,547" stroke="#e86b6b" stroke-width="3" stroke-linecap="round"/><path d="M220,700 C220,620.0 250,620.0 250,540" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M320,700 C320,620.0 292,620.0 292,540" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M425,700 C425,620.0 400,620.0 400,540" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M425,700 C425,620.0 490,620.0 490,540" fill="none" stroke="#e86b6b" stroke-opacity=".85" stroke-width="2.2"/><path d="M483,533L497,547M497,533L483,547" stroke="#e86b6b" stroke-width="3" stroke-linecap="round"/><path d="M250,540 C250,460.0 228,460.0 228,380" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M228,380 C228,315.0 214.2,315.0 214.2,250" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/><path d="M250,540 C250,460.0 268,460.0 268,380" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M268,380 C268,315.0 260.2,315.0 260.2,250" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/><path d="M292,540 C292,460.0 300,460.0 300,380" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M300,380 C300,315.0 297.0,315.0 297.0,250" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/><path d="M352,540 C352,460.0 384,460.0 384,380" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M384,380 C384,315.0 393.6,315.0 393.6,250" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/><path d="M400,540 C400,460.0 420,460.0 420,380" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="2.2"/><path d="M420,380 C420,315.0 435.0,315.0 435.0,250" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/><path d="M400,540 C400,460.0 462,460.0 462,380" fill="none" stroke="#e86b6b" stroke-opacity=".85" stroke-width="2.2"/><path d="M455,373L469,387M469,373L455,387" stroke="#e86b6b" stroke-width="3" stroke-linecap="round"/><path d="M320,860 C320,780.0 320,780.0 320,700 M320,700 C320,620.0 352,620.0 352,540 M352,540 C352,460.0 340,460.0 340,380" fill="none" stroke="#fbb515" stroke-width="12" stroke-opacity=".35" filter="url(#gl)"/><path d="M320,860 C320,780.0 320,780.0 320,700 M320,700 C320,620.0 352,620.0 352,540 M352,540 C352,460.0 340,460.0 340,380" fill="none" stroke="#fbb515" stroke-width="5" stroke-linecap="round"/><path d="M340,380 C340,265.0 328,265.0 328,150" fill="none" stroke="url(#fade)" stroke-width="5" stroke-linecap="round"/><circle cx="220" cy="700" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="320" cy="700" r="8" fill="#fbb515" stroke="#fbb515" stroke-opacity="1" stroke-width="2.5"/><circle cx="425" cy="700" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="250" cy="540" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="292" cy="540" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="352" cy="540" r="8" fill="#fbb515" stroke="#fbb515" stroke-opacity="1" stroke-width="2.5"/><circle cx="400" cy="540" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="228" cy="380" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="268" cy="380" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="300" cy="380" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="340" cy="380" r="8" fill="#fbb515" stroke="#fbb515" stroke-opacity="1" stroke-width="2.5"/><circle cx="384" cy="380" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><circle cx="420" cy="380" r="6" fill="#063669" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.5"/><rect x="294" y="867" width="52" height="96" rx="16" fill="#ffffff"/><rect x="301" y="885" width="38" height="20" rx="6" fill="#063669"/><rect x="303" y="937" width="34" height="12" rx="5" fill="#063669" fill-opacity=".85"/><rect x="298" y="869" width="10" height="5" rx="2" fill="#fbb515"/><rect x="332" y="869" width="10" height="5" rx="2" fill="#fbb515"/><text x="97" y="990" fill="#8fb8ec" font-size="22" font-weight="700" letter-spacing="4">ODD</text></svg></div></div>` },

    { id: "agenda", type: "agenda", kicker: "Outline of the defense", time: 40,
      title: "Agenda",
      notes: "The agenda. After the introduction come the fundamentals and the state of the art. Then the three contributions of the method: first the capability of the vehicle, then the choice, with an MDP and then a POMDP; each step is illustrated with its animations. The validation, in simulation and on the prototype vehicle, comes at the end, before the conclusions and perspectives. Each line links to its part." },

    // ================================================================ 1. introduction: the ODD, monitored but not decided, the problem, the idea and the question, the aim, the contributions
    { id: "sec-intro", type: "section", sec: "intro", dark: true, title: "Introduction", time: 10 },
    { id: "v-intro", th: "When perception fails", type: "video", sec: "intro", time: 30,
      title: "When the vehicle does not perceive enough",
      notes: "Real cases. A robotaxi in Phoenix meets a flooded road: it goes back and forth, it does not know what to do. Another one, in Dallas, drives into the water. And in fog, the driving assistance hands control back to the driver, suddenly. In every case, the context reduced what the vehicle can perceive, and the system had no plan for it. This is the question of this thesis: how to keep deciding safely when the context degrades. Sources: The Weather Network and Storyful, 2026; Tesla Driver, YouTube, 2019.",
      video: { src: V + "intro_visibility.mp4?v=3", parts: [[0.0, "A flooded road, the robotaxi goes forward and back, then ends up in the water"], [19.9, "In fog, the assistance hands back control"]], end: 26.9 } },


    { id: "odd", cite: ["mercedes2019drivepilot", "sae2021taxonomy", "nhtsa2021odd"], th: "The ODD", sec: "intro", kicker: "Motivation · what is the ODD?", time: 75, steps: 2,
      title: "Where is an automated vehicle designed to operate?",
      notes: "Let us start with the levels of driving automation defined by SAE. The big step is between Level 2 and Level 3: up to Level 2 the driver monitors and is the fallback; from Level 3, while the system is engaged, it performs the whole driving task and the responsibility shifts to the system, which must know its own limits. Mercedes-Benz Drive Pilot is the first Level 3 system approved in Europe. To say where it may drive, Mercedes describes a driving scene with five conditions: a highway with lane markings, dense traffic, a route covered by the HD map, and suitable weather. (1) This description has a name: the Operational Design Domain, the ODD. SAE J3016 defines it as the operating conditions under which a driving automation system, or a feature of it, is specifically designed to function. The designer knows the performance of the system and states the contexts in which it works correctly and safely; outside the ODD, the system is beyond its limits. (2) How is it described in general? As a taxonomy: here the one proposed by the NHTSA, six top-level dimensions, each broken down into sub-attributes. Physical infrastructure: roadway types, such as divided highways or urban streets, roadway surfaces, edges such as lane markings or barriers, and geometry, such as curves and slopes. Operational constraints: speed limits and traffic conditions. Objects: signage, other road users such as vehicles, pedestrians and cyclists, and non-road-user obstacles. Connectivity: vehicle-to-vehicle communication, traffic density information, remote fleet management, infrastructure sensors. Environmental conditions: weather such as rain, snow or fog, weather-induced road conditions, particulate matter, illumination such as night or sun glare. Zones: geofencing, traffic management zones, school or construction zones, regions or states, interference zones such as tunnels. Defining it is already a demanding task. But once it is defined, the question becomes: the context keeps changing, so how does the vehicle decide with respect to it?",
      html: `<div class="row grow">
        <div class="card col" style="flex:1.15 1 0;gap:12px">
          <div class="saestrip" aria-label="SAE levels of driving automation: from Level 3, the system is the fallback">
            <div class="grp drv"><div class="lv">L0</div><div class="lv">L1</div><div class="lv">L2</div><div class="who">Driver fallback</div></div>
            <div class="step" aria-hidden="true"></div>
            <div class="grp sys"><div class="lv on">L3</div><div class="lv">L4</div><div class="lv">L5</div><div class="who">System fallback</div></div>
          </div>
          <img src="${F}odd_mercedes.jpg" alt="Mercedes-Benz Drive Pilot ODD shown as a driving scene" style="width:100%;flex:1;min-height:0;object-fit:contain;border-radius:10px">
          <p style="margin:0;text-align:center;font-size:26px"><b>Mercedes-Benz Drive Pilot</b>, the first Level 3 approved in Europe ${R("mercedes2019drivepilot")}</p></div>
        <div class="col grow" style="flex:1 1 0;gap:22px;justify-content:center">
          <div class="card navy" data-step="1" style="padding:30px 38px"><h3 style="margin:0 0 16px;font-size:36px;white-space:nowrap">Operational Design Domain (ODD)</h3>
            <div class="quote" style="font-size:30px;color:#fff;line-height:1.35">“Operating conditions under which a given driving automation system or feature thereof is <b style="color:var(--amber)">specifically designed to function</b>,</div>
            <div style="font-size:21px;line-height:1.45;color:#c7d3e3;margin-top:10px;font-style:italic">including, but not limited to, environmental, geographical, and time-of-day restrictions, and/or the requisite presence or absence of certain traffic or roadway characteristics.”</div>
            <p class="xs" style="margin:12px 0 0;opacity:.8">SAE J3016 ${R("sae2021taxonomy")}</p></div>
          <div class="card" data-step="2"><h4>Described as a taxonomy</h4><div class="oddtax">
              <div><b>Physical infrastructure</b></div><div><b>Operational constraints</b></div><div><b>Objects</b></div>
              <div><b>Connectivity</b></div><div><b>Environmental conditions</b></div><div><b>Zones</b></div>
            </div><p class="xs mute" style="margin:10px 0 0">NHTSA ${R("nhtsa2021odd")}</p></div>
        </div></div>` },

    { id: "context", cite: ["cardenas2025context_aware", "charmet2024monitoring"], th: "Monitored, not decided", sec: "intro", kicker: "Motivation · how the ODD is used today", time: 75, steps: 4,
      title: "The ODD is defined, but the operational domain evolves",
      notes: "Now the ODD is defined, even if it is a demanding task. The difficulty is that the context does not stay fixed. Along one route, the context keeps changing: a highway exit, road works, missing lane markings, a tunnel, a traffic jam, a curve, rain expected ahead. The ODD, fixed by design, does not change. What changes is the operational domain, OD: the conditions the vehicle actually faces, one instance within the space of the ODD. This is what we call the OD in the rest of the presentation. Staying in the ODD means keeping the OD inside it, now and on the route ahead. (1) Today, the ODD is mostly monitored, for instance by estimating the time before leaving it, with isolated condition checks and margins, but it rarely enters the decision process itself: decisions are taken without checking that the vehicle will be able to manage them, and the limit is noticed once it is crossed, with an abrupt deactivation, an emergency stop or, for a fleet, a suspended service. (2) What is needed is to anticipate the fallback strategies, before the context degrades. (3) Two fallback strategies exist: a minimal risk maneuver, where the system itself stops the vehicle, in its lane or on the hard shoulder; or a takeover, where the human retakes control. (4) This work ensures the first one: a minimal risk maneuver kept reachable along the route.",
      html: `<div class="row grow" style="gap:24px">
        <div class="card col" style="flex:0 0 600px;padding:20px 24px"><h4>One route, an evolving operational domain ${R("cardenas2025context_aware")}</h4>${fig("context_changes.png", "Target route with context changes: highway exit, road works, missing lane markings, tunnel, traffic jam, curved road, expected rain")}</div>
        <div class="col grow" style="justify-content:center;gap:16px;min-width:0">
          <div class="card accent tight"><h3 style="margin:0">Operational domain (OD), the current conditions</h3><p style="margin:6px 0 0">An instance within the ODD, evolving along the whole itinerary</p></div>
          <div class="card bad tight" data-step="1"><h3 style="margin:0">Today: Monitor, then react ${R("charmet2024monitoring")}</h3></div>
          <div class="card ok tight fbneed" data-step="2"><h3 style="margin:0">Needed: Anticipate the fallback strategies</h3></div>
          <div class="fbs" data-step="3">
            <div class="fbo mrm" data-dim="4"><span class="fba">⬇</span><div class="fbv"><video src="${V}fb_mrm_anim.mp4?v=2" autoplay muted loop playsinline></video></div><p><b>Minimal risk maneuver (MRM)</b></p><span class="pill ok fbp">Considered in this work</span></div>
            <div class="fbo tko" data-dim="4"><span class="fba">⬇</span><div class="fbv"><video src="${V}fb_takeover_real.mp4" autoplay muted loop playsinline></video><span class="fbsrc">Source: Mercedes-Benz DRIVE PILOT, Planet Car News</span></div><p><b>Takeover</b></p></div>
          </div>
        </div></div>` },

    { id: "v-problem-a", th: "The problem", type: "video", sec: "intro", time: 45,
      title: "Monitoring is good, but not enough",
      notes: "Why is monitoring the ODD not enough? Here the band is the ODD, and rain ahead narrows it. The vehicle plans its maneuvers and monitoring checks each one: it is admissible when it is taken. (pause) But monitoring only looks one step ahead. Without anticipation, the ensured options decrease at each step, until the vehicle reaches a state with no fallback left, although no single decision was wrong.",
      // a short stop after the first step, to point at the rain ahead; then the rest in one go
      video: { src: A + "problem.mp4?v=8", parts: [[0.0, "Monitoring is good, but not enough"], [3.5, "Without anticipation, no fallback left"]], end: 16.0 } },

    { id: "question", th: "The idea", sec: "intro", kicker: "Problem statement · our idea", time: 70, steps: 1,
      title: "From monitoring to deciding",
      notes: "Hence the research question: how can an intelligent vehicle ensure ODD-compliant decision-making as its operational context continuously evolves? ODD-compliant means more than admissible when chosen: the decision keeps the vehicle within its ODD throughout its execution, and leads to states from which it can keep operating. (1) Our idea is to bring the ODD into the decision, with one principle that guides all the contributions: capability precedes choice. First, capability: what can the vehicle still do safely, now and in the situations its decisions lead to. Then, choice: among those options only, which maneuvers, in which order, keeping a minimal risk condition within reach.",
      html: `<div class="card navy rq" style="padding:40px 64px"><div class="quote" style="font-size:42px">How can an intelligent vehicle ensure <b>ODD-compliant</b> decision-making as its operational context <b>continuously evolves</b>?</div></div>
        <div class="col grow" data-step="1" style="gap:34px;justify-content:center">
          <div class="cpch"><span>One guiding thread</span><b>Capability precedes choice</b></div>
          <div class="cpcflow">
            <div class="card ok cpc2"><svg class="cpi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M23.5 25a8.5 8.5 0 1 1 12.6 7.4c-2.6 1.5-4.1 3.2-4.1 6.1v1.5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="47" r="3" fill="currentColor"/></svg><div><h3>1 · Capability</h3>
              <p>Knowing what the vehicle is <b>capable of doing</b></p></div></div>
            <div class="arrow-big">→</div>
            <div class="card cpc2 cho"><svg class="cpi" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58V36M32 36L15 15M32 36l17-21" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 26V13h13M51 26V13H38" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h3>2 · Choice</h3>
              <p>Choosing the <b>best decision</b> to execute</p></div></div>
          </div></div>` },

    { id: "v-problem-b", th: "The aim", type: "video", sec: "intro", time: 40,
      title: "Fail-operational decision-making",
      notes: "What we want instead: anticipate, then decide. The vehicle looks further ahead and avoids the future states that lead to an ODD exit. (next) This is fail-operational decision-making: the vehicle foresees the changes of its context and adapts proactively, before the rain, instead of reacting once it is there. It stays operational, keeping safety and comfort, and keeps a margin to the ODD boundaries. At the end of the plan, several maneuvers remain ensured, and the fallback maneuver is one of them, not the only way out.",
      video: { src: A + "problem.mp4?v=8", parts: [[16.0, "Anticipate, then decide"], [22.8, "Fail-operational decision-making"]] } },

    // ================================================================ 2. fundamentals and state of the art
    { id: "sec-sota", type: "section", sec: "sota", dark: true, title: "Fundamentals and state of the art", time: 10 },

    { id: "sota-need", sec: "sota", kicker: "State of the art · the need", time: 70, steps: 3,
      title: "What does a fail-operational system need?",
      notes: "Two properties. A fail-safe system, upon a failure that prevents the continuation of its function, transitions to a minimal risk condition: the mission stops, it reacts, it does not anticipate. This is what most systems do today. A fail-operational system, as defined in this thesis, sustains safe and coherent operation under degraded conditions or partial ODD violations: rather than stopping at once, it re-evaluates the available maneuvers and accounts for its reduced capabilities, while always seeking to keep a fail-safe outcome within reach. For that it needs three things. (1) Understand the context. (2) Know how the context affects its capabilities. (3) Take it into its decisions, not only now, but also ahead. So I looked at the literature in two parts: how vehicles decide, and how they assess their capability.",
      html: `<div class="g2" style="gap:24px">
          <div class="card bad col" style="gap:10px;padding:18px 26px"><h4 style="margin:0">Fail-safe</h4>
            <img src="${F}failop_e.png" alt="Fail-safe, the vehicle stops on the hard shoulder" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:25px">Upon a failure, <b>transitions to a minimal risk condition</b>, the mission is aborted, a reaction without anticipation</p></div>
          <div class="card ok col" style="gap:10px;padding:18px 26px"><h4 style="margin:0;display:flex;align-items:center;gap:10px"><svg class="fsicon" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 L54 14 V30 C54 44 44 54 32 58 C20 54 10 44 10 30 V14 Z" fill="#e9f4ec" stroke="#1e8c3c" stroke-width="3"/><path d="M22 32 L29 39 L43 25" fill="none" stroke="#1e8c3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>Fail-operational</h4>
            <img src="${F}failop_f.png" alt="Fail-operational, the vehicle drives on at a reduced speed, with fewer capabilities" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:25px"><b>Sustains safe and coherent operation</b> under degraded conditions or partial ODD violations, with a fail-safe outcome kept within reach</p></div>
        </div>
        <div class="chain need3">
          <div class="st" data-step="1"><span class="n">1</span><span><b>Understand</b> the context</span></div><div class="ar2" data-step="2">→</div>
          <div class="st" data-step="2"><span class="n">2</span><span>Know how it affects the vehicle's <b>capabilities</b></span></div><div class="ar2" data-step="3">→</div>
          <div class="st" data-step="3"><span class="n">3</span><span>Take it into the <b>decision</b>, now and ahead</span></div>
        </div>` },

    { id: "levels", cite: ["michon1985critical", "donges2015behaviormodels"], sec: "sota", kicker: "State of the art · decision levels", time: 50,
      title: "We decide at the tactical level, which maneuver and when",
      notes: "Three decision levels after Michon. Strategic: the route, over hours to minutes. Tactical: which maneuver, and when, from a minute to a second. Operational: the trajectory and its control, below the second. We work at the tactical level, over ADAS features already validated.",
      html: `<div class="row grow" style="align-items:stretch">
        <div class="card col" style="flex:1.2 1 0;justify-content:center"><h4>Michon's three levels ${R("michon1985critical", "donges2015behaviormodels")}</h4>${fig("michon_focus.png", "Michon's levels of the driving task, the tactical level in focus")}</div>
        <div class="col grow" style="justify-content:center;gap:26px">
          <div class="card tight"><h3 style="margin:0;color:var(--mute)">Strategic · the route</h3></div>
          <div class="card tight ok"><h3 style="margin:0">Tactical · which maneuver, when</h3></div>
          <div class="card tight"><h3 style="margin:0;color:var(--mute)">Operational · the control</h3></div>
        </div></div>` },

    { id: "methods", cite: ["olsson2016BT", "Hwang2022RLhsm", "hubmann2018uncertainty", "reschka2015ability", "colwell_automated_2018"], sec: "sota", kicker: "State of the art · decision and capability", time: 90, steps: 3,
      title: "How do vehicles decide, and know what they can do?",
      notes: "First, how the vehicle decides. Rule-based approaches, behavior trees or state machines like this one for a highway merge, are explicit but limited to the cases that were encoded. Probabilistic approaches, MDPs and POMDPs, plan over a horizon and represent the uncertainty, here the unknown intentions at an intersection. (1) Second, how the vehicle knows what it can do. Ability and skill graphs decompose a behavior into skills with a level of performance. The restricted operational domain removes the maneuvers that a lost capability no longer supports. (2) What we take for a fail-operational decision. From the probabilistic family: a long-term, model-based decision that is aware of uncertainty. (3) From the capability side: a modular representation, built bottom-up, skill by skill, so it can be extended. A learning-based family exists too; why we do not use it is in the appendix.",
      backups: ["b-learning"],
      html: `<div class="mth m5 grow">
          <div class="mh d">How it decides</div><div class="mh c" data-step="1">How it knows its capability</div>
          <div class="mcol"><h4>Rule-based</h4><div class="card tight col"><div class="mimg"><img src="${F}sota_rule_fsm_left.png" alt="State machine for a highway merge"></div><p>Behavior trees ${R("olsson2016BT")}, state machines ${R("Hwang2022RLhsm")}</p></div></div>
          <div class="mcol" data-dim="2"><h4>Probabilistic</h4><div class="card tight col"><div class="mimg"><img src="${F}sota_prob_pomdp_left.png" alt="POMDP at an intersection with unknown intentions"></div><p>MDP, POMDP ${R("hubmann2018uncertainty")}</p></div></div>
          <div class="mcol capc" data-step="1" data-dim="3"><h4>Ability and skills</h4><div class="card tight col"><div class="mimg"><img src="${F}rw_ability_graph.png" alt="Ability graph for an ACC behavior"></div><p>Ability and skill graphs ${R("reschka2015ability")}</p></div></div>
          <div class="mcol capc" data-step="1" data-dim="3"><h4>Restricted domain</h4><div class="card tight col"><div class="mimg"><img src="${F}rw_rod.png" alt="Restricted operational domain"></div><p>Restricted operational domain ${R("colwell_automated_2018")}</p></div></div>
          <div class="mres2 d" data-step="2"><span>✓ Long-term</span><span>✓ Model-based</span><span>✓ Uncertainty-aware</span></div>
          <div class="mres2 c" data-step="3"><span>✓ Modular</span><span>✓ Bottom-up</span></div>
        </div>` },

    // ================================================================ 3. C1 · capability: the architecture and the MCE, illustrated by its animations
    { id: "sec-c1", type: "section", sec: "c1", dark: true, title: "Decisional capability", time: 10 },

    { id: "architecture", sec: "c1", kicker: "Our answer: ODD-aptive", time: 170, steps: 6,
      title: "The ODD-aptive architecture, and its tactical layer",
      notes: "The ODD-aptive architecture, read as a loop. On the left, input preparation: the context sources (perception, V2X, map) feed the world model, which gives the tactical state s = OD × ego × surrounding vehicles. The decision follows Michon's three levels. The strategic layer plans the route from the map and the ego pose, and passes the route plan R. The tactical layer, our contribution, receives the current state s0 and the route plan, and decides which maneuver and when. Its current action a_t = (m_t, θ_t) goes to the operational layer: the ADAS features selector activates ACC, LCA, SALC or the MRM with its parameters, the trajectory planner gives the reference trajectory T, and low-level control sends the commands u_t to the vehicle. The measurements close the loop. (1) Zoom into the tactical layer. The current state, or belief, becomes the root s0 of the planning horizon builder. (2) For each state, the builder queries the MCE, which monitors the Sense, Think and Act skills each maneuver requires, and returns the ensured maneuvers A_ens(s). Here the lane change to the right is not ensured, so it is never expanded. (3) The state predictor computes the next state of each ensured maneuver, using the electronic horizon for the conditions ahead; query and prediction repeat up to the horizon H. (4) The result is an MDP, or a POMDP, whose actions are only ensured maneuvers: capability enters the model before the policy planner chooses. The reward combines safety, legal, progress, route and operability; the solver applies Bellman restricted to A_ens. (5) The output is a sequence of maneuvers, here keep lane, change left, then change right. Only the first one is executed, as an ADAS feature with its parameters; then the plan is rebuilt from the new state. (6) Back to the whole architecture, now with the tactical layer filled: the capability estimator, the horizon builder, the state predictor, the MDP or POMDP and the policy planner, between the state from the world model and the action sent to the operational layer.",
      html: ARCH },

    { id: "maneuvers", cite: ["AVSC2021BehavioralCompetencies"], sec: "c1", c: ["C1"], kicker: "Maneuvers and operability", time: 90, steps: 1,
      title: "The driving task splits into maneuvers, each with its own limits",
      notes: "Asking whether the whole vehicle is within its ODD is too coarse. The driving task is decomposed into maneuvers, following the behavioral competencies, and the question is asked for each of them. Keep Lane includes following the vehicle ahead and adapting the speed to it. Each maneuver has its own limits in the space of the operational conditions. This is the operational domain: the product of the conditions, and the current situation is a point moving in this space. The conditions are continuous, such as visibility or traffic density, or discrete, such as the road type or road works, depending on the chosen taxonomy. (1) From the set of ensured maneuvers come three levels of operability. Full: every maneuver is ensured. Partial: some maneuvers remain ensured, possibly with a reduced performance range, so degradation is per maneuver. Loss: no maneuver is ensured and a fallback is required.",
      html: `<div class="row grow" style="gap:24px;align-items:stretch">
        <div class="col" style="flex:1.75 1 0;gap:20px">
          <div class="card col grow">${fig("decomposition.jpg?v=2", "Decomposition of the driving task into maneuvers")}</div>
          <div class="g2">
            <div class="card"><h4>Maneuvers ${R("AVSC2021BehavioralCompetencies")}</h4><div class="eq"><i>U</i> = {KL, LCL, LCR, MRM}</div></div>
            <div class="card"><h4>Operational domain</h4><div class="eq"><i>X</i><sub>ODD</sub> = <i>C</i><sub>1</sub> × <i>C</i><sub>2</sub> × … × <i>C<sub>n</sub></i></div><p class="small" style="margin:0"><i>C<sub>i</sub></i> a condition, continuous or discrete</p></div>
          </div></div>
        <div class="col" data-step="1" style="flex:1 1 0;gap:18px;justify-content:center">
          <div class="card ok col" style="gap:10px"><span class="pill ok" style="align-self:flex-start">Full operability</span><div class="eq" style="font-size:36px">${Uens()} = <i>U</i></div><p class="small" style="margin:0">Every maneuver ensured</p></div>
          <div class="card deg col" style="gap:10px"><span class="pill deg" style="align-self:flex-start">Partial operability</span><div class="eq" style="font-size:36px">∅ ⊊ ${Uens()} ⊊ <i>U</i></div><p class="small" style="margin:0">Some maneuvers remain ensured</p></div>
          <div class="card bad col" style="gap:10px"><span class="pill bad" style="align-self:flex-start">Loss of operability</span><div class="eq" style="font-size:36px">${Uens()} = ∅</div><p class="small" style="margin:0">A fallback is required</p></div>
          <p class="small mute" style="margin:0"><i>U</i><sub>ens</sub>(<i>S</i>), the maneuvers ensured in the state <i>S</i></p>
        </div></div>` },

    { id: "dcap", sec: "c1", c: ["C1"], kicker: "Decisional capability", time: 60, steps: 2, cite: ["iso2023iso34503"],
      title: "How are the conditions evaluated?",
      notes: "The ODD is a space of conditions: the Cartesian product of the operational constraints C1 to Cn, each one given by the ODD taxonomy. A condition can be Boolean, for instance lane markings present or not, or continuous, for instance the visibility. How are they evaluated? Today, against the taxonomy: inside its admissible values, or not. We want to go further: whether a visibility is acceptable depends on the maneuver, the speed and the traffic. (1) Our proposal is the decisional capability: is the vehicle able to decide correctly, for a maneuver, in a given operational domain? It is assessed before the choice. (2) To answer it, we use the Sense, Think, Act paradigm, and each maneuver is split into skills. Sense skills: do I perceive everything I need? Think skills: can I interpret everything I need? Act skills: do I have everything I need to execute the action?",
      html: `<div class="card row" style="gap:40px;align-items:center;padding:20px 36px">
          <div class="eq" style="font-size:40px;white-space:nowrap"><i>X</i><sub>ODD</sub> = <i>C</i><sub>1</sub> × <i>C</i><sub>2</sub> × ⋯ × <i>C<sub>n</sub></i></div>
          <div class="col" style="gap:6px"><p style="margin:0;font-size:25px">Each condition <i class="m">C<sub>i</sub></i> comes from the ODD taxonomy ${R("iso2023iso34503")}</p>
            <p style="margin:0;font-size:25px"><b>Boolean</b> e.g., lane markings present or not · <b>Continuous</b> e.g., the visibility</p></div></div>
        <div class="card navy rq" data-step="1" style="padding:22px 54px"><span class="xs" style="opacity:.8;letter-spacing:.08em;text-transform:uppercase">Our proposal · decisional capability</span>
          <div class="quote" style="font-size:36px;margin-top:6px">Is the vehicle able to <b>decide correctly</b> in this operational domain?</div></div>
        <div class="col" data-step="2" style="gap:14px"><h4 style="margin:0">Sense, Think, Act · each maneuver splits into skills</h4>
          <div class="g3">
          <div class="card col" style="justify-content:center;gap:8px"><div class="row" style="gap:14px;align-items:center"><svg class="staico" viewBox="0 0 48 48"><path d="M4 24 C12 12 36 12 44 24 C36 36 12 36 4 24 Z" fill="none" stroke="#063669" stroke-width="3.5"/><circle cx="24" cy="24" r="7" fill="#063669"/></svg><span class="pill" style="font-size:22px">Sense</span></div><p style="margin:0;font-size:28px">Do I <b>perceive</b> everything needed?</p></div>
          <div class="card col" style="justify-content:center;gap:8px"><div class="row" style="gap:14px;align-items:center"><svg class="staico" viewBox="0 0 48 48"><rect x="12" y="12" width="24" height="24" rx="4" fill="none" stroke="#063669" stroke-width="3.5"/><rect x="19" y="19" width="10" height="10" rx="1.5" fill="#063669"/><line x1="18" y1="5" x2="18" y2="12" stroke="#063669" stroke-width="3"/><line x1="18" y1="36" x2="18" y2="43" stroke="#063669" stroke-width="3"/><line x1="5" y1="18" x2="12" y2="18" stroke="#063669" stroke-width="3"/><line x1="36" y1="18" x2="43" y2="18" stroke="#063669" stroke-width="3"/><line x1="24" y1="5" x2="24" y2="12" stroke="#063669" stroke-width="3"/><line x1="24" y1="36" x2="24" y2="43" stroke="#063669" stroke-width="3"/><line x1="5" y1="24" x2="12" y2="24" stroke="#063669" stroke-width="3"/><line x1="36" y1="24" x2="43" y2="24" stroke="#063669" stroke-width="3"/><line x1="30" y1="5" x2="30" y2="12" stroke="#063669" stroke-width="3"/><line x1="30" y1="36" x2="30" y2="43" stroke="#063669" stroke-width="3"/><line x1="5" y1="30" x2="12" y2="30" stroke="#063669" stroke-width="3"/><line x1="36" y1="30" x2="43" y2="30" stroke="#063669" stroke-width="3"/></svg><span class="pill" style="font-size:22px">Think</span></div><p style="margin:0;font-size:28px">Can I <b>interpret</b> everything needed?</p></div>
          <div class="card col" style="justify-content:center;gap:8px"><div class="row" style="gap:14px;align-items:center"><svg class="staico" viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="none" stroke="#063669" stroke-width="4"/><circle cx="24" cy="24" r="5" fill="#063669"/><line x1="8" y1="22" x2="19" y2="24" stroke="#063669" stroke-width="4"/><line x1="40" y1="22" x2="29" y2="24" stroke="#063669" stroke-width="4"/><line x1="24" y1="29" x2="24" y2="42" stroke="#063669" stroke-width="4"/></svg><span class="pill" style="font-size:22px">Act</span></div><p style="margin:0;font-size:28px">Do I have everything needed to <b>execute</b>?</p></div>
        </div></div>` },

    { id: "arch-mce", sec: "c1", c: ["C1"], kicker: "In the architecture", time: 15, steps: 1,
      title: "The Maneuver Capability Estimator (MCE)",
      notes: "Where does this happen? Back to the architecture: (1) the Maneuver Capability Estimator, in the tactical layer. A maneuver is made of several skills, which the following animation shows.",
      html: `<div class="arz" data-dim="1" style="--zt:translate(-1003px,-699px) scale(3)"><i data-step="1" style="display:none"></i>${archFinal('<span class="hz" style="left:482px;top:307px;width:300px;height:136px"></span>')}</div>` },

    { id: "v-mce", type: "video", sec: "c1", c: ["C1"], time: 60,
      title: "The Maneuver Capability Estimator (MCE)",
      notes: "Skill graphs per maneuver, evaluation in S_i, one skill lost (partial operability), a shared skill lost (MRM required), traceability back to the context.",
      video: { src: A + "mce.mp4?v=2", parts: [[0.0, "Each maneuver relies on its own skill graph"], [12.5, "A maneuver is ensured when all its skills are fulfilled"], [21.0, "A change of context affects only the maneuvers that need the skill"], [32.5, "A shared skill is lost: every maneuver that needs it is lost"]], end: 44.5 } },

    { id: "lc-example", cite: ["CARDENAS2025162"], sec: "c1", c: ["C1"], kicker: "Practical case", time: 50,
      title: "Let's apply it to a practical case, the lane change",
      notes: "From the general method to a practical case, an instantiation: the lane change. It has several skills, Sense, Think and Act. We focus on one of them to understand how a skill is evaluated and how it follows the changing conditions: a Sense skill. What must the vehicle perceive to change lane correctly? The vehicles in three zones: A, behind us in the target lane; B, ahead in the target lane; C, ahead in our lane. The other skills: the lane markings of the target lane; the prediction of every vehicle; the interaction in fluid traffic; Act is assumed fulfilled in this work.",
      html: `<div class="row grow">
        <div class="card col" style="flex:0.9 1 0"><h4>Zones of a lane change to the left ${R("CARDENAS2025162")}</h4>${fig("zones.jpg", "Zones A, B and C of the lane change")}
          <p class="small" style="margin:0"><b>A</b> behind and <b>B</b> ahead in the target lane, <b>C</b> ahead in the ego lane</p></div>
        <div class="col grow" style="gap:14px;justify-content:center">
          <div class="card navy tight"><p style="margin:0;font-size:28px">What must be <b>perceived</b> to change lane correctly?</p></div>
          <div class="card tight lcsk on"><span class="pill">Sense</span><span><b>Vehicles</b> in zones A, B and C</span><span class="pill amber nx">in focus</span></div>
          <div class="card tight lcsk"><span class="pill">Sense</span><span><b>Lane markings</b> of the target lane</span></div>
          <div class="card tight lcsk"><span class="pill">Think</span><span><b>Prediction</b> of every vehicle</span></div>
          <div class="card tight lcsk"><span class="pill">Think</span><span><b>Interaction</b> in fluid traffic</span></div>
          <div class="card tight lcsk"><span class="pill">Act</span><span>Assumed fulfilled</span></div>
        </div></div>` },


    { id: "rss", cite: ["shwartz2017RSS", "CARDENAS2025162"], sec: "c1", c: ["C1"], kicker: "Sense skill · required perception range", time: 90, steps: 2,
      title: "How far must the vehicle see?",
      notes: "To evaluate this Sense skill, we need how far the vehicle must see in each zone. Why RSS, Responsibility-Sensitive Safety, from Mobileye: it is a measure, a formal and interpretable safe distance between a rear and a front vehicle, whose parameters can follow the context. It guarantees that the rear vehicle never hits the front one, even if the front one brakes as hard as it can until it stops. v_r and v_f are the speeds of the rear and front vehicles, rho the response time of the rear vehicle, a_max its maximum acceleration during that time, b_min its minimum braking afterwards, b_max the maximum braking of the front vehicle. It is a worst case, an emergency handled by the minimal risk maneuver, too restrictive to regulate or to change lane. (1) Our adaptation, from the IFAC paper: the front vehicle does not stop, it slows down to a fraction R of its speed; the rear vehicle reacts as in RSS and then keeps a time gap T_IV, 2 seconds as in the French road code. If the rear vehicle never closes in, only its own time gap remains. The braking parameters can follow the OD, with rain or road friction. (2) In zones B and C the ego vehicle is the rear vehicle; in zone A, the car behind is. The skill holds when the available perception range covers the required one in the three zones.",
      backups: ["v-rss", "b-rss"],
      html: `<div class="row grow" style="gap:22px;align-items:stretch">
        <div class="card col" style="flex:1 1 0;gap:12px"><h4 style="margin:0">RSS, a measure of a safe distance ${R("shwartz2017RSS")}</h4>
          <p style="margin:0;font-size:25px">The rear vehicle never hits the front one, even if it <b>brakes until it stops</b></p>
          <div class="eq" style="font-size:32px;text-align:center;margin:6px 0"><i>d</i><sub>min</sub><sup>RSS</sup>(<i>v<sub>r</sub></i>&thinsp;, <i>v<sub>f</sub></i>&thinsp;) = [ <i>v<sub>r</sub> ρ</i> + ½ <i>a</i><sub>max</sub><i>ρ</i><sup>2</sup> + <span class="fr"><span>(<i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub>)<sup>2</sup></span><span>2 <i>b</i><sub>min</sub></span></span> − <span class="fr"><span><i>v<sub>f</sub></i><sup>2</sup></span><span>2 <i>b</i><sub>max</sub></span></span> ]<sub>+</sub></div>
          <div class="lgd one"><span class="s"><i>v<sub>r</sub></i>, <i>v<sub>f</sub></i></span><span>speeds of the rear and front vehicles</span><span class="s"><i>ρ</i></span><span>response time of the rear vehicle</span><span class="s"><i>a</i><sub>max</sub></span><span>its maximum acceleration while responding</span><span class="s"><i>b</i><sub>min</sub></span><span>its minimum braking afterwards</span><span class="s"><i>b</i><sub>max</sub></span><span>maximum braking of the front vehicle</span><span class="s">[ · ]<sub>+</sub></span><span>never negative</span></div>
          <div style="margin-top:auto">${rssFig(false)}</div>
          <p class="small" style="margin:0;color:var(--bad)">A worst case, too restrictive to regulate or to change lane</p></div>
        <div class="card ok col" data-step="1" style="flex:1.1 1 0;gap:12px"><h4 style="margin:0">Our adaptation, the required range ${R("CARDENAS2025162")}</h4>
          <p style="margin:0;font-size:25px">The front vehicle <b>slows down</b>, then a <b>time gap</b> remains</p>
          <div class="eq" style="font-size:28px;margin:6px 0"><i>d</i><sub>req</sub>(<i>v<sub>r</sub></i>&thinsp;, <i>v<sub>f</sub></i>&thinsp;) = <span class="cases"><span><i>T</i><sub>IV</sub> <i>R v<sub>f</sub></i> + <i>d</i><sub>min</sub><sup>RSS</sup>(<i>v<sub>r</sub></i> − <i>R v<sub>f</sub></i>&thinsp;, (1 − <i>R</i>) <i>v<sub>f</sub></i>&thinsp;)<small>if <i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub> ≥ <i>R v<sub>f</sub></i></small></span><span><i>T</i><sub>IV</sub> (<i>v<sub>r</sub></i> + <i>ρ a</i><sub>max</sub>)<small>otherwise</small></span></span></div>
          <div class="lgd one"><span class="s"><i>R</i></span><span>fraction of its speed the front vehicle keeps</span><span class="s"><i>T</i><sub>IV</sub></span><span>time gap kept at the end</span><span class="s"><i>d</i><sub>min</sub><sup>RSS</sup>(·,·)</span><span>RSS with speeds relative to <i>R v<sub>f</sub></i></span></div>
          ${rssFig(true)}
          <div class="card navy tight" data-step="2" style="margin-top:auto"><p style="margin:0;font-size:24px">The skill holds when the <b>available</b> perception range covers <i class="m">d</i><sub>req</sub> in zones A, B and C</p></div></div>
        </div>` },

    { id: "v-window", type: "video", sec: "c1", c: ["C1"], time: 45,
      title: "From the zones to the margin",
      notes: "Three quick steps. (1) The lane change is ensured when the perception envelope covers the three zones A, B and C; their length comes from the RSS-based requirement. (2) The perception envelope is reduced by the context, for example rain or fog. Zones A and B are no longer covered, the lane change is lost; Keep Lane, which only needs zone C, remains ensured at a lower speed. (3) Zoom on the operating point: it is ensured, but on the edge, m equal to 1. Slowing down moves it away from the boundary: the available range becomes larger than the required one by a factor m1, then m2. This is the strategic margin m, d_PE at least m times d_req of v_ego, set by the designer; the largest value is reached when stopped. There are other skills, not shown here.",
      backups: ["smargin"],
      video: { src: A + "window_short.mp4?v=5", parts: [[0.0, "Three zones must be covered"], [5.0, "Less perception, fewer ensured maneuvers"], [10.5, "Ensured, but how far from the boundary?"]], end: 18.0 } },

    { id: "lc-recap", sec: "c1", c: ["C1"], kicker: "Recap", time: 25, steps: 2,
      title: "Every skill holds, the lane change is ensured",
      notes: "A short recap. We have just seen one Sense skill of the lane change, the vehicles in zones A, B and C. (1) The other skills, the lane markings, the prediction, the interaction, are evaluated the same way, each with its own condition. (2) When all of them hold, the lane change is ensured. If one fails, it is not. Now, which maneuver to choose, and when: the ODD-MDP.",
      html: `<div class="row grow" style="gap:40px;align-items:center">
        <div class="col grow" style="gap:14px;justify-content:center"><div class="card tight lcsk skr"><span class="pill">Sense</span><span><b>Vehicles</b> in zones A, B and C</span> <span class="pill amber nx">just seen</span><span class="ck">✓</span></div><div class="card tight lcsk skr"><span class="pill">Sense</span><span><b>Lane markings</b> of the target lane</span><span class="ck" data-step="1">✓</span></div><div class="card tight lcsk skr"><span class="pill">Think</span><span><b>Prediction</b> of every vehicle</span><span class="ck" data-step="1">✓</span></div><div class="card tight lcsk skr"><span class="pill">Think</span><span><b>Interaction</b> in fluid traffic</span><span class="ck" data-step="1">✓</span></div><div class="card tight lcsk skr"><span class="pill">Act</span><span>Assumed fulfilled</span><span class="ck" data-step="1">✓</span></div></div>
        <div class="skar" data-step="2">⇒</div>
        <div class="card ok skres" data-step="2"><span class="ck big">✓</span><b>Lane change</b><span>ensured</span></div>
        </div>` },

    // ================================================================ 4. C2 · choice: ODD-constrained MDP
    { id: "sec-c2", type: "section", sec: "c2", dark: true, title: "ODD-MDP", time: 10 },

    { id: "arch-recap", sec: "c2", c: ["C2"], kicker: "Recap", time: 20, steps: 1,
      title: "From capability to decision",
      notes: "A recap of the architecture before the decision. We have the Maneuver Capability Estimator, which tells which maneuvers are ensured in any state. (1) Now we use it to take a decision: the planning horizon, the model and the policy planner. For that, we use a Markov decision process.",
      html: `<div class="arz">${archFinal('<span class="hz" style="left:482px;top:307px;width:300px;height:136px"></span><span class="tz" style="left:482px;top:256px">Done · ensured maneuvers</span><span class="hz b" data-step="1" style="left:822px;top:305px;width:546px;height:292px"></span><span class="tz b" data-step="1" style="left:1080px;top:256px">Next · decide, with an MDP</span>')}</div>` },

    { id: "odd-mdp", cite: ["bellman1957MDP", "11097482"], sec: "c2", c: ["C2"], kicker: "Formalism", time: 80, steps: 3,
      title: "In the ODD-MDP, capability enters the Bellman equation",
      notes: "The model, element by element, and its three innovations. (1) The operational domain enters the state: the current and forecast values of the operational constraints, read from the electronic horizon, next to the ego vehicle and the surrounding vehicles. (2) The actions are restricted to the ensured ones, given by the MCE in every predicted state. (3) The reward includes the operability terms, presented next. The transition predicts the evolution of the operational situation under each maneuver: the ego vehicle follows the kinematics of its maneuver, with its ACC; the surrounding vehicles keep their lane, without interactions. The discount factor sets how far ahead the decision looks: since we want to anticipate, gamma is chosen close to one. In the Bellman equation, the maximum runs over the ensured actions only: capability precedes choice, and the policy is ODD-compliant by construction.",
      html: `<div class="card defs mdpdefs">
          <span class="pill">Model</span><div class="eq"><i>M</i> = (<i>S</i>, <i>A</i>, <i>P</i>, <i>R</i>, <i>γ</i>) ${R("bellman1957MDP")}</div>
          <span class="pill">State</span><div class="eq"><i>S</i> = <span class="hin" data-dim="1">OD</span><span class="innum" data-step="1">1</span> × <i>p</i><sub>ego</sub> × {<i>p<sub>i</sub></i>}<sub><i>i</i>=1</sub><sup><i>N</i></sup>, &nbsp; <i>p<sub>i</sub></i> = (<i>x<sub>i</sub></i>, <i>ẋ<sub>i</sub></i>, <i>ẍ<sub>i</sub></i>, <i>y<sub>i</sub></i>, <i>ẏ<sub>i</sub></i>, <i>ÿ<sub>i</sub></i>)<div class="dd">OD, current and forecast values of the operational constraints <i class="m">C</i><sub>1</sub> × … × <i class="m">C<sub>n</sub></i> (road type, lane geometry, weather, visibility, traffic density) · <i class="m">p</i><sub>ego</sub>, <i class="m">p<sub>i</sub></i>, kinematic states of the ego vehicle and of the <i class="m">N</i> surrounding vehicles</div></div>
          <span class="pill">Actions</span><div class="eq"><i>A</i> = {KL, INC, DEC, LCL, LCR, MRM}, &nbsp; <span class="hin" data-dim="2">${Aens()} ⊆ <i>A</i></span><span class="innum" data-step="2">2</span><div class="dd">Tactical maneuvers, restricted to the actions ensured by the MCE in every predicted state</div></div>
          <span class="pill">Transition</span><div class="eq"><i>P</i>(<i>s</i>′ | <i>s</i>, <i>a</i>)<div class="dd">Predicted evolution of the operational situation under the selected maneuver</div></div>
          <span class="pill">Reward</span><div class="eq"><span class="hin" data-dim="3"><i>R</i>(<i>s</i>, <i>a</i>)</span><span class="innum" data-step="3">3</span><div class="dd">Desirability of a maneuver with respect to safety, legal compliance, progress, route and operability</div></div>
          <span class="pill">Discount</span><div class="eq"><i>γ</i> ∈ [0, 1)<div class="dd">Relative importance of future rewards with respect to immediate ones</div></div>
        </div>
        <div class="card bellman">
          <div class="eq big"><i>V</i>*(<i>s</i>) = <span class="lim"><span class="o">max</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> [ <i>R</i>(<i>s</i>, <i>a</i>) + <i>γ</i> <span class="lim sum"><span class="o">∑</span><span class="u"><i>s</i>′ ∈ <i>S</i></span></span> <i>P</i>(<i>s</i>′ | <i>s</i>, <i>a</i>) <i>V</i>*(<i>s</i>′) ]
            <span style="display:inline-block;width:60px"></span><i>π</i>*(<i>s</i>) = <span class="lim"><span class="o">argmax</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> <i>Q</i>*(<i>s</i>, <i>a</i>)</div>
          </div>
        <div class="takeaway"><b>ODD-compliant by construction</b> ${R("11097482")}</div>` },

    { id: "v-search", type: "video", sec: "c2", c: ["C2"], time: 55,
      title: "The search tree of the ODD-MDP, solved by value iteration",
      notes: "Deciding means exploring possible futures as a tree. (1) Every action leads to a predicted state, and the MCE checks that state. Inside the ODD it is ensured, and the search expands it. Beyond the barrier, outside the ODD, it is not ensured: it is not expanded, and none of its own futures is ever computed. (2) Level after level, up to the horizon, only the ensured states are expanded. (3) What we gain: everything in red is what would have hung from those states, explored for nothing without the MCE. With it, that time is never spent: the search narrows like a funnel. (4) Among the ensured futures, the best sequence, found by value iteration on the tree: the whole tree is known, so the values are exact, and the maximum runs over ensured actions only. (5) Only the first action is executed, and the search starts again.",
      // two parts: the whole search in one go, then a pause before the receding horizon (the process repeats)
      video: { src: A + "search.mp4?v=4", parts: [[0.0, "The search tree, solved by value iteration"], [38.6, "Execute the first action, then explore again"]] } },

    { id: "reward", sec: "c2", c: ["C2"], kicker: "Reward function", time: 120,
      title: "Among the ensured maneuvers, the reward ranks the options",
      notes: "Among the ensured maneuvers, the reward ranks the options with five objectives: safety, legal compliance, progress, the route, and operability. The first four are classical. Collision: a penalty if a collision occurs during the predicted execution or at the resulting state. Risk: a graded measure that combines the time to collision and the time headway of the most critical vehicle in our lane. Legal: the relative excess over the speed limit. Progress: the speed, normalized. Route: the lane of the itinerary, more important as the next exit approaches. Their formulas are in the appendix. The operability terms are our contribution, and the next two slides explain them: the loss of ensured maneuvers, and the fallback availability.",
      backups: ["b-reward"],
      html: `<div class="card eqbox" style="padding:18px 24px 12px"><div class="eq" style="font-size:38px">${REQ}</div>
          <p class="small mute" style="margin:6px 0 0;text-align:center"><i class="m">W</i>, the weight of each term, set by the designer</p></div>
        <div class="row" style="gap:24px;align-items:stretch">
          <div class="card col" style="flex:1 1 0;gap:10px"><h4>Classical terms</h4>
            <div class="col" style="gap:12px">
              <div class="tprow"><span class="pill mpill sf"><i>R</i><sub>collision</sub></span><span>penalises when a collision occurs</span></div>
              <div class="tprow"><span class="pill mpill sf"><i>R</i><sub>risk</sub></span><span>penalises critical situations, from the time to collision and the time headway</span></div>
              <div class="tprow"><span class="pill mpill lg"><i>R</i><sub>legal</sub></span><span>penalises exceeding the speed limit</span></div>
              <div class="tprow"><span class="pill mpill pr"><i>R</i><sub>speed</sub></span><span>rewards the speed, relative to the maximum</span></div>
              <div class="tprow"><span class="pill mpill rt"><i>R</i><sub>route</sub></span><span>penalises a lane far from the itinerary, more as the exit approaches</span></div></div></div>
          <div class="card ok col" style="flex:1 1 0;gap:18px"><h4>Operability terms, our contribution</h4>
            <div class="tprow"><span class="pill ok mpill"><i>R</i><sub>op</sub></span><span>penalises the loss of ensured maneuvers, weighted by their margin</span></div>
            <div class="tprow"><span class="pill ok mpill"><i>R</i><sub>time</sub></span><span>penalises when a minimal risk maneuver is no longer within reach</span></div></div>
        </div>` },

    { id: "r-op", sec: "c2", c: ["C2"], kicker: "Operability term", time: 70, steps: 1,
      title: "Loss of ensured maneuvers, counted with their margin",
      notes: "The first operability term. It penalizes the share of actions that are lost. Each ensured action counts with its margin, w_a, between 0 and 1. The margin of an action is the one of its most constrained skill: 1 when every skill is in its preferred region, the strategic margin m seen before, and 0 on the capability boundary. So an action about to be lost counts less than one that is comfortably ensured. (1) Three cases. Full operability with margin: every action counts fully, the penalty is 0. Partial operability, or actions close to their boundary: the penalty is between 0 and minus 1. Loss of operability: no ensured action, the penalty is minus 1. With m equal to 1 for every skill, every ensured action counts 1, and the term simply counts the ensured actions. The term makes the planner prefer states where many maneuvers remain ensured, and far from their boundary.",
      html: `${reqStrip("op")}
        <div class="row grow" style="gap:24px;align-items:stretch">
        <div class="card col" style="flex:1.15 1 0;gap:18px;justify-content:center">
          <div class="eq" style="font-size:44px;text-align:center"><i>R</i><sub>op</sub>(<i>s</i>) = −( 1 − <span class="fr"><span>1</span><span>|<i>A</i>|</span></span> <span class="lim sum"><span class="o">∑</span><span class="u"><i>a</i> ∈ ${Aens()}</span></span> <i>w<sub>a</sub></i>(<i>s</i>) )</div>
          <div class="mgdef" style="font-size:25px"><em>|<i>A</i>|</em><span>number of actions</span>
            <em>${Aens()}</em><span>actions ensured in the state <i>s</i></span>
            <em><i>w<sub>a</sub></i>(<i>s</i>) ∈ [0, 1]</em><span>margin of the action <i>a</i>, from its most constrained skill</span></div>
          <div class="row" style="gap:16px">
            <div class="card tight col" style="flex:1;gap:4px;text-align:center"><div class="eq" style="font-size:30px"><i>w<sub>a</sub></i> = 1</div><p class="small" style="margin:0">every skill in its preferred region (<i>m</i>)</p></div>
            <div class="card tight col" style="flex:1;gap:4px;text-align:center"><div class="eq" style="font-size:30px"><i>w<sub>a</sub></i> → 0</div><p class="small" style="margin:0">a skill close to its boundary</p></div></div></div>
        <div class="col" data-step="1" style="flex:0.85 1 0;gap:16px;justify-content:center">
          <div class="card ok col" style="gap:6px"><span class="pill ok" style="align-self:flex-start">Full operability, with margin</span><div class="eq" style="font-size:36px"><i>R</i><sub>op</sub> = 0</div></div>
          <div class="card deg col" style="gap:6px"><span class="pill deg" style="align-self:flex-start">Partial, or close to the boundary</span><div class="eq" style="font-size:36px">−1 &lt; <i>R</i><sub>op</sub> &lt; 0</div></div>
          <div class="card bad col" style="gap:6px"><span class="pill bad" style="align-self:flex-start">Loss of operability</span><div class="eq" style="font-size:36px"><i>R</i><sub>op</sub> = −1</div></div>
        </div></div>` },

    { id: "r-time", sec: "c2", c: ["C2"], kicker: "Operability term", time: 80, steps: 2,
      title: "Fallback availability, a minimal risk maneuver kept within reach",
      notes: "The second operability term, the fail-operational property made explicit. Each predicted state s is reached at a time t_pred(s) from now. The indicator 1_MRM(s) equals 1 if a minimal risk maneuver is reachable from s, that is, if the MRM is ensured there. T_thr is the time from which the planner requires an MRM to remain reachable. The bracket plus keeps only the positive part. (1) Read it on the timeline. Before T_thr, no penalty, whatever happens. After T_thr, a state from which an MRM is reachable is not penalized either. A state without a reachable MRM is penalized, and more as it is further beyond T_thr. So the planner prefers the plans that keep a fallback open up to the end of the horizon, before it becomes urgent. (2) This is the idea of the introduction: the vehicle does not fall back by default, it keeps operating and keeps a way to a minimal risk condition open. Two mechanisms act together: the filter excludes what is not ensured, and the reward prefers the plans that keep margin and an MRM within reach.",
      backups: ["b-fallback", "b-mrm"],
      html: `${reqStrip("time")}
        <div class="row grow" style="gap:24px;align-items:stretch">
        <div class="col" style="flex:1.1 1 0;gap:18px">
          <div class="card col" style="gap:14px">
            <div class="eq" style="font-size:40px;text-align:center"><i>R</i><sub>time</sub>(<i>s</i>) = −[ <i>t</i><sub>pred</sub>(<i>s</i>) − <i>T</i><sub>thr</sub> ]<sub>+</sub> ( 1 − 𝟙<sub>MRM</sub>(<i>s</i>) )</div>
            <div class="mgdef" style="font-size:24px"><em><i>t</i><sub>pred</sub>(<i>s</i>)</em><span>time at which the predicted state <i>s</i> is reached</span>
              <em><i>T</i><sub>thr</sub></em><span>time from which an MRM must stay reachable</span>
              <em>𝟙<sub>MRM</sub>(<i>s</i>)</em><span>1 if an MRM is reachable from <i>s</i>, 0 otherwise</span>
              <em>[ <i>x</i> ]<sub>+</sub></em><span>max(0, <i>x</i>)</span></div></div>
          <div class="card col grow" data-step="1" style="gap:6px;min-height:0"><h4 style="margin:0">Penalty along the horizon</h4>
            <svg viewBox="0 0 900 300" class="rtplot" role="img" aria-label="No penalty before the threshold; after it, a penalty growing with time only for states without a reachable MRM">
              <rect x="80" y="20" width="300" height="210" fill="#eef3f8"/>
              <text x="230" y="140" text-anchor="middle" class="rl mu">no penalty</text>
              <line x1="80" y1="60" x2="860" y2="60" class="rg"/><text x="600" y="48" class="rl gk">MRM reachable</text>
              <polyline points="80,60 380,60 860,226" class="rb"/><text x="400" y="205" class="rl bk">no MRM reachable</text>
              <line x1="380" y1="20" x2="380" y2="236" class="rth"/>
              <line x1="80" y1="236" x2="870" y2="236" class="rax"/><line x1="80" y1="20" x2="80" y2="236" class="rax"/>
              <text x="80" y="268" text-anchor="middle" class="rl">now</text><text x="380" y="268" text-anchor="middle" class="rl"><tspan font-style="italic" font-family="Cambria Math, serif">T</tspan><tspan font-size="0.7em" dy="5">thr</tspan></text><text x="860" y="268" text-anchor="middle" class="rl">horizon</text>
              <text x="480" y="294" text-anchor="middle" class="rl mu"><tspan font-style="italic" font-family="Cambria Math, serif">t</tspan><tspan font-size="0.7em" dy="5">pred</tspan></text>
              <text x="30" y="130" text-anchor="middle" class="rl mu" transform="rotate(-90 30 130)"><tspan font-style="italic" font-family="Cambria Math, serif">R</tspan><tspan font-size="0.7em" dy="5">time</tspan></text>
            </svg></div></div>
        <div class="card col" data-step="2" style="flex:0.9 1 0;gap:14px;justify-content:center"><h4>The plan keeps a way to a minimal risk condition</h4>
          <img src="${F}mrc_policy.jpg" alt="The policy, highlighted in green, can always reach a minimal risk condition" style="width:100%;border-radius:12px">
          <p class="small" style="margin:0">The vehicle does not fall back by default, it <b>keeps operating</b> with a fallback open</p></div>
        </div>` },

    { id: "setup", cite: ["renault2022cta", "ipgCarMaker"], sec: "c2", c: ["C4"], kicker: "Experimental platform", time: 50,
      title: "The same planner, from simulation to a real prototype",
      notes: "Two loops: software-in-the-loop, everything simulated in IPG CarMaker; and vehicle-in-the-loop, a real vehicle on a test track with virtual traffic. The results that follow come from the software-in-the-loop, except the overtaking and the fog on the prototype, which are vehicle-in-the-loop. In both, ODD-aptive runs unchanged. The prototype is a Mégane E-Tech; it cannot be shown for confidentiality reasons, so this is a reference image of the model. The tests ran on the CTA2 track of the Centre Technique d'Aubevoye, Renault Group, in Normandy.",
      html: `<div class="row grow">
        <div class="card col" style="flex:1.05 1 0;gap:14px">${fig("v_cycle.png", "Validation loops")}
          <div class="row" style="gap:22px;justify-content:center">
            <span class="pill line" style="font-size:26px;padding:8px 20px;border-color:#22a04b;color:#22a04b"><b>SIL</b> · software-in-the-loop</span><span class="pill line" style="font-size:26px;padding:8px 20px;border-color:#1aa3dd;color:#1688bb"><b>VIL</b> · vehicle-in-the-loop</span></div></div>
        <div class="col" style="flex:1 1 0;gap:16px">
          <div class="card tight col" style="flex:1.15 1 0;gap:8px;min-height:0"><div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}cta_test_track.png" alt="Aerial view of the Centre Technique d'Aubevoye" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div>
            <p class="xs mute" style="margin:0;text-align:center">CTA test track, Aubevoye ${R("renault2022cta")}</p></div>
          <div class="row" style="flex:1 1 0;gap:16px;min-height:0">
            <div class="card tight col" style="flex:1 1 0;gap:8px;min-height:0"><div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}prototype_megane.png" alt="Reference image of the Mégane E-Tech" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div>
              <p class="xs mute" style="margin:0;text-align:center">Mégane E-Tech · reference image</p></div>
            <div class="col" style="flex:1 1 0;gap:16px">
              <div class="card tight stat grow" style="justify-content:center"><span class="v" style="font-size:34px">IPG CarMaker ${R("ipgCarMaker")}</span><span class="l">road, traffic, weather</span></div>
              <div class="card tight stat grow" style="justify-content:center"><span class="v" style="font-size:34px">200–300 ms</span><span class="l">replanning period</span></div>
            </div></div>
        </div></div>` },

    { id: "v-vil", type: "video", scrub: true, sec: "c2", c: ["C4"], time: 95,
      title: "Long-term overtaking on the prototype vehicle",
      notes: "A real vehicle executing the decisions, with virtual traffic. A long-term policy, a sequence of maneuvers, makes the overtaking more efficient. Multiple overtaking: two cars and a truck close to each other. A planner that looks only at the next maneuver would return to the right lane after each vehicle. The long-term plan sees that a return would be followed shortly by a new lane change, so the vehicle keeps the left lane and passes the whole group in one sequence, then returns.",
      video: { src: V + "vil_multi.mp4?v=2", parts: [[0.0, "Multiple overtaking, one sequence past the whole group"]] } },

    { id: "v-vil-fog", type: "video", scrub: true, sec: "c2", c: ["C2", "C4"], time: 85,
      title: "Anticipating fog on the prototype vehicle",
      notes: "The same anticipation, now on the real prototype on the CTA2 track, with a virtual fog zone. The electronic horizon announces the fog; the question is when to slow down. ODD-aptive adapts before reaching the fog, while the lane change is still ensured, instead of reacting at the boundary. The message is qualitative: the decision anticipates the loss of capability on a real vehicle.",
      // v3, without pauses: one part; the presenter pauses it (K or the scene bar) where wanted
      video: { src: V + "vil_fog.mp4?v=5", parts: [[20.0, "Anticipating fog on the prototype vehicle"]] } },

    { id: "fog-a", sec: "c2", c: ["C2", "C4"], kicker: "Scenario 1: reduced visibility · configuration A", time: 60,
      title: "With four steps, no MRM before the fog in 100% of runs",
      notes: "Configuration A, without traffic: the fog is about 2.5 km ahead and the perception range drops from 200 to 50 m. The reference planner looks one step ahead, 3.5 s; ODD-aptive four steps, 14 s. With one step, the set speed stays at 130 km/h until about 170 m before the fog and every run ends with an MRM. With four steps, the deceleration starts more than 450 m before the fog: the vehicle reacts to the forecast degradation, not to the observed one. With 50 m of visibility, the boundary allows at most about 95 km/h inside the fog: with m equal to 1 the vehicle enters at 94, just below it; the strategic margin lowers the entry speed, 79 with m equal to 1.2 and 70 with 1.5. No collision in the 400 runs. Values are the mean and, in brackets, the range over the 100 runs.",
      backups: ["b-margin", "b-conf"],
      html: `<div class="col grow" style="gap:18px">
          <table class="tbl"><tr><th>Planner, strategic margin <i class="m">m</i></th><th class="c">Runs without MRM</th><th class="c">First deceleration before the fog</th><th class="c">Speed at fog entry</th></tr>
            <tr><td>Reference, <i class="m">m</i> = 1</td><td class="c badt"><b style="color:var(--bad)">0 / 100</b></td><td class="c">170 m (139–191)</td><td class="c">MRM at ≈ 115 km/h</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">456 m (446–464)</td><td class="c">94.4 km/h (93.7–94.9)</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.2</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">455 m (446–466)</td><td class="c">78.7 km/h (77.5–79.4)</td></tr>
            <tr class="hl"><td>ODD-aptive, <i class="m">m</i> = 1.5</td><td class="c"><b style="color:var(--ok)">100 / 100</b></td><td class="c">478 m (470–488)</td><td class="c">70.1 km/h (68.8–72.3)</td></tr></table>
          <div class="card tight grow fogfig" style="min-height:0">${fig("fog_speed_profiles.png", "Speed profiles before the fog")}</div>
          <p class="xs mute" style="margin:0;text-align:right">Mean (range) over 100 runs</p>
        </div>` },

    { id: "bridge-c2", type: "bridge", sec: "c2", dark: true, kicker: "Limitation", time: 20,
      title: "What if the information is uncertain?",
      notes: "The ODD-MDP takes the perceived state as exact. But positions and speeds are noisy, the fog forecast can be wrong, and the intentions of the other drivers are hidden. So we take this uncertainty into account: the ODD-POMDP.",
      html: `<div class="bridge"><svg class="bricon" viewBox="0 -22 220 142" aria-hidden="true"><path d="M10 105 C60 105 70 20 110 20 C150 20 160 105 210 105" fill="none" stroke="#fbb515" stroke-width="5"/><line x1="10" y1="108" x2="210" y2="108" stroke="#ffffff" stroke-opacity=".5" stroke-width="3"/><circle cx="70" cy="92" r="6" fill="#ffffff" opacity="0.5"/><circle cx="92" cy="70" r="6" fill="#ffffff" opacity="0.75"/><circle cx="110" cy="62" r="6" fill="#ffffff" opacity="0.95"/><circle cx="128" cy="74" r="6" fill="#ffffff" opacity="0.8"/><circle cx="150" cy="94" r="6" fill="#ffffff" opacity="0.5"/><circle cx="101" cy="84" r="6" fill="#ffffff" opacity="0.7"/><circle cx="121" cy="88" r="6" fill="#ffffff" opacity="0.7"/><text x="110" y="14" text-anchor="middle" fill="#fbb515" font-size="26" font-weight="700" font-family="Montserrat, sans-serif">?</text></svg><div class="q">What if the information is uncertain?</div></div>` },

    // ================================================================ 5. C3 · choice under uncertainty: ODD-constrained POMDP
    { id: "sec-c3", type: "section", sec: "c3", dark: true, title: "ODD-POMDP", time: 10 },

    { id: "rw-c3", cite: ["hubmann2018uncertainty", "chen2025intention", "ulbrich2015pomdp", "zhang2020efficient", "silver_monte-carlo_2010", "hoel2019combiningdeep"], sec: "c3", c: ["C3"], kicker: "Related work · partial observability", time: 60,
      title: "How do POMDP planners handle uncertainty?",
      notes: "POMDPs are the standard frame for tactical decisions under partial observability: lane changes, merging, intersections. Online Monte Carlo search with belief updates makes them tractable, and POMCP represents the belief with particles. What they keep uncertain is the traffic. The capability of the vehicle is assessed, at best, in the current state. The ODD-POMDP adds the capability check in every particle.",
      html: `<div class="card tight col grow" style="gap:8px">${fig("rw_pomdp.png", "Partially observable driving scenarios")}
          <p class="xs mute" style="margin:0;text-align:center">${R("hubmann2018uncertainty", "chen2025intention", "ulbrich2015pomdp", "zhang2020efficient", "silver_monte-carlo_2010", "hoel2019combiningdeep")}</p></div>
        <div class="g2">
          <div class="card ok"><h3 style="margin:0">Uncertain traffic ✓</h3></div>
          <div class="card bad"><h3 style="margin:0">Uncertain capability ✗</h3></div>
        </div>` },

    { id: "pomdp-sources", sec: "c3", c: ["C3"], kicker: "Extension to partial observability", time: 55,
      title: "Three sources of uncertainty",
      notes: "Three sources, which do not play the same role. First, the surrounding vehicles: their position and speed are measured with noise, which grows as the perception envelope degrades, and it changes which gap looks acceptable. Second, the visibility forecast: where the fog starts and how dense it is may differ from what is announced; it enters the skills, so this is where the capability reasoning matters most. Third, the tactical intentions of the other drivers, such as a cut-in: they stay hidden whatever the sensor quality. All three are carried by one belief, represented with particles. The experiments for each are in the appendix.",
      html: `<div class="col grow" style="gap:16px">
          ${[["1", "Surrounding vehicles", "unc_noisy.png", "Noisy position and speed"],
             ["2", "Visibility forecast", "unc_forecast.png", "Where the fog starts, how dense"],
             ["3", "Tactical intentions", "unc_intent.png", "Will a car cut in?"]]
            .map(([n, t, img, u]) => `<div class="card row" style="flex:1 1 0;min-height:0;gap:34px;align-items:center;padding:14px 34px">
              <div class="num-badge">${n}</div>
              <div class="col" style="flex:0 0 520px;gap:6px"><h3 style="margin:0;font-size:38px">${t}</h3><p style="margin:0;font-size:28px">${u}</p></div>
              <div style="flex:1;align-self:stretch;min-height:0;display:flex;justify-content:center"><img src="${F}${img}" alt="${t}" style="height:100%;max-width:100%;object-fit:contain;border-radius:10px"></div></div>`).join("")}
        </div>
        <div class="card navy tight" style="text-align:center"><p style="margin:0;font-size:30px">One <b>belief</b>, represented with particles</p></div>` },

    { id: "arch-belief", sec: "c3", c: ["C3"], kicker: "Back to the architecture", time: 20, steps: 1,
      title: "The state is no longer known, it is observed",
      notes: "Back to the architecture. Until now, the tactical layer received the current state s0 from the world model, as if it were known exactly. (1) Now it receives observations, noisy and incomplete, and keeps a belief: a set of possible states. The capability estimator, the horizon builder and the planner work on this belief.",
      html: `<div class="arz">${archFinal('<span class="hz" style="left:8px;top:362px;width:324px;height:346px"></span><span class="tz" data-until="1" style="left:8px;top:362px">Before · the state <i>s</i><sub>0</sub>, known</span><span class="hz b" data-step="1" style="left:330px;top:440px;width:100px;height:130px"></span><span class="tz b" data-step="1" style="left:330px;top:440px">Now · observations <i>o<sub>t</sub></i> and a belief <i>b<sub>t</sub></i></span>')}</div>` },

    { id: "pomdp", cite: ["silver_monte-carlo_2010"], sec: "c3", c: ["C3"], kicker: "Formalism", time: 80, steps: 4,
      title: "In the ODD-POMDP, a belief replaces the state",
      notes: "(1) The POMDP keeps the state space, the actions, the reward and the discount of the ODD-MDP. (2) What changes is the information: it adds the transition model T, the probability of reaching s prime from s with a; the observation space O; and the observation model Z, the probability of observing o in state s. The observation o_t gathers, for each surrounding vehicle i, its estimated kinematic state, Gaussian around the true one with a covariance that grows near the limit of the perception envelope, and its estimated intention, a maneuver among keep lane, lane change left and right, estimated by a Gaussian naive Bayes classifier. The ego state is fully observed. The belief b_t is represented by N particles, each one a possible state. (1) The novelty: the capability is checked in every particle. An action is ensured on the belief when the share of particles in which the MCE ensures it reaches the threshold tau, a design parameter between 0 and 1. Read it with the dots: each dot is a particle, a possible state; green, the MCE ensures the action there; red, it does not. Tau is how sure we want to be that the action stays within the capabilities of the vehicle: with tau equal to 1, it must be ensured in every hypothesis, the most cautious choice. Capability still precedes choice, now in probability.",
      html: `<div class="row" style="gap:24px;align-items:stretch">
          <div class="card col" style="flex:1 1 0;gap:10px"><h4>Model ${R("silver_monte-carlo_2010")}</h4>
            <div class="eq" style="font-size:32px">𝒫 = (<span class="psame" data-dim="1"><i>S</i>, <i>A</i></span>, <i>T</i>, <span class="psame" data-dim="1"><i>R</i></span>, <span class="pnew" data-dim="2"><i>O</i>, <i>Z</i></span>, <span class="psame" data-dim="1"><i>γ</i></span>)</div>
            <div class="lgd one"><span class="s"><span class="psame" data-dim="1"><i>S</i>, <i>A</i>, <i>R</i>, <i>γ</i></span></span><span>as in the ODD-MDP</span><span class="s"><i>T</i>(<i>s′</i> | <i>s</i>, <i>a</i>)</span><span>transition model</span><span class="s"><span class="pnew" data-dim="2"><i>O</i></span></span><span>observation space</span><span class="s"><span class="pnew" data-dim="2"><i>Z</i>(<i>o</i> | <i>s</i>)</span></span><span>probability of observing <i class="m">o</i> in the state <i class="m">s</i></span></div></div>
          <div class="card col" style="flex:1.25 1 0;gap:10px"><h4><span class="pnew" data-dim="2">Observation and belief</span></h4>
            <div class="eq" style="font-size:28px"><i>o<sub>t</sub></i> = { ( <i>p̂</i><sub><i>i</i></sub><sup>kin</sup>, <i>û<sub>i</sub></i> ) }<sub><i>i</i> = 1 … <i>N</i><sub>veh</sub></sub> &nbsp;&nbsp; <i>b<sub>t</sub></i> ≈ { <i>s<sub>t</sub></i><sup>(<i>j</i>)</sup> }<sub><i>j</i> = 1 … <i>N</i></sub></div>
            <div class="lgd one"><span class="s"><i>p̂</i><sub><i>i</i></sub><sup>kin</sup></span><span>estimated position, speed and acceleration of vehicle <i class="m">i</i>, Gaussian around the true ones</span><span class="s"><i>û<sub>i</sub></i></span><span>its estimated intention, in {KL, LCL, LCR}</span><span class="s"><i>s<sub>t</sub></i><sup>(<i>j</i>)</sup></span><span>particle <i class="m">j</i>, one possible state among <i class="m">N</i></span></div></div>
        </div>
        <table class="tbl" style="font-size:22px"><tr><th style="width:230px"></th><th>ODD-MDP</th><th>ODD-POMDP</th></tr>
          <tr><td><b>State</b></td><td>Fully observed, <i class="m">s</i></td><td>Belief over particles, <i class="m">b<sub>t</sub></i></td></tr>
          <tr class="hl"><td><b>Capability</b></td><td><span class="eq" style="font-size:25px">${Aens()}</span></td><td><span class="eq" style="font-size:25px">${Aens("b<sub>t</sub>")} = { <i>a</i> | <span class="fr"><span>1</span><span><i>N</i></span></span> <span class="lim sum"><span class="o">∑</span><span class="u"><i>j</i> = 1</span></span> 𝟙[ <i>a</i> ∈ ${Aens("s<sub>t</sub><sup>(j)</sup>")} ] ≥ <i>τ</i> }</span></td></tr>
          <tr><td><b>Choice</b></td><td>Value iteration</td><td>Monte Carlo search (POMCP) among the ensured actions</td></tr></table>
        <div class="row" data-step="3" style="gap:20px;align-items:stretch">
          <div class="card tight row tauex" style="flex:1.25 1 0;gap:22px;align-items:center"><svg class="tausvg2" viewBox="0 0 230 140" data-dim="3" aria-hidden="true"><rect x="2" y="2" width="226" height="136" rx="12" fill="#f6f8fb"/><path d="M2,2 H152 M152.4,6 L154.5,12 L156.3,18 L157.5,24 L158.0,30 L157.8,36 L156.9,42 L155.4,48 L153.4,54 L151.1,60 L148.7,66 L146.5,72 L144.5,78 L143.0,84 L142.2,90 L142.0,96 L142.6,102 L143.8,108 L145.6,114 L147.8,120 L150.1,126 L152.5,132 V138 H14 a12,12 0 0 1 -12,-12 Z" class="capz"/><path d="M152.4,6 L154.5,12 L156.3,18 L157.5,24 L158.0,30 L157.8,36 L156.9,42 L155.4,48 L153.4,54 L151.1,60 L148.7,66 L146.5,72 L144.5,78 L143.0,84 L142.2,90 L142.0,96 L142.6,102 L143.8,108 L145.6,114 L147.8,120 L150.1,126 L152.5,132" class="capb"/><text x="12" y="20" class="capl">capability of <tspan font-style="italic">a</tspan></text><g class="pts" data-dim="4"><circle class="pout" cx="157.5" cy="57.6" r="4.6" style="transition-delay:0.00s"/><circle class="pin" cx="114.0" cy="71.8" r="4.6" style="transition-delay:0.04s"/><circle class="pin" cx="140.9" cy="96.9" r="4.6" style="transition-delay:0.08s"/><circle class="pin" cx="123.0" cy="69.9" r="4.6" style="transition-delay:0.12s"/><circle class="pout" cx="155.2" cy="85.0" r="4.6" style="transition-delay:0.16s"/><circle class="pin" cx="112.3" cy="97.0" r="4.6" style="transition-delay:0.20s"/><circle class="pin" cx="109.0" cy="38.2" r="4.6" style="transition-delay:0.24s"/><circle class="pout" cx="153.4" cy="75.6" r="4.6" style="transition-delay:0.28s"/><circle class="pin" cx="81.4" cy="23.2" r="4.6" style="transition-delay:0.32s"/><circle class="pin" cx="118.5" cy="65.8" r="4.6" style="transition-delay:0.36s"/><circle class="pin" cx="122.2" cy="69.6" r="4.6" style="transition-delay:0.40s"/><circle class="pin" cx="129.0" cy="71.2" r="4.6" style="transition-delay:0.44s"/><circle class="pin" cx="133.0" cy="71.1" r="4.6" style="transition-delay:0.48s"/><circle class="pin" cx="104.8" cy="73.4" r="4.6" style="transition-delay:0.52s"/><circle class="pin" cx="71.9" cy="65.3" r="4.6" style="transition-delay:0.56s"/><circle class="pin" cx="111.7" cy="58.0" r="4.6" style="transition-delay:0.60s"/><circle class="pin" cx="82.5" cy="78.6" r="4.6" style="transition-delay:0.64s"/><circle class="pin" cx="125.0" cy="70.0" r="4.6" style="transition-delay:0.68s"/><circle class="pout" cx="178.0" cy="8.5" r="4.6" style="transition-delay:0.72s"/><circle class="pin" cx="124.6" cy="69.0" r="4.6" style="transition-delay:0.76s"/><circle class="pin" cx="122.9" cy="76.2" r="4.6" style="transition-delay:0.80s"/><circle class="pin" cx="142.9" cy="76.3" r="4.6" style="transition-delay:0.84s"/><circle class="pin" cx="126.8" cy="68.1" r="4.6" style="transition-delay:0.88s"/><circle class="pin" cx="102.2" cy="84.5" r="4.6" style="transition-delay:0.92s"/><circle class="pout" cx="181.0" cy="70.1" r="4.6" style="transition-delay:0.96s"/><circle class="pin" cx="128.8" cy="80.8" r="4.6" style="transition-delay:1.00s"/><circle class="pout" cx="153.3" cy="67.4" r="4.6" style="transition-delay:1.04s"/><circle class="pin" cx="110.6" cy="78.0" r="4.6" style="transition-delay:1.08s"/><circle class="pin" cx="131.7" cy="42.5" r="4.6" style="transition-delay:1.12s"/><circle class="pin" cx="122.7" cy="83.7" r="4.6" style="transition-delay:1.16s"/><circle class="pin" cx="147.4" cy="66.2" r="4.6" style="transition-delay:1.20s"/><circle class="pin" cx="125.7" cy="59.7" r="4.6" style="transition-delay:1.24s"/><circle class="pin" cx="138.4" cy="77.3" r="4.6" style="transition-delay:1.28s"/><circle class="pin" cx="139.1" cy="74.1" r="4.6" style="transition-delay:1.32s"/></g></svg><div class="col" style="gap:8px"><h4 style="margin:0;text-transform:none">An ensured maneuver inside a belief</h4>
            <p style="margin:0;font-size:23px">Each particle is a possible state, in which the MCE (Maneuver Capability Estimator) checks the maneuver <i class="m">a</i></p>
            <p data-step="4" style="margin:0;font-size:23px"><i class="m">a</i> is ensured on the belief when the share of <b class="okt">green</b> particles reaches <i class="m">τ</i></p></div></div>
          <div class="card tight col" data-step="4" style="flex:0.75 1 0;gap:8px;justify-content:center"><p style="margin:0;font-size:24px"><i class="m">τ</i> ∈ (0, 1], set by the designer, how sure we want to be</p>
            <p style="margin:0;font-size:22px" class="mute"><i class="m">τ</i> = 1 means ensured in every hypothesis, the most cautious choice</p></div>
        </div>` },

    { id: "v-pomcp-a", type: "video", sec: "c3", c: ["C3"], time: 45,
      title: "The belief, and an action ensured for a share τ of the particles",
      notes: "The current state is only estimated: noisy position and speed, uncertain intentions, an uncertain fog forecast. The belief keeps several possible states, the particles. The MCE checks the action in every particle: it is ensured only if a share τ of the particles ensures it.",
      video: { src: A + "pomcp.mp4?v=3", parts: [[0.0, "Under uncertainty, the state becomes a belief"], [19.0, "τ sets how many particles must stay within the capability boundary"]], end: 30.0 } },

    { id: "v-pomcp-b", type: "video", sec: "c3", c: ["C3"], time: 55,
      title: "The ODD-constrained Monte Carlo search",
      notes: "Each simulation draws one particle and follows ensured actions up to the horizon. Here the first action at the root is pruned: most of its particles fall outside the ODD, its share is below τ. (next) Simulation after simulation, the tree grows toward the most promising ensured actions. A pruned branch shows its particles outside the ODD, then disappears; it is never expanded. Look at this node: one particle out of ten is outside, the share stays above τ, so the action is still ensured. (next) Only the best ensured action is executed, the belief is rebuilt and the search starts again.",
      video: { src: A + "pomcp.mp4?v=3", parts: [[30.6, "Monte Carlo search, one simulation at a time"], [46.0, "The tree grows where it matters"], [59.37, "Execute, rebuild the belief, search again"]] } },

    // ================================================================ 6. C4 · validation in simulation and on the vehicle
    { id: "v-intent", type: "video", scrub: true, sec: "c3", c: ["C3", "C4"], time: 50,
      title: "A practical case, the intentions of the other vehicles",
      notes: "A practical case, in simulation. The vehicle estimates the intention of the others: the arrow shows it. Use case 1, a cut-in: the car behind the truck is about to cut in, but has not moved yet. Some particles hold the cut-in; the planner evaluates each future with its consequences, and changes lane before the car does. Use case 2, a vehicle entering the highway: the ego vehicle leaves room for it.",
      video: { src: V + "intentions_sim.mp4", parts: [[0.0, "A cut-in, and a vehicle entering the highway"]] } },

    { id: "r-forecast", sec: "c3", c: ["C3", "C4"], kicker: "Example · wrong fog forecast", time: 90, steps: 2,
      title: "With a wrong forecast, the ODD-POMDP passes the fog in 93% of runs",
      notes: "The situation. The electronic horizon announces a fog bank, but the real fog starts earlier, or is denser, than announced. The ODD-MDP takes the forecast as exact. The ODD-POMDP keeps 32 hypotheses on where the fog starts and how dense it is, corrected on board with the measured visibility. (1) The threshold tau sets how cautious the planner is: the highest speed at which Keep Lane stays ensured, before the announced fog. With tau equal to 0.5, almost as the exact forecast; with 0.9, the slowdown starts earlier; with 1, earlier still and lower, too conservative. We chose 0.9. (2) Results over 100 runs per planner, same seeds. The ODD-MDP arrives too fast in half of the runs and ends with an MRM: it drives through the fog in 47 runs. The ODD-POMDP slows down earlier and drives through the fog in 93. No collision for either planner. Why: the ODD-MDP enters the real fog at about 90 km/h whatever its density, since it trusts the forecast. The ODD-POMDP adapts: about 68 km/h when the fog is denser than announced, 86 when it is lighter. Almost all the difference comes from the denser fogs: the ODD-MDP crosses 4 of 54, the ODD-POMDP 54 of 54. The ODD-POMDP starts slowing down 500 to 700 m before the real fog, the ODD-MDP only about 300 m before. And the MCE makes the belief search affordable: before the fog it prunes almost nothing, in the visibility ramp it removes about half of the tree, and inside the fog about two thirds of the states are never built, because the actions that are not ensured for 90 percent of the particles are never expanded.",
      backups: ["r-forecast-tau", "b-conf"],
      html: `<div class="row grow" style="gap:22px;align-items:stretch">
        <div class="col" style="flex:1.1 1 0;gap:16px;min-height:0">
          <div class="card col tight" style="gap:8px"><h4 style="margin:0">The fog comes earlier, or denser, than announced</h4>
            <img src="${F}forecast_situation.png?v=2" alt="The electronic horizon announces a fog further ahead than the real one" style="width:100%;border-radius:10px"></div>
          <div class="card col tight grow" data-step="1" style="gap:6px;min-height:0"><h4 style="margin:0">Highest speed with Keep Lane ensured, for each <i class="m" style="text-transform:none">τ</i></h4>
            <div style="flex:1;min-height:0;display:flex;justify-content:center"><img src="${F}admissible_speed.png" alt="Highest speed with Keep Lane ensured before the announced fog, exact forecast and three thresholds" style="max-width:100%;max-height:100%;object-fit:contain"></div></div>
        </div>
        <div class="col" data-step="2" style="flex:0.9 1 0;gap:16px">
          <div class="card col" style="gap:14px;justify-content:center;flex:1"><h4 style="margin:0">Drives through the fog, 100 runs</h4>
            <div class="sbars">
              <div class="sb"><b>ODD-MDP</b><div class="sbt"><span class="pass" style="flex:47">47</span><span class="mrm" style="flex:53">53</span></div></div>
              <div class="sb hl"><b>ODD-POMDP</b><div class="sbt"><span class="pass" style="flex:93">93</span><span class="mrm" style="flex:7">7</span></div></div>
            </div>
            <div class="sleg"><span><i class="pass"></i>Through the fog</span><span><i class="mrm"></i>Stops (MRM)</span></div></div>
          <div class="card col tight" style="gap:8px"><h4 style="margin:0">Speed at the real fog entry, mean</h4>
            <table class="tbl" style="font-size:22px"><tr><th>Real fog</th><th class="c">ODD-MDP</th><th class="c">ODD-POMDP</th></tr>
              <tr><td>Denser than announced</td><td class="c">90.8 km/h</td><td class="c"><b style="color:var(--ok)">68.3 km/h</b></td></tr>
              <tr><td>Lighter than announced</td><td class="c">90.1 km/h</td><td class="c">86.1 km/h</td></tr>
              <tr class="hl"><td><b>All runs</b></td><td class="c">90.5 km/h</td><td class="c"><b>76.5 km/h</b></td></tr></table></div>
          <div class="row" style="gap:16px">
            <div class="card tight stat grow"><span class="v ok" style="font-size:36px">≈ 600 m <span style="font-size:22px;color:var(--mute)">vs 300 m</span></span><span class="l">slowdown starts before the real fog, ODD-POMDP vs ODD-MDP</span></div>
            <div class="card tight stat grow"><span class="v ok" style="font-size:36px">≈ 2/3</span><span class="l">fewer states explored by the ODD-POMDP inside the fog, thanks to the MCE</span></div></div>
        </div></div>` },

    { id: "sec-concl", type: "section", sec: "concl", dark: true, title: "Conclusion and perspectives", time: 10 },

    { id: "evidence", sec: "concl", kicker: "Conclusion", time: 75,
      title: "Contributions of this thesis",
      notes: "To conclude, the contributions of this thesis. First, the ODD-aptive architecture, a tactical decision-making framework for fail-operational vehicles, built on one principle: capability precedes choice. Second, the Maneuver Capability Estimator: a definition of the decisional capability of a maneuver, assessed with Sense, Think and Act skills, in the current state and in the predicted ones. Third, the ODD-constrained MDP, where only ensured maneuvers are considered, with a reward function oriented to operability, keeping margins and a fallback within reach. Fourth, its extension to partial observability, the ODD-constrained POMDP, solved online with an ODD-constrained POMCP: an action is ensured for a share tau of the particles. Fifth, a validation methodology, with the scenarios of reduced visibility, highway exit and forecast errors, in simulation and on a prototype vehicle in the loop.",
      html: `<ul class="chk grow big">
          <li>Proposition of the <b>ODD-aptive architecture</b> for fail-operational tactical decision-making</li>
          <li>Proposition of the <b>Maneuver Capability Estimator (MCE)</b>
            <ul><li>definition of the decisional capability of a maneuver</li>
              <li>assessment through Sense, Think and Act skills, in current and predicted states</li></ul></li>
          <li>Formulation of the <b>ODD-constrained MDP</b>, with an operability-oriented reward function</li>
          <li>Extension to partial observability with the <b>ODD-constrained POMDP</b>, solved online</li>
          <li>Proposition of a <b>validation methodology</b> for ODD-aptive decision-making
            <ul><li>simulation scenarios: reduced visibility, highway exit, uncertain forecast</li>
              <li>several experiments on a prototype vehicle</li></ul></li>
        </ul>` },

    { id: "perspectives", cite: ["kuhn2021introspective", "rabiee2023introspective", "alshiekh2018shielding", "krasowski2020safe", "kuehn2017takeover", "krajewski2018highd"], sec: "concl", kicker: "Perspectives", time: 60,
      title: "Perspectives",
      notes: "Four research directions. First, the extension of the operational domain and of the assessed skills: other domains, urban roads for instance, through new skills and maneuvers; and Act skills, to monitor braking, steering and power; the planner stays the same. Second, learning: the capabilities, since many skills rely on trained algorithms, and introspective approaches learn where the vehicle is capable; and the policy, with the set of ensured maneuvers acting as a shield on a learning agent. Third, today we ensure one fallback strategy, the minimal risk maneuver. The other one is the takeover by the driver. Thanks to the anticipation, the system knows when an ODD exit is coming, so it can ask the driver to resume control early, with time to regain awareness, instead of the sudden takeovers of many current systems. Fourth, interaction-aware prediction of the surrounding traffic, naturalistic driving data such as highD, and then validation in real traffic.",
      html: `<div class="g2 grow persp">
          <div class="card col"><h4><span class="num-badge sm">1</span>Extension of the operational domain and of the assessed skills</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg">
  <text x="85" y="18" text-anchor="middle" class="pt">Today</text><text x="255" y="18" text-anchor="middle" class="pt">Extension</text>
  <rect x="10" y="28" width="150" height="70" rx="10" fill="#eef3f8"/><text x="85" y="54" text-anchor="middle" class="pl">Highway</text>
  <text x="85" y="80" text-anchor="middle" class="ps">Sense · Think</text>
  <rect x="180" y="28" width="150" height="70" rx="10" fill="none" stroke="#1e8c3c" stroke-width="2.5" stroke-dasharray="7 5"/><text x="255" y="54" text-anchor="middle" class="pl" fill="#1e8c3c">Urban roads</text>
  <text x="255" y="80" text-anchor="middle" class="ps" fill="#1e8c3c">+ skills, maneuvers</text>
  <path d="M162 63 H176" stroke="#063669" stroke-width="3" marker-end="url(#pa1)"/>
  <rect x="10" y="112" width="320" height="68" rx="10" fill="#eef3f8"/>
  <text x="20" y="136" class="ps">Act skills</text>
  <g font-size="15"><rect x="110" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="135" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Brake</text><rect x="166" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="191" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Steer</text><rect x="222" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="247" y="138" text-anchor="middle" class="px" fill="#1e8c3c">Power</text><rect x="278" y="122" width="50" height="22" rx="6" fill="none" stroke="#1e8c3c" stroke-width="2" stroke-dasharray="5 4"/><text x="303" y="138" text-anchor="middle" class="px" fill="#1e8c3c">HMI</text></g>
  <text x="170" y="168" text-anchor="middle" class="ps mu">monitored as skills of the MCE</text>
  <defs><marker id="pa1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs></svg><p>New domains through new skills and maneuvers, Act skills for the vehicle subsystems, the planner unchanged </p></div></div>
          <div class="card col"><h4><span class="num-badge sm">2</span>Learning the capabilities and the policy</h4><div class="row" style="gap:14px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg half">
  <rect x="20" y="22" width="305" height="160" rx="10" fill="#fbf3f3"/>
  <ellipse cx="150" cy="100" rx="120" ry="62" fill="#e9f4ec" stroke="#1e8c3c" stroke-width="2.5" stroke-dasharray="8 5"/>
  <circle cx="99" cy="106" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="137" cy="115" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="211" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="34" cy="147" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="105" cy="63" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="319" cy="96" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="273" cy="97" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="215" cy="51" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="214" cy="152" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="182" cy="134" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="225" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="250" cy="113" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="117" cy="34" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="281" cy="96" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="238" cy="153" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="237" cy="159" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="145" cy="142" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="159" cy="161" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="285" cy="44" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="69" cy="60" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="310" cy="91" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="212" cy="72" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="177" cy="84" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="132" cy="112" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="199" cy="157" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="228" cy="160" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="278" cy="169" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="225" cy="53" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="280" cy="165" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="292" cy="110" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="237" cy="60" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="271" cy="110" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="113" cy="39" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="278" cy="169" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="56" cy="142" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="149" cy="51" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="115" cy="138" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="283" cy="36" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="208" cy="36" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="238" cy="76" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="285" cy="167" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="177" cy="170" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="120" cy="41" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="204" cy="34" r="4.5" fill="#c82828" opacity="0.85"/><circle cx="87" cy="87" r="4.5" fill="#1e8c3c" opacity="0.85"/><circle cx="207" cy="52" r="4.5" fill="#1e8c3c" opacity="0.85"/>
  <text x="150" y="104" text-anchor="middle" class="pl" fill="#1e8c3c">capable</text>
  <text x="322" y="176" text-anchor="end" class="ps" fill="#c82828" stroke="#fbf3f3" stroke-width="5" paint-order="stroke">not capable</text>
  <text x="172" y="16" text-anchor="middle" class="ps mu">recorded driving data · learned boundary</text></svg><svg viewBox="0 0 340 190" class="psvg half">
  <defs><marker id="pa3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs>
  <rect x="8" y="60" width="92" height="52" rx="10" fill="#fff" stroke="#063669" stroke-width="2.5"/><text x="54.0" y="92.0" text-anchor="middle" class="pl" fill="#063669">Learner</text>
  <rect x="124" y="46" width="96" height="80" rx="10" fill="#e9f4ec" stroke="#1e8c3c" stroke-width="2.5"/>
  <text x="172" y="78" text-anchor="middle" class="pl" fill="#1e8c3c">Shield</text><text x="172" y="104" text-anchor="middle" class="pm" fill="#1e8c3c">A<tspan font-size="0.65em" dy="5">ens</tspan><tspan dy="-5">(s)</tspan></text>
  <rect x="244" y="60" width="90" height="52" rx="10" fill="#fff" stroke="#063669" stroke-width="2.5"/><text x="289.0" y="92.0" text-anchor="middle" class="pl" fill="#063669">Vehicle</text>
  <path d="M100 86 H120" stroke="#063669" stroke-width="3" marker-end="url(#pa3)"/><text x="110" y="76" text-anchor="middle" class="ps">a</text>
  <path d="M220 86 H240" stroke="#063669" stroke-width="3" marker-end="url(#pa3)"/>
  <path d="M289 112 V160 H54 V116" fill="none" stroke="#063669" stroke-width="2.5" marker-end="url(#pa3)"/><text x="172" y="178" text-anchor="middle" class="ps">state, reward</text>
  <text x="172" y="30" text-anchor="middle" class="ps mu">only ensured maneuvers can be explored</text></svg></div><p class="pl2">Learn where the vehicle is capable ${R("kuhn2021introspective", "rabiee2023introspective")}, and learn the policy with the ensured maneuvers as a shield ${R("alshiekh2018shielding", "krasowski2020safe")}</p></div>
          <div class="card col"><h4><span class="num-badge sm">3</span>Anticipated takeover, a timely request to the driver</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 196" class="psvg">
  <defs><marker id="pa5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#063669"/></marker></defs>
  <rect x="10" y="70" width="230" height="40" rx="8" fill="#e9f4ec"/><rect x="240" y="70" width="90" height="40" rx="8" fill="#fbecec"/>
  <text x="70" y="95" text-anchor="middle" class="ps" fill="#1e8c3c">inside the ODD</text><text x="285" y="95" text-anchor="middle" class="ps" fill="#c82828">ODD exit</text>
  <line x1="10" y1="135" x2="330" y2="135" stroke="#063669" stroke-width="2.5" marker-end="url(#pa5)"/>
  <circle cx="30" cy="135" r="6" fill="#063669"/><text x="30" y="158" text-anchor="middle" class="ps">now</text>
  <line x1="240" y1="62" x2="240" y2="140" stroke="#c82828" stroke-width="2.5" stroke-dasharray="5 4"/><text x="240" y="158" text-anchor="middle" class="ps" fill="#c82828">anticipated</text>
  <path d="M120 135 V48" stroke="#e8912d" stroke-width="3"/><circle cx="120" cy="40" r="15" fill="#e8912d"/><text x="120" y="46" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Montserrat, sans-serif">!</text>
  <text x="142" y="36" class="ps" fill="#e8912d">request to resume control</text>
  <path d="M126 178 H232" stroke="#e8912d" stroke-width="2"/><text x="180" y="190" text-anchor="middle" class="ps mu">time to regain awareness</text></svg><p>The anticipated ODD exit lets the system ask the driver to resume control early, instead of a sudden takeover ${R("kuehn2017takeover")}</p></div></div>
          <div class="card col"><h4><span class="num-badge sm">4</span>Interaction-aware prediction and real traffic</h4><div class="row" style="gap:18px;align-items:center;flex:1;min-height:0"><svg viewBox="0 0 340 190" class="psvg">
  <rect x="5" y="40" width="330" height="140" rx="10" fill="#3e434b"/>
  <line x1="5" y1="86" x2="335" y2="86" stroke="#e6e6ee" stroke-width="2" stroke-dasharray="14 10"/>
  <line x1="5" y1="134" x2="335" y2="134" stroke="#e6e6ee" stroke-width="2" stroke-dasharray="14 10"/>
  <path d="M190 118 C230 118 250 118 310 118" fill="none" stroke="#e8912d" stroke-width="4" opacity="0.9"/><path d="M190 118 C230 118 250 82 310 82" fill="none" stroke="#e8912d" stroke-width="3" opacity="0.6"/><path d="M190 118 C230 118 250 150 310 150" fill="none" stroke="#e8912d" stroke-width="2" opacity="0.4"/>
  <rect x="43.0" y="149.0" width="34" height="18" rx="5" fill="#063669"/><rect x="153.0" y="109.0" width="34" height="18" rx="5" fill="#a5afb7"/><rect x="233.0" y="53.0" width="34" height="18" rx="5" fill="#a5afb7"/>
  <path d="M78 158 C120 158 130 118 150 118" fill="none" stroke="#1e8c3c" stroke-width="3" stroke-dasharray="6 5"/>
  <text x="170" y="24" text-anchor="middle" class="ps mu">interactions, reaction to the ego maneuver</text></svg><p>Richer traffic models, naturalistic data, then tests in real traffic on open roads ${R("krajewski2018highd")}</p></div></div>
        </div>` },

    { id: "publications", nocount: true, sec: "concl", kicker: "Publications", time: 15,
      title: "Publications",
      notes: "The publications of this work.",
      html: `<div class="col grow" style="justify-content:center;gap:26px">
        ${[["Journal", "Context-Aware and Reliable Long-Term Decision-Making for Safe Intelligent Vehicles: A Survey", "IEEE Transactions on Intelligent Vehicles, 10(12), pp. 5288–5307, 2025", "State of the art"],
           ["Conference", "ODD-Based Long-Term Decision-Making for Intelligent Vehicles", "IEEE Intelligent Vehicles Symposium (IV), pp. 1215–1221, Cluj-Napoca, Romania, 2025", "C2"],
           ["Conference", "Assessing the Decisional Capability for an ODD-Compliant Automatic Lane Change System via Sense-Think-Act Paradigm", "12th IFAC Symposium on Intelligent Autonomous Vehicles (IAV), IFAC-PapersOnLine 59(3), pp. 162–167, Phoenix, USA, 2025", "C1"]]
          .map(([k, t, v, c]) => `<div class="card row" style="align-items:center;gap:28px"><span class="pill ${k === "Journal" ? "" : "line"}" style="min-width:150px;justify-content:center">${k}</span>
            <div class="grow"><div style="font-weight:700;color:var(--navy);font-size:26px;line-height:1.3">${t}</div><div class="small mute">R. Cardenas, L. Adouane, C. Zinoune, M.-A. Benloucif · ${v}</div></div><span class="pill gray">${c}</span></div>`).join("")}
        </div>` },

    { id: "thanks", nocount: true, type: "thanks", sec: "concl", dark: true, title: "Thank you", time: 0,
      notes: "Thank you. I am ready for your questions.",
      html: `<video class="bg" muted playsinline preload="none" data-src="${V}fog.mp4" data-start="81" aria-hidden="true"></video><div class="stand"><div class="big">Thank you</div><div class="rule"></div><div class="sub">Questions and discussion</div>
        <div class="links"><a data-go="agenda">Outline</a><a data-go="evidence">Contributions</a></div></div>` },

    { id: "oath", nocount: true, sec: "concl", kicker: "Le serment", time: 60,
      title: "Serment doctoral",
      notes: "Read after the deliberation of the jury, standing, in French.",
      html: `<div class="col grow" style="justify-content:center;gap:24px">
        <div class="card" style="padding:30px 40px;font-size:29px;line-height:1.5;color:var(--navy)"><p style="margin:0 0 12px;font-weight:700">« En présence de mes pairs.</p>
          <p style="margin:0">Parvenu à l’issue de mon doctorat en automatique et robotique, et ayant ainsi pratiqué, dans ma quête du savoir, l’exercice d’une recherche scientifique exigeante, en cultivant la rigueur intellectuelle, la réflexivité éthique et dans le respect des principes de l’intégrité scientifique, je m’engage, pour ce qui dépendra de moi, dans la suite de ma carrière professionnelle quel qu’en soit le secteur ou le domaine d’activité, à maintenir une conduite intègre dans mon rapport au savoir, mes méthodes et mes résultats. »</p></div>
        <div class="card" style="padding:22px 40px;font-size:21px;line-height:1.45;font-style:italic" ><p style="margin:0 0 6px">“In the presence of my peers.</p>
          <p style="margin:0">With the completion of my doctorate in automatic control and robotics, in my quest for knowledge, I have carried out demanding research, demonstrated intellectual rigour, ethical reflection, and respect for the principles of research integrity. As I pursue my professional career, whatever my chosen field, I pledge, to the greatest of my ability, to continue to maintain integrity in my relationship to knowledge, to my methods and to my results.”</p></div>
        </div>` },
  ];

  // ================================================================ appendix
  const backups = [
    { id: "bindex", type: "bindex", sec: "backup", title: "Appendix", kicker: "For the questions" },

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

    { id: "failop", cite: ["avizienis2004taxonomy", "iso2018iso26262", "fail2022Stolte"], sec: "backup", kicker: "Appendix", time: 60, steps: 2,
      title: "Fail-safe stops, fail-operational drives on with fewer capabilities",
      notes: "First, what fail-operational means, on a simple example: on a highway at 130 km/h, the primary LiDAR loses range, so the perception horizon is reduced. (1) A fail-safe system reaches a minimal risk condition: it stops on the hard shoulder, and the mission is aborted. (2) A fail-operational system updates its capabilities and replans: it continues at a reduced speed, without the lane change that is no longer ensured, while a minimal risk maneuver remains reachable.",
      html: `<div class="card row" style="gap:30px;align-items:center;padding:18px 28px">
          <img src="${F}failop_a.png" alt="The LiDAR range is reduced; the nominal range is dashed" style="width:640px;border-radius:10px">
          <h3 style="margin:0">The LiDAR loses range<br>What now?</h3></div>
        <div class="g2 grow">
          <div class="card col" data-step="1" style="gap:12px"><h3 style="margin:0">Fail-safe ${R("avizienis2004taxonomy", "iso2018iso26262")}</h3><img src="${F}failop_e.png" alt="Fail-safe: the vehicle stops on the hard shoulder" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:30px"><b>Stops</b></p></div>
          <div class="card col ok" data-step="2" style="gap:12px"><h3 style="margin:0">Fail-operational ${R("fail2022Stolte")}</h3><img src="${F}failop_f.png" alt="Fail-operational: the vehicle continues at a reduced speed, the lane change is no longer ensured" style="width:100%;border-radius:10px">
            <p style="margin:0;font-size:30px"><b>Drives on</b>, with fewer capabilities</p></div>
        </div>` },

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

    { id: "v-fog", type: "video", sec: "backup", kicker: "Appendix", c: ["C2", "C4"], time: 135,
      title: "Scenario 1: reduced visibility",
      notes: "The hypotheses of the fog scenario, then the reference planner with a single decision step against ODD-aptive with four steps, on the same traffic.",
      video: { src: V + "fog.mp4", parts: [[12.0, "The electronic horizon announces the fog"], [18.5, "Fog reduces the perception envelope"], [29.0, "Keep Lane ensured, lane change not ensured"], [41.0, "The MRM requires the hard shoulder"], [48.5, "Keep the MRM reachable when the capabilities are degraded"], [61.5, "The simulations, and how to read the display"], [81.0, "One decision step against four, up to the fog"]] } },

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
    backups.push({ id, sec: "backup", kicker: "Appendix", title: `References [${j + 1}]–[${j + part.length}]`,
      html: `<ol class="refs">${part.map((k) => `<li><span class="n">[${NUM[k]}]</span><span>${BIB[k][1]}</span></li>`).join("")}</ol>` });
  }

  // appendix index: one link per appendix slide
  backups[0].html = `<div class="body"><div class="bindex">${backups.slice(1).map((b, j) =>
    `<a data-go="${b.id}"><b>A${j + 1}</b><span>${b.title}</span></a>`).join("")}</div></div>`;

  window.TALK = {
    footer: "Rhandy Pablo Cardenas Curo  ·  CEDIM  ·  Fail-operational decision-making for intelligent vehicles",
    // public version: the appendix is not published
    sections, slides, backups: [], bib: BIB, bibnum: NUM, refpage: {},
  };
})();
