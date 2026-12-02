/* Beorgan — Home page. Vanilla port of the "dimensional workflow hero" (GSAP ScrollTrigger + Lenis). */
(() => {
  "use strict";

  /* ---------- Lucide icon paths (inline SVG) ---------- */
  const P = {
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    radar: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34M4 6h.01M2.29 9.62A10 10 0 1 0 21.31 8.35M16.24 7.76A6 6 0 1 0 8.23 16.67M12 18h.01M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    branch: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    bug: '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.shield}</svg>`;

  /* ---------- Hero chapters (SOC workflows) ---------- */
  const chapters = [
    {
      name: "24/7 SOC Monitoring",
      tag: "CONTINUOUS VISIBILITY",
      title: ["Every endpoint watched.", "Every hour of the day."],
      description: "Round-the-clock visibility across endpoints, servers, cloud workloads and network. Our analysts watch 24/7/365 so threats never slip through after business hours.",
      color: "#E05260",
      status: "Telemetry streaming",
      footerLabel: "4.2M events / hr ingested",
      steps: [
        { title: "Collect telemetry", body: "Endpoints, cloud and network logs stream into one pipeline." },
        { title: "Correlate in SIEM", body: "Events are normalised, enriched and baselined." },
        { title: "Analyst on watch", body: "A dedicated SOC analyst reviews every priority alert." },
      ],
      gradient: ["#141414", "#0B0B0B", "#141414"],
      nodes: [
        { icon: "monitor", label: "Endpoints", caption: "EDR AGENTS", x: 4, y: 8, step: 0, color: "#E05260" },
        { icon: "cloud", label: "Cloud", caption: "AWS · AZURE · GCP", x: 4, y: 38, step: 0, color: "#E05260" },
        { icon: "network", label: "Network", caption: "FIREWALL · DNS", x: 4, y: 68, step: 0, color: "#E05260" },
        { icon: "database", label: "SIEM", caption: "CORRELATION ENGINE", x: 38, y: 38, step: 1, color: "#F5F2ED" },
        { icon: "user", label: "SOC Analyst", caption: "ON SHIFT · 24/7", x: 72, y: 38, step: 2, color: "#E05260" },
      ],
      edges: [{ from: 0, to: 3 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 3, to: 4 }],
      note: "ONE PIPELINE · ZERO BLIND SPOTS",
    },
    {
      name: "Detection & Response",
      tag: "MDR · SIEM + SOAR",
      title: ["Detected in seconds.", "Contained in minutes."],
      description: "SIEM machine learning and SOAR automation combine with next-gen endpoint protection to spot anomalies in real time, isolate compromised devices and contain attacks fast.",
      color: "#E05260",
      status: "Playbook armed",
      footerLabel: "Auto-containment enabled",
      steps: [
        { title: "Anomaly detected", body: "ML flags suspicious behaviour against your baseline." },
        { title: "SOAR playbook runs", body: "Enrichment, scoring and response steps fire automatically." },
        { title: "Isolate & escalate", body: "The host is quarantined and the incident is escalated." },
      ],
      gradient: ["#141414", "#0B0B0B", "#141414"],
      nodes: [
        { icon: "radar", label: "Anomaly", caption: "ML · UEBA", x: 4, y: 38, step: 0, color: "#F5F2ED" },
        { icon: "zap", label: "SOAR Playbook", caption: "AUTOMATED TRIAGE", x: 37, y: 38, step: 1, color: "#E05260" },
        { icon: "lock", label: "Isolate Host", caption: "EDR QUARANTINE", x: 73, y: 14, step: 2, color: "#E05260" },
        { icon: "bell", label: "Escalate", caption: "ANALYST PAGED", x: 73, y: 62, step: 2, color: "#F5F2ED" },
      ],
      edges: [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 1, to: 3 }],
      note: "ONE ALERT · TWO ACTIONS · MINUTES, NOT HOURS",
    },
    {
      name: "Threat Intelligence",
      tag: "PROACTIVE DEFENSE",
      title: ["Know the attack", "before it reaches you."],
      description: "We track malicious IPs, domains, dark-web credential leaks and industry campaigns — feeding real-time IOCs directly into your security controls.",
      color: "#F5F2ED",
      status: "Feeds synced",
      footerLabel: "IOCs pushed every 5 min",
      steps: [
        { title: "Gather intel", body: "Open, commercial and dark-web sources are monitored." },
        { title: "Enrich IOCs", body: "Indicators are validated and scored for your industry." },
        { title: "Block everywhere", body: "Firewall and EDR rules update automatically." },
      ],
      gradient: ["#141414", "#0B0B0B", "#141414"],
      nodes: [
        { icon: "globe", label: "Threat Feeds", caption: "OSINT · COMMERCIAL", x: 4, y: 14, step: 0, color: "#F5F2ED" },
        { icon: "eye", label: "Dark Web", caption: "CREDENTIAL LEAKS", x: 4, y: 62, step: 0, color: "#F5F2ED" },
        { icon: "filter", label: "IOC Enrichment", caption: "SCORED · DEDUPED", x: 38, y: 38, step: 1, color: "#E05260" },
        { icon: "shield", label: "Auto-Block", caption: "FIREWALL · EDR", x: 72, y: 38, step: 2, color: "#E05260" },
      ],
      edges: [{ from: 0, to: 2 }, { from: 1, to: 2 }, { from: 2, to: 3 }],
      note: "MANY SOURCES · ONE ENFORCED BLOCKLIST",
    },
  ];

  /* ---------- Render ---------- */
  const copyHost = document.getElementById("chapter-copy");
  const navHost = document.getElementById("chapter-nav");

  copyHost.innerHTML = chapters.map((c, i) => {
    const ports = (ni) => ["left", "right", "top", "bottom"].map((s) => {
      const used = c.edges.some((e) => (e.from === ni && (e.out || "right") === s) || (e.to === ni && (e.in || "left") === s));
      return used ? `<span class="port ${s}"></span>` : "";
    }).join("");
    return `
    <section class="service-chapter" data-chapter="${i}" id="flow-${i}" style="--pc:${c.color}">
      <article class="flow-copy">
        <p class="eyebrow">${c.tag}</p>
        <h2>${c.title[0]}<br/><i>${c.title[1]}</i></h2>
        <p class="flow-description">${c.description}</p>
        <ol>${c.steps.map((s, j) => `<li><span>0${j + 1}</span><div><h3>${s.title}</h3><p>${s.body}</p></div></li>`).join("")}</ol>
      </article>
      <div class="stage" aria-hidden="true"><div class="world">
        <div class="flow-panel" style="--pc:${c.color}">
          <div class="panel-top">
            <span class="panel-mark">${icon("shield")}</span><strong>${c.name}</strong>
            <span class="panel-status"><b></b>${c.status}</span><span class="panel-menu">···</span>
          </div>
          <div class="panel-body">
            <aside class="rail">${icon("grid")}${icon("branch")}${icon("activity")}<span></span>${icon("settings")}</aside>
            <div class="canvas">
              <div class="canvas-caption">${icon("branch")}${c.tag}</div>
              <svg class="connections">
                <path class="main-wire" stroke="${c.color}"/><path class="signal" stroke="${c.color}"/>
              </svg>
              <div class="nodes">${c.nodes.map((n, ni) => `
                <div class="node" data-step="${n.step}" style="left:${n.x}%;top:${n.y}%;--nc:${n.color}">
                  <div class="node-face"><span class="node-glow"></span><div class="node-icon">${icon(n.icon)}</div><strong>${n.label}</strong><small>${n.caption}</small></div>
                  ${ports(ni)}
                </div>`).join("")}
              </div>
              <p class="diagram-note">${c.note}</p>
            </div>
          </div>
          <div class="panel-bottom"><span>${icon("shield")}${c.status}</span><span>${c.footerLabel}</span><span class="run-mark">${icon("play")}</span></div>
        </div>
      </div></div>
    </section>`;
  }).join("");

  navHost.innerHTML = chapters.map((c, i) => `<button type="button" data-go="${i}" aria-controls="flow-${i}">${c.name}<i></i></button>`).join("");

  /* ---------- Our Services (stacking rows) ---------- */
  const services = [
    { name: "24/7 SOC Protection", sub: "& Continuous Monitoring",
      body: "Round-the-clock visibility across your endpoints, servers, cloud workloads, and network. Our analysts monitor your environment 24/7/365 so threats never slip through after business hours.",
      caps: ["Endpoint & server monitoring", "Cloud workload visibility", "Network traffic analysis", "24/7/365 analyst coverage"], stat: ["24/7", "eyes on glass"] },
    { name: "Threat Detection", sub: "& Rapid Response (MDR)",
      body: "We combine advanced SIEM machine learning algorithms and SOAR automation with next-generation endpoint protection to detect anomalies in real time, isolate compromised devices, and contain attacks within minutes.",
      caps: ["SIEM machine learning", "SOAR playbooks", "Next-gen EDR", "Automated host isolation"], stat: ["<15m", "to containment"] },
    { name: "Patch Management", sub: "Managed & scheduled",
      body: "Prevent attacks before they happen. We continuously scan your systems for missing OS and third-party application updates, test patches safely, and deploy them on schedule — with rapid rollouts for critical vulnerabilities.",
      caps: ["OS & third-party updates", "Safe patch testing", "Scheduled deployment", "Critical CVE fast-track"], stat: ["48h", "critical patch SLA"] },
    { name: "Penetration Testing", sub: "& VAPT",
      body: "Identify and fix security gaps before attackers exploit them. Thorough Vulnerability Assessments and Penetration Testing across your networks, web applications, APIs, and cloud — with actionable remediation reports that support compliance audits.",
      caps: ["Network & infrastructure", "Web apps & APIs", "Cloud configuration", "Remediation reports"], stat: ["100%", "findings retested"] },
    { name: "Threat Intelligence", sub: "Continuous & actionable",
      body: "Stay ahead of emerging cyber threats. We track malicious IPs, domains, dark web credential leaks, and industry-specific attack campaigns — feeding real-time Indicators of Compromise (IOCs) directly into your security controls.",
      caps: ["Malicious IP & domain tracking", "Dark web credential leaks", "Industry campaigns", "Real-time IOC feeds"], stat: ["5 min", "IOC sync cycle"] },
    { name: "DevSecOps", sub: "Security in every commit",
      body: "Embed security directly into your software development lifecycle. Automated code scanning, container security, vulnerability checks, and compliance guardrails in your CI/CD pipelines — so engineering ships faster without new risk.",
      caps: ["Automated code scanning", "Container security", "Dependency checks", "CI/CD compliance guardrails"], stat: ["0", "pipeline slowdown"] },
  ];
  document.getElementById("svc-list").innerHTML = services.map((s, i) => `
    <li class="svc" style="--i:${i}">
      <div class="svc-bar">
        <span class="svc-num">0${i + 1}</span>
        <h3 class="svc-name"><span>${s.name}</span></h3>
        <span class="svc-sub">${s.sub}</span>
      </div>
      <div class="svc-body">
        <div class="svc-stat"><b>${s.stat[0]}</b><small>${s.stat[1]}</small></div>
        <p class="svc-desc">${s.body}</p>
        <div class="svc-caps"><small>[ WHAT'S INCLUDED ]</small><ul>${s.caps.map((c) => `<li>${c}</li>`).join("")}</ul></div>
      </div>
    </li>`).join("");

  /* ---------- About: dotted world map ---------- */
  // Land mask sampled from Natural Earth 1:110m (world-atlas), 1.6° grid, run-length encoded per row.
  const LAND = {"step":1.6,"lat0":83,"cols":225,"rows":[[[62,10],[85,13]],[[56,15],[74,24],[99,6]],[[52,16],[71,30],[120,1],[122,2],[125,4],[171,4]],[[49,1],[51,2],[58,7],[67,33],[120,4],[126,1],[175,2]],[[36,3],[44,1],[50,1],[52,4],[57,6],[69,30],[153,2],[176,3],[180,2]],[[42,4],[50,1],[52,2],[55,8],[76,24],[147,3],[167,16],[199,4],[204,3]],[[35,5],[46,1],[49,6],[57,2],[60,1],[62,2],[78,21],[146,2],[163,20],[184,3],[190,2],[200,2]],[[34,3],[38,9],[50,2],[53,1],[56,10],[78,20],[145,2],[155,3],[159,34],[200,6]],[[11,9],[32,1],[40,9],[52,3],[58,12],[78,19],[126,5],[154,4],[159,53]],[[0,1],[8,33],[45,2],[53,4],[59,3],[66,4],[80,15],[123,13],[145,1],[149,5],[156,2],[159,66]],[[0,4],[10,51],[67,6],[79,12],[121,17],[140,1],[142,16],[159,66]],[[2,3],[8,50],[66,4],[72,1],[80,8],[98,6],[120,6],[128,6],[137,88]],[[12,44],[58,2],[61,1],[67,5],[80,7],[99,3],[118,7],[127,97]],[[9,45],[60,1],[62,1],[64,3],[70,1],[81,5],[116,7],[126,88],[215,8]],[[9,8],[18,2],[21,33],[64,5],[84,2],[116,8],[126,84],[214,6]],[[11,6],[26,27],[64,5],[71,2],[116,2],[119,5],[127,74],[207,2],[212,2]],[[14,1],[16,1],[29,26],[65,9],[109,2],[120,3],[126,1],[128,72],[210,4]],[[11,2],[30,28],[64,11],[109,2],[118,3],[126,72],[210,4]],[[31,30],[63,14],[107,2],[111,1],[118,1],[120,1],[122,76],[199,1],[201,1],[210,3]],[[32,29],[63,15],[107,1],[110,4],[115,87],[210,2]],[[33,43],[77,1],[110,3],[114,86],[201,1]],[[33,37],[73,1],[76,3],[111,89],[201,2]],[[35,37],[75,5],[110,90],[201,1]],[[35,37],[73,2],[112,20],[133,1],[136,63]],[[35,35],[71,2],[112,8],[122,8],[133,1],[136,62],[201,1]],[[35,33],[107,7],[119,2],[123,7],[138,58],[200,3]],[[35,33],[107,7],[120,3],[125,5],[132,3],[138,56]],[[35,31],[107,5],[118,1],[122,1],[125,2],[129,58],[188,4],[200,1]],[[36,29],[107,5],[122,1],[126,2],[129,57],[190,3],[200,1]],[[36,29],[109,1],[113,6],[126,1],[131,3],[135,53],[191,2],[198,2]],[[37,28],[109,10],[128,1],[133,1],[135,52],[191,2],[195,5]],[[39,24],[107,12],[135,53],[194,2]],[[40,22],[107,15],[125,3],[134,55],[194,1]],[[40,1],[42,15],[59,3],[106,82]],[[41,1],[43,10],[61,1],[106,37],[144,45]],[[41,1],[44,8],[61,1],[104,30],[135,9],[146,1],[148,40]],[[42,1],[44,8],[103,31],[136,9],[147,1],[150,37]],[[43,1],[46,5],[103,32],[136,13],[155,31]],[[46,5],[61,3],[102,33],[137,13],[156,13],[170,13]],[[47,5],[56,2],[64,2],[102,34],[137,12],[158,9],[170,9],[181,1]],[[47,5],[55,3],[67,2],[102,34],[138,11],[158,7],[171,8],[180,2]],[[49,8],[102,35],[139,8],[158,6],[172,7],[188,1]],[[52,1],[54,3],[59,1],[102,35],[139,6],[159,4],[174,6],[187,2]],[[55,5],[102,36],[139,4],[159,4],[174,7],[188,1]],[[58,2],[102,37],[159,4],[174,1],[176,5]],[[59,1],[66,4],[103,37],[142,2],[160,2],[174,1],[177,3],[190,1]],[[60,1],[65,9],[104,40],[160,2],[174,1],[178,1],[186,1],[189,1]],[[64,12],[104,40],[162,2],[174,1],[189,3]],[[64,13],[106,8],[115,28],[175,1],[185,1],[190,1]],[[64,16],[107,1],[116,27],[172,2],[175,2],[184,3]],[[64,17],[119,23],[173,2],[176,1],[183,3]],[[63,18],[118,22],[174,4],[181,5],[190,1],[192,1]],[[62,20],[118,21],[175,2],[181,5],[187,1]],[[62,23],[118,20],[175,3],[181,4],[187,2],[195,1],[198,1]],[[62,26],[119,19],[176,3],[184,1],[187,2],[191,1],[193,1],[195,7],[207,1]],[[62,28],[120,17],[177,2],[187,1],[198,6],[207,1]],[[62,29],[120,17],[178,2],[196,1],[199,6]],[[63,28],[121,16],[182,3],[200,2],[204,1]],[[64,26],[121,16],[187,1],[205,1],[212,1]],[[64,25],[121,17],[195,1],[201,1]],[[65,24],[121,17],[143,1],[194,4],[201,1]],[[65,23],[120,18],[142,2],[191,6],[201,2]],[[66,22],[120,17],[140,4],[190,8],[201,2]],[[68,20],[120,16],[140,3],[189,15],[223,1]],[[69,19],[120,15],[140,3],[188,17]],[[69,18],[121,13],[140,3],[185,21],[215,1]],[[69,17],[121,14],[140,2],[184,23]],[[68,15],[122,13],[140,2],[183,24]],[[68,14],[122,11],[183,25]],[[68,14],[122,11],[184,24]],[[68,14],[123,9],[184,24]],[[68,13],[123,9],[184,24]],[[68,12],[124,7],[185,7],[196,12]],[[68,11],[124,5],[184,6],[197,1],[199,8]],[[67,10],[199,8]],[[67,10],[200,6]],[[67,9],[203,1],[222,2]],[[66,8],[222,1]],[[66,6],[203,2],[220,1]],[[67,5],[219,1]],[[66,6],[217,2]],[[65,6]],[[65,6]],[[65,5]],[[66,3]],[[67,1],[69,1]],[[67,4]]]};
  (function buildMap() {
    const host = document.getElementById("worldmap");
    if (!host) return;
    const { step, lat0, cols, rows } = LAND;
    const R = 0.34; // dot radius in grid units
    let dots = "";
    rows.forEach((runs, r) => runs.forEach(([c0, n]) => {
      for (let c = c0; c < c0 + n; c++) dots += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r="${R}"/>`;
    }));
    const px = (lon) => (lon + 180) / step, py = (lat) => (lat0 - lat) / step + 0.5;
    // Illustrative monitored regions (replace with real client / SOC locations).
    const pins = [[-122.4,37.8],[-104.9,39.7],[-79.4,43.7],[-46.6,-23.5],[-0.1,51.5],[8.7,50.1],[55.3,25.2],[77.6,13],[103.8,1.35],[121.5,31.2],[151.2,-33.9]];
    const pinSvg = pins.map(([lon, lat], i) => `
      <g class="pin" style="--d:${i}" transform="translate(${px(lon).toFixed(2)} ${py(lat).toFixed(2)})">
        <ellipse class="pin-shadow" rx="1.1" ry=".35"/>
        <g class="pin-drop">
          <path class="pin-body" d="M0 0 C-.9 -1.3 -2.3 -2.6 -2.3 -4.1 A2.3 2.3 0 1 1 2.3 -4.1 C2.3 -2.6 .9 -1.3 0 0Z"/>
          <circle class="pin-eye" cy="-4.1" r=".85"/>
        </g>
      </g>`).join("");
    host.innerHTML = `<svg viewBox="0 -5 ${cols} ${rows.length + 5}" preserveAspectRatio="xMidYMid meet"><g class="dots">${dots}</g><g class="pins">${pinSvg}</g></svg>`;
  })();

  /* ---------- Contact form (front-end only; wire to your backend / form service) ---------- */
  (function contactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((el) => {
        const bad = !el.value.trim() || (el.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
        el.closest(".field").classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) { status.textContent = "Please complete the highlighted fields."; status.dataset.state = "error"; return; }
      status.textContent = "Thanks — your request is in. A Beorgan analyst will reach out shortly.";
      status.dataset.state = "ok";
      form.reset();
    });
    form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("invalid"));
  })();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Draw wires between nodes ---------- */
  function drawWires() {
    document.querySelectorAll(".service-chapter").forEach((sec, i) => {
      const c = chapters[i];
      const canvas = sec.querySelector(".canvas");
      const nodes = [...canvas.querySelectorAll(".node")];
      const pt = (n, side) => ({
        x: n.offsetLeft + (side === "right" ? n.offsetWidth : side === "left" ? 0 : n.offsetWidth / 2),
        y: n.offsetTop + (side === "bottom" ? n.offsetHeight : side === "top" ? 0 : n.offsetHeight / 2),
      });
      const d = c.edges.map(({ from, to, out = "right", in: inp = "left" }) => {
        const a = pt(nodes[from], out), b = pt(nodes[to], inp), mx = (a.x + b.x) / 2;
        return `M${a.x} ${a.y} C${mx} ${a.y},${mx} ${b.y},${b.x} ${b.y}`;
      }).join(" ");
      canvas.querySelectorAll(".connections path").forEach((p) => p.setAttribute("d", d));
    });
  }
  drawWires();

  /* ---------- Motion ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap) return; // .simple layout stays: everything readable in order

  gsap.registerPlugin(ScrollTrigger);

  // Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
  const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, syncTouch: false, autoRaf: false });
  window.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: id === "#top" ? 0 : -20 });
  }));

  const root = document.getElementById("hero");
  root.classList.remove("simple");
  drawWires();

  // Intro entrance
  gsap.from(".intro > *", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.09, ease: "power3.out", delay: 0.15 });
  gsap.from(".site-nav", { y: -20, autoAlpha: 0, duration: 0.8, ease: "power2.out" });
  document.querySelectorAll("[data-count]").forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.count, duration: 1.8, delay: 0.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) });
  });

  const INTRO = 1, CHAPTER = 5, FINALE_OFFSET = 4.2, FINALE_HOLD = 0.8;
  const count = chapters.length;
  const finaleAt = INTRO + (count - 1) * CHAPTER + FINALE_OFFSET;
  const viewport = root.querySelector(".viewport");
  const scene = root.querySelector(".scene");
  const panels = [...root.querySelectorAll(".flow-panel")];
  const copies = [...root.querySelectorAll(".flow-copy")];
  const stages = [...root.querySelectorAll(".stage")];
  const navBtns = [...navHost.querySelectorAll("button")];
  const mid = (count - 1) / 2, midIndex = Math.round(mid);

  let layout, panelFit, stageY;
  function fit() {
    const w = root.clientWidth, h = viewport.clientHeight;
    layout = w <= 900 ? "phone" : "desktop";
    root.dataset.layout = layout;
    if (layout === "phone") {
      panelFit = Math.max(0.3, Math.min((w * 0.9) / 800, 0.6));
      stageY = 0.68;
    } else {
      panelFit = w < 1100 ? 0.65 : 0.85;
      stageY = 0.47;
    }
    root.style.setProperty("--stage-y", `${stageY * 100}%`);
  }

  let tl;
  const stageAt = (left, top) => ({
    x: (_, el) => scene.clientWidth * left - el.offsetLeft,
    y: (_, el) => scene.clientHeight * top - el.offsetTop,
  });

  function build() {
    fit();
    const desk = layout === "desktop";

    gsap.set(stages, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
    gsap.set(panels, { xPercent: -50, yPercent: -50, transformPerspective: 1500, transformOrigin: "50% 50%" });
    // Fanned 3D deck at rest
    panels.forEach((p, i) => gsap.set(p, {
      x: desk ? 120 + (i - mid) * (scene.clientWidth < 1100 ? 120 : 210) : (i - mid) * 30,
      y: desk ? 35 + (i === midIndex ? -10 : 35) : i === midIndex ? -6 : 10,
      z: -i * 100, rotationY: -32, rotationX: 12, rotationZ: -3,
      scale: desk ? (scene.clientWidth < 1100 ? 0.5 : 0.64) : panelFit * 0.8,
      autoAlpha: i === 0 ? 1 : 0.9, zIndex: count - i,
    }));
    // Keep the deck inside the viewport
    for (let pass = 0; pass < 3; pass++) {
      const over = panels[count - 1].getBoundingClientRect().right - viewport.getBoundingClientRect().right + (desk ? 40 : 12);
      if (over <= 1) break;
      panels.forEach((p, i) => gsap.set(p, { x: `-=${(over * i) / (count - 1)}` }));
    }
    gsap.set(copies, { autoAlpha: 0, y: 20 });
    gsap.set(".flow-finale", { autoAlpha: 0, y: 30 });
    // Chapter tabs + disclaimer only appear once the intro has left, so they never collide with it.
    gsap.set(".chapter-nav,.demo-label", { autoAlpha: 0, y: 12 });

    tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: root.querySelector(".experience-section"),
        start: "top top",
        end: () => `+=${Math.min(viewport.clientHeight * 1.35, 1350) * count}`,
        pin: viewport,
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
      onUpdate() {
        const t = this.time();
        const active = t < INTRO - 0.3 || t >= finaleAt ? -1 : Math.min(count - 1, Math.max(0, Math.floor((t - INTRO) / CHAPTER)));
        navBtns.forEach((b, i) => {
          b.classList.toggle("active", i === active);
          i === active ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current");
        });
        copies.forEach((c, i) => c.setAttribute("aria-hidden", String(i !== active)));
      },
    });

    tl.to(".intro", { autoAlpha: 0, y: -40, duration: 0.65 }, 0)
      .to(".chapter-nav,.demo-label", { autoAlpha: 1, y: 0, duration: 0.4 }, 0.45)
      .to(stages, { ...stageAt(desk ? 0.67 : 0.5, stageY), duration: 1 }, 0);

    chapters.forEach((c, i) => {
      const t = INTRO + i * CHAPTER;
      tl.addLabel(`flow-${i}`, t + 0.6);
      panels.forEach((p, j) => tl.to(p, {
        x: j === i ? 0 : j < i ? -580 : 530,
        y: j === i ? 0 : 40,
        z: j === i ? 50 : -500,
        rotationY: j === i ? -8 : j < i ? 35 : -35,
        rotationX: j === i ? 5 : 12,
        rotationZ: 0,
        scale: () => (j === i ? panelFit : panelFit * 0.74),
        autoAlpha: j === i ? 1 : 0,
        zIndex: j === i ? 10 : 1,
        duration: 1,
      }, t - 0.7));
      tl.to(copies[i], { autoAlpha: 1, y: 0, duration: 0.55 }, t);
      const items = copies[i].querySelectorAll("li");
      gsap.set(items, { opacity: 0.35 });

      tl.fromTo(panels[i].querySelector(".signal"), { strokeDashoffset: 0 }, { strokeDashoffset: -290, duration: 3.4, ease: "none", immediateRender: false }, t + 0.3);
      c.steps.forEach((_, j) => {
        const at = t + 0.4 + j * 0.9;
        const faces = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-face`);
        const glows = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-glow`);
        tl.to(faces, { z: 45, y: -8, scale: 1.05, duration: 0.28 }, at)
          .to(glows, { opacity: 1, duration: 0.28 }, at)
          .to(faces, { z: 0, y: 0, scale: 1, duration: 0.25 }, at + 0.45)
          .to(glows, { opacity: 0, duration: 0.25 }, at + 0.45);
        if (items[j]) tl.to(items[j], { opacity: 1, duration: 0.25 }, at);
      });
      tl.to(copies[i], { autoAlpha: 0, y: -20, duration: 0.4 }, t + 3.8);
    });

    tl.to(stages, { ...stageAt(0.5, 0.48), duration: 1.1 }, finaleAt)
      .to(".chapter-nav,.scroll-hint", { autoAlpha: 0, duration: 0.5 }, finaleAt);
    panels.forEach((p, i) => tl.to(p, {
      x: () => (i - mid) * Math.min(320, scene.clientWidth * 0.25),
      y: i === midIndex ? 145 : -95,
      z: -200,
      scale: () => (layout === "desktop" ? 0.57 : panelFit * 0.8),
      rotationY: (i - mid) * -12, rotationX: 5, rotationZ: (i - mid) * 2,
      autoAlpha: 0.16, duration: 1.1,
    }, finaleAt));
    tl.to(".flow-finale", { autoAlpha: 1, y: 0, duration: 0.85 }, finaleAt + 0.55).to({}, { duration: FINALE_HOLD });
  }
  build();

  // Chapter nav jumps to that chapter's label
  navBtns.forEach((b) => b.addEventListener("click", () => {
    const st = tl.scrollTrigger;
    const time = tl.labels[`flow-${b.dataset.go}`];
    lenis.scrollTo(st.start + (time / tl.duration()) * (st.end - st.start));
  }));

  // Rebuild on width change (keeps poses correct after rotate/resize)
  let lastW = root.clientWidth, rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (Math.abs(root.clientWidth - lastW) < 2) return;
      lastW = root.clientWidth;
      const prog = tl.progress();
      tl.scrollTrigger.kill(); tl.kill();
      gsap.set([...panels, ...stages, ...copies, ".intro", ".flow-finale", ".chapter-nav", ".demo-label", ".scroll-hint"], { clearProps: "all" });
      drawWires();
      build();
      ScrollTrigger.refresh();
      tl.progress(prog);
    }, 150);
  });

  /* ---------- Services: reveal + stacking compression ---------- */
  gsap.from(".svc-head > *", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".svc-head", start: "top 80%" } });
  const rows = gsap.utils.toArray(".svc");
  rows.forEach((row, i) => {
    // heading slides up out of its mask as the row enters
    gsap.from(row.querySelector(".svc-name span"), { yPercent: 110, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 85%" } });
    gsap.from(row.querySelectorAll(".svc-stat, .svc-desc, .svc-caps li"), { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: "power2.out", scrollTrigger: { trigger: row, start: "top 70%" } });
    const next = rows[i + 1];
    if (!next) return;
    // as the next row slides over, this row's body fades & sinks behind its sticky bar
    gsap.to(row.querySelector(".svc-body"), {
      autoAlpha: 0, scale: 0.96, y: -30, transformOrigin: "50% 0%", ease: "none",
      scrollTrigger: { trigger: next, start: "top 85%", end: () => `top ${parseFloat(getComputedStyle(next).top) + 40}px`, scrub: true, invalidateOnRefresh: true },
    });
  });

  /* ---------- About animations ---------- */
  gsap.from(".about-hero > *", { y: 36, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".about-hero", start: "top 80%" } });
  gsap.utils.toArray(".tile").forEach((t, i) => {
    gsap.fromTo(t, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, delay: i * 0.12, ease: "power4.inOut", scrollTrigger: { trigger: ".about-tiles", start: "top 78%" } });
    const img = t.querySelector("img");
    if (img) gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "bottom top", scrub: true } });
  });
  { const b = document.querySelector(".tile-stat b"), o = { v: 0 };
    gsap.to(o, { v: 24, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: ".tile-dark", start: "top 75%" }, onUpdate: () => (b.textContent = Math.round(o.v) + "/7") }); }
  gsap.from(".about-reach > :not(.worldmap)", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".about-reach", start: "top 80%" } });
  // Map dots sweep in from left to right with scroll, then pins drop in
  gsap.fromTo(".worldmap .dots", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ".worldmap", start: "top 85%", end: "center 55%", scrub: true } });
  gsap.from(".worldmap .pin-drop", { y: -6, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: "back.out(2.4)", scrollTrigger: { trigger: ".worldmap", start: "center 70%" } });

  /* ---------- Contact + footer animations ---------- */
  gsap.from(".contact-info > *", { y: 36, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".contact", start: "top 75%" } });
  gsap.from(".contact-form", { y: 60, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });
  gsap.from(".footer-top > *", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".site-footer", start: "top 85%" } });
  ScrollTrigger.create({ trigger: ".site-footer", start: "top 60px", end: "bottom top", toggleClass: { targets: ".site-nav", className: "on-dark" } });
  gsap.from(".footer-word span", { yPercent: 100, ease: "none", scrollTrigger: { trigger: ".footer-word", start: "top bottom", end: "bottom bottom", scrub: true } });

  document.fonts.ready.then(() => { drawWires(); ScrollTrigger.refresh(); });
})();
