/* =========================================================
   AED 안내 로봇 관리자 앱 - 라우터 & 화면 렌더링
   순수 JS. 의존성 없음.
   ========================================================= */
(function () {
  "use strict";
  const DB = window.DB;

  /* ---------- SVG 아이콘 ---------- */
  const I = {
    map: '<path d="M9 3L3 6v15l6-3 6 3 6-3V3l-6 3-6-3z"/><path d="M9 3v15M15 6v15"/>',
    siren: '<path d="M5 22h14"/><path d="M6 22V11a6 6 0 0112 0v11"/><path d="M12 2v3M4.2 5.2l1.5 1.5M19.8 5.2l-1.5 1.5"/>',
    robot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 2v3M15 2v3M12 5v3"/><circle cx="9" cy="14" r="1.3"/><circle cx="15" cy="14" r="1.3"/><path d="M4 13H2M22 13h-2"/>',
    kit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M12 11v5M9.5 13.5h5"/>',
    bell: '<path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
    battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    camera: '<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    gamepad: '<path d="M6 11h4M8 9v4"/><circle cx="16" cy="10" r="1"/><circle cx="18" cy="13" r="1"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    location: '<path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L14.7 3.9a2 2 0 00-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    signal: '<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4"/>',
    chip: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    left: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    right: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    shield: '<path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.5-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01"/>',
    display: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    dock: '<path d="M4 20h16M6 20V9l6-4 6 4v11"/><rect x="10" y="13" width="4" height="7"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 00-5.4 5.2L3 18l3 3 6.5-6.3a4 4 0 005.2-5.4l-2.8 2.8-2.3-2.3z"/>',
    refresh: '<path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    zoomin: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8.5v5M8.5 11h5"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>'
  };
  const svg = (p, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||1.9}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

  /* ---------- 상태 ---------- */
  const state = {
    route: "map",
    hallId: DB.halls[0].id,
    kitRobot: "AED-01",
    robotFilter: "전체",
    setSection: "account",
    sim: { running: false, approved: false, progress: 0, timer: null },
    settings: { darkGuide: false, autoDispatch: false, sound: true, geofence: true, pushCritical: true, pushKit: true }
  };

  /* ---------- DOM 헬퍼 ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const view = () => $("#view");
  function toast(msg, ok) {
    const t = document.createElement("div");
    t.className = "toast" + (ok ? " ok" : "");
    t.innerHTML = svg(ok ? I.check : I.bolt) + "<span>" + msg + "</span>";
    $("#toastWrap").appendChild(t);
    setTimeout(() => { t.style.transition = "opacity .3s, transform .3s"; t.style.opacity = "0"; t.style.transform = "translateY(10px)"; setTimeout(() => t.remove(), 300); }, 2400);
  }
  function openModal(html) {
    const root = $("#modalRoot");
    root.innerHTML = `<div class="modal-back" id="mback">${html}</div>`;
    root.querySelector("#mback").addEventListener("click", (e) => { if (e.target.id === "mback") closeModal(); });
    const x = root.querySelector(".x"); if (x) x.addEventListener("click", closeModal);
  }
  function closeModal() { $("#modalRoot").innerHTML = ""; }

  /* ---------- 배터리 헬퍼 ---------- */
  function battClass(p) { return p <= 35 ? "low" : p <= 60 ? "warn" : ""; }
  function stateLabel(s) {
    return ({ idle: ["대기중", "neutral"], dispatch: ["출동중", "dispatch"], charging: ["충전중", "warn"], return: ["복귀중", "neutral"] })[s] || ["대기중", "neutral"];
  }

  /* =========================================================
     내비게이션 / 라우팅
     ========================================================= */
  const ROUTES = [
    { id: "map", label: "실내 지도", icon: I.map, title: "실내 지도 관제", sub: "로봇 위치 · 충전 · 응급 발생 현황" },
    { id: "emergency", label: "응급 출동", icon: I.siren, title: "응급 출동 관제", sub: "심정지 감지 · 출동 승인 및 제어", badge: 1 },
    { id: "robot", label: "로봇 점검", icon: I.robot, title: "로봇 점검", sub: "6대 로봇 시스템 상태 점검" },
    { id: "kit", label: "AED 키트 점검", icon: I.kit, title: "AED 키트 점검 관리", sub: "패드 · 배터리 · CPR 장갑 재고 관리" },
    { id: "notif", label: "알림", icon: I.bell, title: "알림", sub: "실시간 이벤트 및 경고", hideNav: false },
    { id: "settings", label: "설정", icon: I.gear, title: "설정", sub: "계정 · 시스템 · 운영 정책", hideNav: false }
  ];

  function renderNav() {
    const unread = DB.notifications.filter(n => !n.read).length;
    const nav = $("#nav");
    let html = '<div class="nav__label">관제</div>';
    ROUTES.slice(0, 4).forEach(r => { html += navLink(r); });
    html += '<div class="nav__label">시스템</div>';
    ROUTES.slice(4).forEach(r => {
      const badge = r.id === "notif" && unread ? `<span class="badge">${unread}</span>` : "";
      html += navLink(r, badge);
    });
    nav.innerHTML = html;
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", (e) => { e.preventDefault(); go(a.dataset.r); }));
  }
  function navLink(r, extra) {
    const active = state.route === r.id ? " active" : "";
    const b = extra || (r.badge ? `<span class="badge">${r.badge}</span>` : "");
    return `<a href="#${r.id}" data-r="${r.id}" class="${active.trim()}" title="${r.label}"><span class="ico">${svg(r.icon)}</span><span class="lbl-t">${r.label}</span>${b}</a>`;
  }

  function go(id) {
    state.route = id;
    const r = ROUTES.find(x => x.id === id) || ROUTES[0];
    $("#headerTitle").innerHTML = `<h1>${r.title}</h1>`;
    renderNav();
    const map = { map: renderMap, emergency: renderEmergency, robot: renderRobot, kit: renderKit, notif: renderNotif, settings: renderSettings };
    (map[id] || renderMap)();
    view().scrollTop = 0;
    const v = view(); v.classList.remove("view-enter"); void v.offsetWidth; v.classList.add("view-enter");
  }

  /* =========================================================
     1. 실내 지도 화면
     ========================================================= */
  function renderMap() {
    const hall = DB.halls.find(h => h.id === state.hallId);
    const [slbl, scls] = stateLabel(hall.status);
    const options = DB.halls.map(h => `<option value="${h.id}" ${h.id === state.hallId ? "selected" : ""}>${h.name} · ${h.robot}</option>`).join("");

    view().innerHTML = `
      <div class="map-toolbar">
        <select class="select" id="hallSel">${options}</select>
      </div>
      <div class="map-layout">
        <div class="map-col">
          <div class="mapwrap">${buildMapSVG(hall)}
            <div class="map-tools">
              <button class="map-tool" id="mapRefresh" title="새로고침">${svg(I.refresh)}</button>
              <button class="map-tool" id="mapZoom" title="확대">${svg(I.zoomin)}</button>
            </div>
          </div>
          <div class="map-legend">
            <div class="lg"><span class="k" style="background:var(--ink)"></span> 로봇 현재 위치</div>
            <div class="lg"><span class="k" style="background:#3b82f6"></span> 충전 도크</div>
            <div class="lg"><span class="k" style="background:var(--ok)"></span> AED 스테이션</div>
            <div class="lg"><span class="k" style="background:var(--accent)"></span> 응급 발생 위치</div>
          </div>
        </div>
        <div class="map-side">
          <div class="card robot-card">
            <div class="hd">
              <div class="r-ava">${svg(I.robot)}</div>
              <div><b>${hall.robot}</b><br /><span>${hall.name}</span></div>
              <div class="grow"></div>
              <span class="pill ${scls}">${slbl}</span>
            </div>
            <div class="metric"><div class="m-l">${svg(I.battery)} 배터리</div><div class="m-v" style="color:${hall.battery<=35?'var(--accent)':hall.battery<=60?'var(--warn)':'var(--ok)'}">${hall.battery}%</div></div>
            <div class="metric-bar"><div class="battbar ${battClass(hall.battery)}"><span style="width:${hall.battery}%"></span></div></div>
            <div class="metric"><div class="m-l">${svg(I.clock)} 도착 예정</div><div class="m-v mono">${hall.emergency ? "1분 12초" : "—"}</div></div>
            <div class="metric"><div class="m-l">${svg(I.location)} 현재 구역</div><div class="m-v">${hall.emergency ? "게이트 24 이동중" : "정위치 대기"}</div></div>
            <div class="metric"><div class="m-l">${svg(I.signal)} 통신 상태</div><div class="m-v" style="color:var(--ok)">양호</div></div>
            <div class="map-actions">
              <button class="btn accent full" id="actDispatch">${svg(I.siren)} 즉시 출동</button>
              <button class="btn dark" id="actCamera">${svg(I.camera)} 카메라</button>
              <button class="btn dark" id="actManual">${svg(I.gamepad)} 수동 제어</button>
              <button class="btn ghost full" id="actReturn">${svg(I.dock)} 충전 도크로 복귀</button>
            </div>
          </div>
        </div>
      </div>`;

    $("#hallSel").addEventListener("change", (e) => { state.hallId = e.target.value; renderMap(); });
    $("#mapRefresh").addEventListener("click", () => { animateRobot(hall); toast("실시간 위치를 갱신했습니다"); });
    $("#mapZoom").addEventListener("click", () => openMapZoom(hall));
    $("#actDispatch").addEventListener("click", () => {
      if (hall.emergency) animateDispatch(hall, () => { go("emergency"); startSim(); });
      else { go("emergency"); startSim(); }
    });
    $("#actReturn").addEventListener("click", () => animateReturn(hall));
    $("#actCamera").addEventListener("click", () => openCamera(hall.robot));
    $("#actManual").addEventListener("click", () => openManual(hall.robot));
    setTimeout(() => animateRobot(hall), 200);
  }

  function buildMapSVG(hall) {
    const e = hall.emergency;
    // 게이트 블록 배치
    let gates = "";
    const topY = 70, botY = 470, gw = 120, gap = 20;
    for (let i = 0; i < 6; i++) {
      const gx = 90 + i * (gw + gap);
      gates += `<g><rect x="${gx}" y="${topY}" width="${gw}" height="90" rx="10" fill="#eef0f3" stroke="#e2e4e9"/><text x="${gx + gw / 2}" y="${topY + 52}" text-anchor="middle" font-size="15" font-weight="700" fill="#9aa0a8">G${i * 2 + 20}</text></g>`;
      gates += `<g><rect x="${gx}" y="${botY}" width="${gw}" height="90" rx="10" fill="#eef0f3" stroke="#e2e4e9"/><text x="${gx + gw / 2}" y="${botY + 52}" text-anchor="middle" font-size="15" font-weight="700" fill="#9aa0a8">G${i * 2 + 21}</text></g>`;
    }
    // AED 스테이션 (고정 설치 위치)
    const stations = [{ x: 300, y: 200 }, { x: 700, y: 200 }, { x: 500, y: 440 }];
    const aed = stations.map(s => `<g transform="translate(${s.x},${s.y})"><rect x="-15" y="-15" width="30" height="30" rx="9" fill="#e9f7ee" stroke="var(--ok)" stroke-width="2"/><path d="M-6 0h12M0 -6v12" stroke="var(--ok)" stroke-width="2.6" stroke-linecap="round"/></g>`).join("");
    // 경로 (도크 -> 로봇 -> 응급)
    let path = "";
    if (e) path = `<path d="M${hall.dock.x} ${hall.dock.y} L${hall.robotPos.x} ${hall.robotPos.y} L${e.x} ${e.y}" stroke="var(--accent)" stroke-width="3" stroke-dasharray="9 7" fill="none" opacity=".55"/>`;

    return `<svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet">
      <rect width="1000" height="640" fill="#fafafb"/>
      <!-- 중앙 통로 -->
      <rect x="60" y="200" width="880" height="240" rx="14" fill="#f2f3f6"/>
      <text x="500" y="345" text-anchor="middle" font-size="16" font-weight="700" fill="#c4c8ce" letter-spacing="3">CONCOURSE · 중앙 통로</text>
      ${gates}
      <!-- AED 스테이션 -->
      ${aed}
      ${path}
      <!-- 충전 도크 -->
      <g>
        <rect x="${hall.dock.x - 26}" y="${hall.dock.y - 26}" width="52" height="52" rx="13" fill="#eaf1ff" stroke="#3b82f6" stroke-width="2"/>
        <path d="M${hall.dock.x - 4} ${hall.dock.y - 10} l-8 12 h8 l-2 10 l10 -14 h-8 z" fill="#3b82f6"/>
      </g>
      <!-- 응급 마커 -->
      ${e ? `<g>
        <circle cx="${e.x}" cy="${e.y}" r="18" fill="var(--accent)" opacity=".2" class="pulse-ring"/>
        <circle cx="${e.x}" cy="${e.y}" r="16" fill="var(--accent)"/>
        <g transform="translate(${e.x - 8},${e.y - 8})" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></g>
        <rect x="${e.x - 62}" y="${e.y - 52}" width="124" height="26" rx="8" fill="var(--ink)"/>
        <text x="${e.x}" y="${e.y - 34}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">⚠ ${e.type}</text>
      </g>` : ""}
      <!-- 로봇 마커 -->
      <g id="robotMarker" class="robot-marker" transform="translate(${hall.robotPos.x},${hall.robotPos.y})">
        <circle r="30" fill="var(--ink)" opacity=".08"/>
        <circle r="22" fill="var(--ink)"/>
        <g transform="translate(-11,-11)" stroke="#fff" stroke-width="1.8" fill="none">
          <rect x="2" y="6" width="18" height="13" rx="3"/><path d="M8 2v3M14 2v3M11 5v1"/><circle cx="8" cy="13" r="1.2" fill="#fff"/><circle cx="14" cy="13" r="1.2" fill="#fff"/>
        </g>
      </g>
    </svg>`;
  }

  // 로봇 마커 자동 이동 애니메이션 — 응급 현장까지 끝까지 이동
  function animateRobot(hall) {
    const m = document.getElementById("robotMarker");
    if (!m || !hall.emergency || state._markerBusy) return;
    const from = hall.robotPos, to = hall.emergency;
    const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    let t = 0;
    const step = () => {
      const el = document.getElementById("robotMarker");
      if (!el) return; // 화면 이탈 → 정지
      t += 0.002;
      const e = ease(Math.min(t, 1));
      const x = from.x + (to.x - from.x) * e;
      const y = from.y + (to.y - from.y) * e;
      el.setAttribute("transform", `translate(${x},${y})`);
      if (t < 1) requestAnimationFrame(step);
    };
    step();
  }

  // 충전 도크로 복귀 모션 — 지도 로봇 마커가 도크까지 이동
  function animateReturn(hall) {
    const m = document.getElementById("robotMarker");
    if (!m) return;
    const from = { x: hall.robotPos.x, y: hall.robotPos.y };
    const to = { x: hall.dock.x, y: hall.dock.y };
    if (Math.hypot(to.x - from.x, to.y - from.y) < 4) { toast(hall.robot + " 이미 충전 도크에 있습니다"); return; }
    state._markerBusy = true;
    toast(hall.robot + " 충전 도크로 복귀를 시작합니다", true);

    // 복귀 경로 표시 (마커 뒤에 점선)
    const NS = "http://www.w3.org/2000/svg";
    const svgEl = m.ownerSVGElement;
    let path = null;
    if (svgEl) {
      path = document.createElementNS(NS, "line");
      path.setAttribute("x1", from.x); path.setAttribute("y1", from.y);
      path.setAttribute("x2", to.x); path.setAttribute("y2", to.y);
      path.setAttribute("stroke", "#3b82f6"); path.setAttribute("stroke-width", "3");
      path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-dasharray", "9 7"); path.setAttribute("opacity", ".6");
      svgEl.insertBefore(path, m);
    }

    const DUR = 2600;
    let t0 = null;
    const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    function frame(ts) {
      const el = document.getElementById("robotMarker");
      if (!el) { if (path) path.remove(); state._markerBusy = false; return; } // 화면 이탈 → 정지
      if (t0 == null) t0 = ts;
      const p = Math.min((ts - t0) / DUR, 1), e = ease(p);
      const x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e;
      el.setAttribute("transform", `translate(${x},${y})`);
      if (p < 1) { requestAnimationFrame(frame); }
      else { hall.robotPos = { x: to.x, y: to.y }; if (path) path.remove(); state._markerBusy = false; toast(hall.robot + " 충전 도크 복귀 완료 · 충전 시작", true); }
    }
    requestAnimationFrame(frame);
  }

  // 심정지 의심 위치로 출동하는 모션 — 지도 로봇 마커가 응급 지점까지 이동 후 콜백
  function animateDispatch(hall, onDone) {
    const e = hall.emergency;
    const m = document.getElementById("robotMarker");
    if (!m || !e) { if (onDone) onDone(); return; }
    const from = markerPos(m, hall.robotPos);
    const to = { x: e.x, y: e.y };
    state._markerBusy = true;
    toast("현장으로 출동합니다 · " + (e.type || "심정지 의심"), true);

    // 출동 경로 표시 (마커 뒤에 레드 점선 · 흐름 애니메이션)
    const NS = "http://www.w3.org/2000/svg";
    const svgEl = m.ownerSVGElement;
    let path = null;
    if (svgEl) {
      path = document.createElementNS(NS, "line");
      path.setAttribute("x1", from.x); path.setAttribute("y1", from.y);
      path.setAttribute("x2", to.x); path.setAttribute("y2", to.y);
      path.setAttribute("stroke", "var(--accent)"); path.setAttribute("stroke-width", "4");
      path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-dasharray", "2 14"); path.setAttribute("opacity", ".85");
      const anim = document.createElementNS(NS, "animate");
      anim.setAttribute("attributeName", "stroke-dashoffset"); anim.setAttribute("from", "0"); anim.setAttribute("to", "-16"); anim.setAttribute("dur", "0.5s"); anim.setAttribute("repeatCount", "indefinite");
      path.appendChild(anim);
      svgEl.insertBefore(path, m);
    }

    const DUR = 2300;
    let t0 = null;
    const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    function frame(ts) {
      const el = document.getElementById("robotMarker");
      if (!el) { if (path) path.remove(); state._markerBusy = false; return; } // 화면 이탈 → 정지
      if (t0 == null) t0 = ts;
      const p = Math.min((ts - t0) / DUR, 1), eP = ease(p);
      const x = from.x + (to.x - from.x) * eP, y = from.y + (to.y - from.y) * eP;
      el.setAttribute("transform", `translate(${x},${y})`);
      if (p < 1) { requestAnimationFrame(frame); }
      else { if (path) path.remove(); state._markerBusy = false; toast("현장 도착 · " + hall.robot, true); if (onDone) onDone(); }
    }
    requestAnimationFrame(frame);
  }

  // 마커의 현재 transform 위치를 파싱 (없으면 fallback)
  function markerPos(m, fb) {
    const mm = /translate\(\s*([-\d.]+)[ ,]+([-\d.]+)/.exec(m.getAttribute("transform") || "");
    return mm ? { x: +mm[1], y: +mm[2] } : { x: fb.x, y: fb.y };
  }

  /* ---------- 확대: 로봇 실시간 위치 추적 모달 ---------- */
  function openMapZoom(hall) {
    const e = hall.emergency;
    let dest = null, destName = "", curLoc = "", statusText = "", statusCls = "neutral", eta = "—", speed = "0 m/s", bubble = "정위치 대기중", destKind = "dot";
    if (e) {
      dest = { x: e.x, y: e.y };
      destName = "게이트 24 · " + e.type; curLoc = "중앙 통로 · 게이트 24 방향";
      statusText = "출동 이동중"; statusCls = "danger"; eta = "1분 12초"; speed = "1.4 m/s";
      bubble = "→ 게이트 24 이동중"; destKind = "cross";
    } else if (hall.status === "return") {
      dest = { x: hall.dock.x, y: hall.dock.y };
      destName = "충전 도크"; curLoc = "출국장 · 도크 복귀 경로";
      statusText = "복귀 이동중"; statusCls = "neutral"; eta = "0분 45초"; speed = "1.0 m/s";
      bubble = "→ 충전 도크 복귀중"; destKind = "dock";
    } else if (hall.status === "charging") {
      destName = "충전 도크 (도착)"; curLoc = "충전 도크";
      statusText = "충전중"; statusCls = "warn"; bubble = "충전중 · 정위치";
    } else {
      destName = "현재 정위치"; curLoc = "출국장 정위치";
      statusText = "정위치 대기"; statusCls = "neutral"; bubble = "정위치 대기중";
    }
    const distM = dest ? Math.round(Math.hypot(dest.x - hall.robotPos.x, dest.y - hall.robotPos.y) * 0.6) : 0;
    const battColor = hall.battery <= 35 ? "var(--accent)" : hall.battery <= 60 ? "var(--warn)" : "var(--ok)";

    const progressBlock = dest
      ? `<div class="track-prog">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <span style="font-size:12.5px;font-weight:700;color:var(--gray-600)">이동 진행률</span>
            <span class="mono" id="trkPct" style="font-weight:800">0%</span>
          </div>
          <div class="progress-track"><span id="trkBar" style="width:0%"></span></div>
        </div>`
      : `<div class="track-note">${hall.status === "charging" ? "충전 도크에서 충전 중입니다." : "현재 정위치에서 대기 중입니다."}</div>`;

    openModal(`<div class="modal" style="max-width:980px">
      <div class="modal__head"><b>${svg(I.location)} ${hall.robot} · 실시간 위치 추적</b><button class="x">${svg(I.x)}</button></div>
      <div class="modal__body">
        <div class="track-layout">
          <div class="track-map">${buildTrackSVG(hall, dest, { bubble: bubble, destKind: destKind })}</div>
          <div class="track-panel">
            <div class="track-status ${statusCls}"><span class="tk-dot"></span>${statusText}</div>
            <div class="track-route">
              <div class="tr-node"><span class="tr-ico from">${svg(I.robot)}</span><div><b>현재 위치</b><span>${curLoc}</span></div></div>
              <div class="tr-line"></div>
              <div class="tr-node"><span class="tr-ico to">${svg(I.location)}</span><div><b>목적지</b><span>${destName}</span></div></div>
            </div>
            <div class="track-metrics">
              <div class="tk-m"><span>남은 거리</span><b id="trkRem" class="mono">${dest ? distM + " m" : "—"}</b></div>
              <div class="tk-m"><span>예상 도착</span><b class="mono">${eta}</b></div>
              <div class="tk-m"><span>이동 속도</span><b class="mono">${speed}</b></div>
              <div class="tk-m"><span>배터리</span><b class="mono" style="color:${battColor}">${hall.battery}%</b></div>
            </div>
            ${progressBlock}
          </div>
        </div>
      </div>
    </div>`);
    if (dest) trackAnim(hall, dest, distM);
  }

  function trackBubble(text) {
    const w = Math.max(120, text.length * 15 + 34);
    return `<g>
      <rect x="${-w / 2}" y="-21" width="${w}" height="30" rx="15" fill="var(--ink)"/>
      <path d="M-7 8 H7 L0 17 Z" fill="var(--ink)"/>
      <text x="0" y="-3" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="13.5" font-weight="700">${text}</text>
    </g>`;
  }

  function buildTrackSVG(hall, dest, ctx) {
    // ---- 그리기 헬퍼 ----
    const plane = (cx, cy, d) => `<g transform="translate(${cx},${cy})" fill="#e7eaef" stroke="#d3d7de" stroke-width="1.4" stroke-linejoin="round">
      <path d="M0 ${-30 * d} C4 ${-30 * d} 6 ${-22 * d} 6 ${-12 * d} L6 ${-2 * d} L23 ${9 * d} L23 ${15 * d} L6 ${9 * d} L6 ${19 * d} L11 ${25 * d} L11 ${29 * d} L0 ${26 * d} L-11 ${29 * d} L-11 ${25 * d} L-6 ${19 * d} L-6 ${9 * d} L-23 ${15 * d} L-23 ${9 * d} L-6 ${-2 * d} L-6 ${-12 * d} C-6 ${-22 * d} -4 ${-30 * d} 0 ${-30 * d} Z"/>
    </g>`;
    const fac = (x, y, w, label, dot) => `<g>
      <rect x="${x}" y="${y}" width="${w}" height="30" rx="8" fill="#f1f2f5" stroke="#e2e4e9"/>
      <circle cx="${x + 14}" cy="${y + 15}" r="4.5" fill="${dot}"/>
      <text x="${x + 26}" y="${y + 19}" font-size="12.5" font-weight="700" fill="#868c95">${label}</text>
    </g>`;
    const seats = (x, y, cols) => {
      let s = "";
      for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) s += `<rect x="${x + c * 18}" y="${y + r * 15}" width="13" height="10" rx="3" fill="#dcdfe6"/>`;
      return `<g>${s}</g>`;
    };
    const escal = (x, y) => `<g>
      <rect x="${x}" y="${y}" width="46" height="30" rx="6" fill="#e8eaef" stroke="#d3d7de"/>
      <path d="M${x + 10} ${y + 22} l7 -7 l7 7 M${x + 24} ${y + 22} l7 -7 l7 7" fill="none" stroke="#a7adb7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
    const plant = (x, y) => `<g><circle cx="${x - 6}" cy="${y + 3}" r="7" fill="#c3e3cd"/><circle cx="${x + 6}" cy="${y + 3}" r="7" fill="#d7eede"/><circle cx="${x}" cy="${y - 3}" r="8" fill="#b6dcc1"/></g>`;
    const aedStation = (x, y) => `<g transform="translate(${x},${y})"><rect x="-15" y="-15" width="30" height="30" rx="9" fill="#e9f7ee" stroke="var(--ok)" stroke-width="2"/><path d="M-6 0h12M0 -6v12" stroke="var(--ok)" stroke-width="2.6" stroke-linecap="round"/></g>`;

    // ---- 게이트(+ 제트브리지 + 항공기) ----
    const gw = 120, gap = 20;
    let gates = "";
    for (let i = 0; i < 6; i++) {
      const gx = 90 + i * (gw + gap), cx = gx + gw / 2;
      // 상단: 항공기(위) → 브리지 → 게이트
      gates += plane(cx, 42, 1);
      gates += `<rect x="${cx - 8}" y="66" width="16" height="20" fill="#dfe3e9"/>`;
      gates += `<g><rect x="${gx}" y="86" width="${gw}" height="80" rx="10" fill="#eef0f3" stroke="#e2e4e9"/><text x="${cx}" y="132" text-anchor="middle" font-size="15" font-weight="700" fill="#9aa0a8">G${i * 2 + 20}</text></g>`;
      // 하단: 게이트 → 브리지 → 항공기(아래)
      gates += `<g><rect x="${gx}" y="474" width="${gw}" height="80" rx="10" fill="#eef0f3" stroke="#e2e4e9"/><text x="${cx}" y="520" text-anchor="middle" font-size="15" font-weight="700" fill="#9aa0a8">G${i * 2 + 21}</text></g>`;
      gates += `<rect x="${cx - 8}" y="554" width="16" height="20" fill="#dfe3e9"/>`;
      gates += plane(cx, 598, -1);
    }

    // ---- 편의시설(상점 등) ----
    const facilities = [
      fac(80, 214, 148, "면세점", "#c084fc"), fac(242, 214, 118, "카페", "#f59e0b"),
      fac(374, 214, 118, "편의점", "#3b82f6"), fac(506, 214, 118, "약국", "#14b8a6"),
      fac(638, 214, 118, "라운지", "#6366f1"), fac(770, 214, 130, "안내데스크", "#64748b"),
      fac(80, 396, 118, "화장실", "#06b6d4"), fac(212, 396, 118, "수유실", "#ec4899"),
      fac(344, 396, 150, "푸드코트", "#f97316"), fac(508, 396, 108, "서점", "#22c55e"),
      fac(630, 396, 118, "환전소", "#eab308"), fac(762, 396, 138, "의무실", "#0ea5e9")
    ].join("");

    // ---- 좌석 · 에스컬레이터 · 화분 · AED ----
    const seating = [seats(120, 300, 4), seats(720, 300, 4), seats(150, 340, 3), seats(760, 340, 3)].join("");
    const escalators = escal(360, 312) + escal(600, 312);
    const plants = plant(90, 300) + plant(910, 300) + plant(478, 258) + plant(478, 360);
    const aed = aedStation(255, 330) + aedStation(755, 330) + aedStation(500, 300);

    // ---- 경로 / 목적지 핀 ----
    let route = "", pin = "";
    if (dest) {
      route = `<line x1="${hall.robotPos.x}" y1="${hall.robotPos.y}" x2="${dest.x}" y2="${dest.y}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 15" opacity=".85"><animate attributeName="stroke-dashoffset" from="0" to="-17" dur="0.55s" repeatCount="indefinite"/></line>`;
      const face = ctx.destKind === "cross"
        ? `<path d="M-6 -38 H6 M0 -44 V-32" stroke="var(--accent)" stroke-width="3.4" stroke-linecap="round"/>`
        : ctx.destKind === "dock"
          ? `<path d="M-4 -34 l-5 8 h5 l-2 7 l7 -10 h-5 z" fill="#3b82f6"/>`
          : `<circle cx="0" cy="-38" r="4.5" fill="var(--ink)"/>`;
      pin = `<g transform="translate(${dest.x},${dest.y})">
        <circle cx="0" cy="0" r="20" fill="var(--accent)" opacity=".2" class="pulse-ring"/>
        <path d="M0 6 C-16 -18 -20 -26 -20 -38 A20 20 0 1 1 20 -38 C20 -26 16 -18 0 6 Z" fill="${ctx.destKind === "dock" ? "#3b82f6" : "var(--ink)"}"/>
        <circle cx="0" cy="-38" r="13" fill="#fff"/>
        ${face}
      </g>`;
    }

    // ---- 귀여운 탑다운 AED 로봇 (로컬 +x가 정면 · 그룹 rotate로 진행 방향을 바라봄) ----
    const robotChar = `
      <ellipse cx="0" cy="3" rx="37" ry="33" fill="rgba(20,20,20,.13)"/>
      <rect x="-13" y="-37" width="26" height="12" rx="6" fill="#3a3535"/>
      <rect x="-13" y="25" width="26" height="12" rx="6" fill="#3a3535"/>
      <path d="M30 -15 Q48 0 30 15 Z" fill="#ff6a4d"/>
      <circle cx="40" cy="0" r="3.4" fill="#ffd23f"><animate attributeName="opacity" values="1;.2;1" dur=".9s" repeatCount="indefinite"/></circle>
      <rect x="-32" y="-31" width="64" height="62" rx="28" fill="var(--accent)"/>
      <rect x="-32" y="-31" width="64" height="62" rx="28" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/>
      <ellipse cx="-7" cy="-15" rx="16" ry="7" fill="#fff" opacity=".2"/>
      <g fill="#fff" opacity=".9" transform="translate(-17,0)"><circle cx="-3.6" cy="-2" r="3.6"/><circle cx="3.6" cy="-2" r="3.6"/><path d="M-6.6 -.3 L0 8 L6.6 -.3 Z"/></g>
      <circle cx="10" cy="-1" r="16" fill="#fff"/>
      <circle cx="6" cy="-3" r="3.5" fill="#2a1210"/>
      <circle cx="16" cy="-3" r="3.5" fill="#2a1210"/>
      <circle cx="7.1" cy="-4.2" r="1.1" fill="#fff"/>
      <circle cx="17.1" cy="-4.2" r="1.1" fill="#fff"/>
      <path d="M6 6 Q11 10.5 16 6" stroke="#2a1210" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    const ang = dest ? Math.round(Math.atan2(dest.y - hall.robotPos.y, dest.x - hall.robotPos.x) * 180 / Math.PI) : 0;

    // 로봇·경로 주변을 확대해서 프레이밍 (전체 1000×640 중 일부만 보여줌 → 줌인)
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const cx = dest ? (hall.robotPos.x + dest.x) / 2 : hall.robotPos.x;
    const cy = dest ? (hall.robotPos.y + dest.y) / 2 : hall.robotPos.y;
    const VW = 560, VH = 410;
    const vx = clamp(cx - VW / 2, 0, 1000 - VW);
    const vy = clamp(cy - VH / 2, 0, 640 - VH);

    return `<svg viewBox="${vx} ${vy} ${VW} ${VH}" preserveAspectRatio="xMidYMid meet">
      <rect width="1000" height="640" fill="#f5f6f8"/>
      <rect x="60" y="206" width="880" height="228" rx="16" fill="#eef0f3"/>
      <path d="M280 206 V434 M500 206 V434 M720 206 V434" stroke="#e4e6ea" stroke-width="2"/>
      <text x="500" y="424" text-anchor="middle" font-size="14" font-weight="700" fill="#cfd3da" letter-spacing="4">CONCOURSE · 중앙 통로</text>
      ${gates}
      ${facilities}
      ${seating}
      ${escalators}
      ${plants}
      ${aed}
      ${route}
      <g>
        <rect x="${hall.dock.x - 26}" y="${hall.dock.y - 26}" width="52" height="52" rx="13" fill="#eaf1ff" stroke="#3b82f6" stroke-width="2"/>
        <path d="M${hall.dock.x - 4} ${hall.dock.y - 10} l-8 12 h8 l-2 10 l10 -14 h-8 z" fill="#3b82f6"/>
      </g>
      ${pin}
      <g id="zoomRobot" transform="translate(${hall.robotPos.x},${hall.robotPos.y}) rotate(${ang})">${robotChar}</g>
      <g id="zoomLabel" transform="translate(${hall.robotPos.x},${hall.robotPos.y - 66})">${trackBubble(ctx.bubble)}</g>
    </svg>`;
  }

  function trackAnim(hall, dest, distM) {
    const from = { x: hall.robotPos.x, y: hall.robotPos.y };
    const ang = Math.round(Math.atan2(dest.y - from.y, dest.x - from.x) * 180 / Math.PI);
    const DUR = 5200;
    let t0 = null;
    const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    function frame(ts) {
      const g = document.getElementById("zoomRobot");
      if (!g) return; // 모달 닫힘 → 정지
      if (t0 == null) t0 = ts;
      let p = (ts - t0) / DUR, bob = 0;
      if (p >= 1) { p = 1; bob = Math.sin(ts / 320) * 2.2; } // 도착 후 살짝 흔들
      const eP = ease(Math.min(p, 1));
      const x = from.x + (dest.x - from.x) * eP;
      const y = from.y + (dest.y - from.y) * eP + bob;
      g.setAttribute("transform", `translate(${x},${y}) rotate(${ang})`);
      const lab = document.getElementById("zoomLabel");
      if (lab) lab.setAttribute("transform", `translate(${x},${y - 66})`);
      const bar = document.getElementById("trkBar"), pct = document.getElementById("trkPct"), rem = document.getElementById("trkRem");
      const prog = Math.round(eP * 100);
      if (bar) bar.style.width = prog + "%";
      if (pct) pct.textContent = prog + "%";
      if (rem) rem.textContent = Math.max(0, Math.round(distM * (1 - eP))) + " m";
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 카메라 모달 ---------- */
  function openCamera(robot, src) {
    openModal(`<div class="modal" style="max-width:720px">
      <div class="modal__head"><b>${svg(I.camera)} ${robot} · 실시간 카메라</b><button class="x">${svg(I.x)}</button></div>
      <div class="modal__body">
        <div class="cam-feed">
          <video class="cam-video" src="${src || "video/cctv.mp4"}" autoplay loop muted playsinline></video>
          <div class="scan"></div>
          <div class="cctv-top"><div class="rec"><span class="d"></span> ● REC · LIVE</div><div class="tag">${robot} · CAM 01</div></div>
        </div>
        <div class="row gap12" style="margin-top:16px">
          <button class="btn accent grow">${svg(I.camera)} 전방 카메라</button>
          <button class="btn ghost grow">야간 모드</button>
        </div>
      </div>
    </div>`);
  }

  /* ---------- 수동 제어 모달 ---------- */
  function openManual(robot) {
    openModal(`<div class="modal" style="max-width:460px">
      <div class="modal__head"><b>${svg(I.gamepad)} ${robot} · 수동 제어</b><button class="x">${svg(I.x)}</button></div>
      <div class="modal__body">
        <p class="muted" style="text-align:center;font-size:13.5px;margin-bottom:14px">방향 버튼으로 로봇을 직접 조종합니다. 중앙 버튼으로 즉시 정지.</p>
        <div class="dpad">
          <div class="empty"></div><button data-d="전진">${svg(I.up)}</button><div class="empty"></div>
          <button data-d="좌회전">${svg(I.left)}</button><button class="stop" data-d="정지">${svg(I.stop)}</button><button data-d="우회전">${svg(I.right)}</button>
          <div class="empty"></div><button data-d="후진">${svg(I.down)}</button><div class="empty"></div>
        </div>
        <div class="row gap12" style="margin-top:18px">
          <button class="btn ghost grow" id="mSpeed">속도: 보통</button>
          <button class="btn accent grow" id="mHorn">${svg(I.siren)} 경광등/사이렌</button>
        </div>
      </div>
    </div>`);
    let fast = false;
    $("#modalRoot").querySelectorAll(".dpad button").forEach(b => b.addEventListener("click", () => toast(robot + " · " + b.dataset.d)));
    $("#mSpeed").addEventListener("click", (e) => { fast = !fast; e.currentTarget.textContent = "속도: " + (fast ? "빠름" : "보통"); });
    $("#mHorn").addEventListener("click", () => toast("경광등 및 사이렌 작동", true));
  }

  /* =========================================================
     2. 응급 출동 화면 + 시뮬레이션
     ========================================================= */
  function renderEmergency() {
    const sim = state.sim;
    const active = sim.running;
    const bannerCls = active ? "active" : "idle";
    view().innerHTML = `
      <div class="emg-banner ${bannerCls}" id="emgBanner">
        <div>
          <h2 id="emgTitle">${active ? "심정지 의심 감지 — 출동 대기" : "현재 응급 상황 없음"}</h2>
          <p id="emgSub">${active ? "제1터미널 · 출국장 2 · 게이트 24 인근 · AED-02" : "심정지 의심 감지 시 이 화면에서 출동을 승인·제어합니다."}</p>
        </div>
        <div class="live" id="emgLive" ${active ? "" : 'style="display:none"'}><span class="d"></span> LIVE</div>
        ${active ? "" : `<button class="btn accent lg" id="simStart" style="margin-left:auto">${svg(I.activity)} 응급 상황 시뮬레이션</button>`}
      </div>

      <div class="emg-grid" id="emgGrid" ${active ? "" : 'style="display:none"'}>
        <div class="card cctv-card e-cctv" style="padding:0;overflow:hidden">
            <div class="cctv">
              <video class="cctv-video" src="video/robot-pov.mp4" autoplay loop muted playsinline></video>
              <div class="cctv-top"><div class="rec"><span class="d"></span> REC · AED-02 로봇 시점</div><div class="tag">제1터미널 · 게이트 24 접근중</div></div>
              <div class="analyze">${svg(I.activity)} 로봇 이동 중 · 현장 접근</div>
            </div>
          </div>

          <div class="card e-detect">
            <div class="card__head"><h3>감지 정보</h3></div>
            <div class="card__body" style="padding-top:6px">
              <div class="detect-item"><div class="di-ico">${svg(I.heart)}</div><div><b>심정지 의심</b><span>낙상 후 8초간 무동작 · 호흡 패턴 이상</span></div><div class="di-v" style="color:var(--accent)">94%</div></div>
              <div class="detect-item"><div class="di-ico">${svg(I.location)}</div><div><b>발생 위치</b><span>제1터미널 · 게이트 24 대기구역</span></div><div class="di-v" style="font-size:13px">42초 경과</div></div>
              <div class="detect-item"><div class="di-ico">${svg(I.robot)}</div><div><b>최근접 로봇</b><span>AED-02 · 배터리 78% · 거리 86m</span></div><div class="di-v">ETA 1:12</div></div>
            </div>
          </div>

          <div class="card e-approve" id="approveCard">
            <div class="card__head"><h3>${sim.approved ? "출동 제어" : "출동 승인"}</h3></div>
            <div class="card__body" id="approveBody"></div>
          </div>

          <div class="e-left-stack">
            <div class="card e-progress">
              <div class="card__body">
                <div class="row" style="justify-content:space-between;margin-bottom:14px"><b style="font-size:15px">출동 진행률</b><span class="mono" id="progPct" style="font-weight:800">${Math.round(sim.progress)}%</span></div>
                <div class="progress-track"><span id="progBar" style="width:${sim.progress}%"></span></div>
                <p class="muted" id="progLabel" style="font-size:12.5px;margin-top:14px">${sim.approved ? "AED-02 게이트 24로 이동중…" : "관리자 승인 대기중"}</p>
              </div>
            </div>
            <div class="card emg-timeline">
              <div class="card__head"><h3>대응 타임라인</h3></div>
              <div class="card__body" id="timeline"></div>
            </div>
          </div>
      </div>
      ${active ? "" : dispatchHistoryCard()}`;

    if (!active) { $("#simStart") && $("#simStart").addEventListener("click", startSim); return; }
    renderApproveBody();
    renderTimeline();
    const cam = view().querySelector(".cctv-video");
    if (cam) { cam.muted = true; const tryPlay = () => cam.play().catch(() => {}); tryPlay(); cam.addEventListener("canplay", tryPlay, { once: true }); }
  }

  function dispatchHistoryCard() {
    const meta = {
      "완료": { pill: "ok", ico: "crit" },
      "반려": { pill: "neutral", ico: "muted" },
      "훈련": { pill: "neutral", ico: "muted" }
    };
    const rows = DB.dispatchHistory.map(h => {
      const m = meta[h.status] || meta["훈련"];
      return `<div class="dsp-row">
        <div class="dsp-main"><b>${h.type}</b><span>${h.loc}</span></div>
        <div class="dsp-info"><div class="dsp-when mono">${h.date} ${h.time}</div><div class="dsp-sub">${h.robot} · 대응 ${h.eta}</div></div>
        <span class="pill ${m.pill}">${h.status}</span>
      </div>`;
    }).join("");
    return `<div class="card dsp-card" style="margin-top:var(--gap)">
      <div class="card__head">
        <div><h3>최근 출동 기록</h3><div class="sub">최근 ${DB.dispatchHistory.length}건 · 출동 승인 및 대응 이력</div></div>
        <span class="pill neutral" style="margin-left:auto">이번 주 ${DB.dispatchHistory.length}건</span>
      </div>
      <div class="dsp-list">${rows}</div>
    </div>`;
  }

  function renderApproveBody() {
    const el = $("#approveBody"); if (!el) return;
    if (!state.sim.approved) {
      el.innerHTML = `<div class="approve-box">
        <button class="btn accent" id="apY">${svg(I.check)} 출동 승인</button>
        <button class="btn ghost" id="apN">${svg(I.x)} 오탐 · 반려</button>
      </div>
      <p class="muted" style="font-size:12.5px;margin-top:12px;text-align:center">승인 시 AED-02가 즉시 게이트 24로 이동합니다.</p>`;
      $("#apY").addEventListener("click", approveSim);
      $("#apN").addEventListener("click", () => { toast("오탐으로 반려 처리했습니다"); resetSim(); });
    } else {
      el.innerHTML = `<div class="row gap12" style="flex-wrap:wrap">
        <button class="btn dark grow" id="cCam">${svg(I.camera)} 카메라</button>
        <button class="btn dark grow" id="cMan">${svg(I.gamepad)} 수동 제어</button>
        <button class="btn accent" style="flex:1 1 100%" id="c119">${svg(I.phone)} 119 연동 신고</button>
        <button class="btn ghost" style="flex:1 1 100%" id="cEnd">${svg(I.dock)} 상황 종료 · 복귀</button>
      </div>`;
      $("#cCam").addEventListener("click", () => openCamera("AED-02", "video/robot-pov.mp4"));
      $("#cMan").addEventListener("click", () => openManual("AED-02"));
      $("#c119").addEventListener("click", () => toast("119 상황실에 자동 신고 및 위치를 전송했습니다", true));
      $("#cEnd").addEventListener("click", () => { toast("상황 종료 · AED-02 복귀 지시", true); resetSim(); });
    }
  }

  function renderTimeline() {
    const el = $("#timeline"); if (!el) return;
    let logs = DB.dispatchLog.slice();
    if (state.sim.approved) {
      logs.push({ time: "07:44", text: "관리자 출동 승인 — AED-02 출동 개시" });
      if (state.sim.progress >= 60) logs.push({ time: "07:45", text: "게이트 24 도착 · AED 안내 음성 재생" });
      if (state.sim.progress >= 100) logs.push({ time: "07:46", text: "현장 도착 완료 · 119 연동 대기" });
    }
    logs = logs.slice(-3); // 간략 표시: 최근 3건만
    el.innerHTML = `<div class="timeline">${logs.map((l, i) => `<div class="tl ${i < logs.length - 1 ? "done" : ""}"><div class="dot"></div><div><div class="t mono">${l.time}</div><div class="x">${l.text}</div></div></div>`).join("")}</div>`;
  }

  function startSim() {
    state.sim = { running: true, approved: false, progress: 0, timer: null };
    renderEmergency();
    toast("심정지 의심 상황이 감지되었습니다");
  }
  function approveSim() {
    state.sim.approved = true;
    renderApproveBody();
    toast("출동을 승인했습니다 · AED-02 이동 시작", true);
    clearInterval(state.sim.timer);
    state.sim.timer = setInterval(() => {
      state.sim.progress = Math.min(100, state.sim.progress + 4);
      const pb = $("#progBar"), pp = $("#progPct"), pl = $("#progLabel");
      if (pb) pb.style.width = state.sim.progress + "%";
      if (pp) pp.textContent = Math.round(state.sim.progress) + "%";
      if (pl) pl.textContent = state.sim.progress >= 100 ? "게이트 24 도착 완료 · 현장 대응중" : "AED-02 게이트 24로 이동중…";
      renderTimeline();
      if (state.sim.progress >= 100) { clearInterval(state.sim.timer); toast("AED-02가 현장에 도착했습니다", true); }
    }, 500);
  }
  function resetSim() {
    clearInterval(state.sim.timer);
    state.sim = { running: false, approved: false, progress: 0, timer: null };
    renderEmergency();
  }

  /* =========================================================
     3. 로봇 점검 화면
     ========================================================= */
  const ROBOT_FILTERS = ["전체", "정상", "출동중", "점검필요", "복귀중"];
  function robStateCls(s) { return s === "정상" ? "ok" : s === "점검필요" ? "danger" : "neutral"; }
  function aedReady(id) {
    const kit = DB.kits.find(k => k.robot === id);
    return kit ? kit.items.every(i => i.state === "정상") : true;
  }
  function renderRobot() {
    const rs = DB.robots;
    const f = state.robotFilter || "전체";
    const shown = f === "전체" ? rs : rs.filter(r => r.state === f);
    const tabs = ROBOT_FILTERS.map(t => {
      const n = t === "전체" ? rs.length : rs.filter(r => r.state === t).length;
      return `<button class="rob-tab ${t === f ? "active" : ""}" data-f="${t}">${t}<span class="rt-count">${n}</span></button>`;
    }).join("");
    const cards = shown.length
      ? `<div class="grid g-2 rob-grid">${shown.map(robotCard).join("")}</div>`
      : `<div class="card" style="padding:40px;text-align:center;color:var(--gray-400);font-weight:600">해당 상태의 로봇이 없습니다.</div>`;
    view().innerHTML = `<div class="rob-tabs">${tabs}</div>${cards}`;
    view().querySelectorAll(".rob-tab").forEach(b => b.addEventListener("click", () => { state.robotFilter = b.dataset.f; renderRobot(); }));
    view().querySelectorAll(".rob-item").forEach(el => {
      el.addEventListener("click", () => openRobotDetail(el.dataset.id));
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRobotDetail(el.dataset.id); } });
    });
  }
  function statCard(lbl, val, icon, color) {
    const vc = color ? ` style="color:${color}"` : "";
    return `<div class="stat">
      <div class="stat__ico">${svg(icon)}</div>
      <div class="lbl">${lbl}</div>
      <div class="val"${vc}>${val}</div>
    </div>`;
  }
  function robotCard(r) {
    const ready = aedReady(r.id);
    return `<div class="card rob-item" data-id="${r.id}" role="button" tabindex="0">
      <div class="ri-ava">${svg(I.robot)}</div>
      <div class="ri-main">
        <div class="ri-top"><b>${r.id}</b><span class="pill ${robStateCls(r.state)}">${r.state}</span></div>
        <div class="ri-loc">${svg(I.location)} 위치: ${r.hall}</div>
        <div class="ri-meta"><span class="${ready ? "" : "warn-txt"}">${ready ? "AED 준비 완료" : "AED 점검 필요"}</span> · ${svg(I.battery)} 배터리 ${r.battery}%</div>
      </div>
      <div class="ri-arrow">${svg(I.chevron)}</div>
    </div>`;
  }
  function openRobotDetail(id) {
    const r = DB.robots.find(x => x.id === id); if (!r) return;
    const ready = aedReady(r.id);
    const sysMap = { "정상": "ok", "경고": "warn", "마모": "bad" };
    const labels = { motor: "구동 모터", lidar: "라이다", camera: "카메라", speaker: "스피커", brake: "제동", wheels: "휠" };
    const sys = Object.entries(r.systems).map(([k, v]) => `<div class="sys-chip ${sysMap[v] || "warn"}"><div class="sc-l">${labels[k]}</div><div class="sc-v">${v}</div></div>`).join("");
    const battColor = r.battery <= 35 ? "var(--accent)" : r.battery <= 60 ? "var(--warn)" : "var(--ok)";
    const sigColor = r.signal === "약함" ? "var(--warn)" : "var(--ok)";
    openModal(`<div class="modal" style="max-width:560px">
      <div class="modal__head"><b>${svg(I.robot)} ${r.id} · 상세 점검</b><button class="x">${svg(I.x)}</button></div>
      <div class="modal__body">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:16px">
          <div>
            <div style="font-size:13.5px;color:var(--gray-600);font-weight:700">${r.hall}</div>
            <div class="muted" style="font-size:12px;margin-top:3px">펌웨어 ${r.firmware} · 최근 점검 ${r.lastCheck}</div>
          </div>
          <span class="pill ${robStateCls(r.state)}">${r.state}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
          <div class="det-box"><div class="db-l">배터리</div><div class="db-v" style="color:${battColor}">${r.battery}%</div></div>
          <div class="det-box"><div class="db-l">통신 상태</div><div class="db-v" style="color:${sigColor}">${r.signal}</div></div>
          <div class="det-box"><div class="db-l">AED 키트</div><div class="db-v" style="color:${ready ? "var(--ok)" : "var(--warn)"}">${ready ? "준비" : "점검"}</div></div>
        </div>
        <div class="battbar ${battClass(r.battery)}" style="margin-top:12px"><span style="width:${r.battery}%"></span></div>
        <div style="font-size:12px;font-weight:700;color:var(--gray-500);margin:18px 0 0">시스템 점검</div>
        <div class="sysrow">${sys}</div>
        <button class="btn accent block" style="margin-top:20px" data-diag="${r.id}">${svg(I.wrench)} 원격 진단 시작</button>
      </div>
    </div>`);
    const diag = $("#modalRoot").querySelector("[data-diag]");
    if (diag) diag.addEventListener("click", () => { closeModal(); toast(r.id + " 원격 진단을 시작합니다", true); });
  }

  /* =========================================================
     4. AED 키트 점검 관리 화면
     ========================================================= */
  function renderKit() {
    const tabs = DB.kits.map(k => {
      const warn = k.items.some(i => i.state !== "정상");
      const active = k.robot === state.kitRobot ? " active" : "";
      return `<button class="kit-tab${active}" data-k="${k.robot}">${k.robot}${warn ? '<span class="dotwarn"></span>' : ""}</button>`;
    }).join("");
    const kit = DB.kits.find(k => k.robot === state.kitRobot);
    const warnCount = kit.items.filter(i => i.state !== "정상").length;

    const iconFor = (name) => name.includes("패드") ? I.activity : name.includes("배터리") ? I.battery : name.includes("장갑") ? I.shield : name.includes("마스크") ? I.heart : I.kit;
    const rows = kit.items.map(it => {
      const cls = it.state === "정상" ? "ok" : it.state === "경고" ? "warn" : "danger";
      const bc = it.pct <= 35 ? "low" : it.pct <= 60 ? "warn" : "";
      return `<div class="kit-row">
        <div class="k-ico">${svg(iconFor(it.name))}</div>
        <div class="k-main"><b>${it.name}</b><span>${it.detail}</span></div>
        <div class="k-bar"><div class="battbar ${bc}"><span style="width:${it.pct}%"></span></div></div>
        <span class="pill ${cls}">${it.state}</span>
      </div>`;
    }).join("");

    view().innerHTML = `
      <div class="grid g-4" style="margin-bottom:var(--gap)">
        ${statCard("점검 대상 로봇", DB.kits.length + "대", I.kit, "var(--ink)")}
        ${statCard("정상 키트", DB.kits.filter(k => k.items.every(i => i.state === "정상")).length + "대", I.check, "var(--ink)")}
        ${statCard("보충/교체 필요", DB.kits.filter(k => k.items.some(i => i.state !== "정상")).length + "대", I.alert, "var(--accent)")}
        ${statCard("금일 점검", "08:30 완료", I.clock, "")}
      </div>
      <div class="card">
        <div class="card__head" style="flex-wrap:wrap;gap:14px">
          <div><h3>AED 키트 상세 점검</h3><div class="sub">로봇을 선택해 소모품 상태를 확인하세요</div></div>
          <div class="grow"></div>
          <button class="btn accent" id="kitOrder">${svg(I.check)} 보충 발주</button>
        </div>
        <div class="card__body" style="padding-bottom:10px">
          <div class="kit-tabs">${tabs}</div>
        </div>
        <div class="kit-list" style="border-top:1px solid var(--gray-100)">${rows}</div>
        <div class="card__body" style="border-top:1px solid var(--gray-100)">
          <div class="row gap12" style="flex-wrap:wrap">
            <span class="pill ${warnCount ? "danger" : "ok"}">${warnCount ? warnCount + "개 항목 조치 필요" : "전 항목 정상"}</span>
            <div class="grow"></div>
            <button class="btn ghost" id="kitLog">점검 이력</button>
            <button class="btn dark" id="kitDone">점검 완료 처리</button>
          </div>
        </div>
      </div>`;

    view().querySelectorAll(".kit-tab").forEach(t => t.addEventListener("click", () => { state.kitRobot = t.dataset.k; renderKit(); }));
    $("#kitOrder").addEventListener("click", () => toast("부족 소모품 보충 발주를 등록했습니다", true));
    $("#kitDone").addEventListener("click", () => toast(state.kitRobot + " 키트 점검 완료로 기록했습니다", true));
    $("#kitLog").addEventListener("click", () => toast("점검 이력을 불러옵니다"));
  }

  /* =========================================================
     5. 알림 화면
     ========================================================= */
  function renderNotif() {
    const icon = { critical: I.alert, warning: I.battery, info: I.bell };
    const rows = DB.notifications.map(n => `
      <div class="notif-row ${n.read ? "" : "unread"}">
        <div class="n-ico ${n.level}">${svg(icon[n.level])}</div>
        <div class="n-body">
          <div class="n-top"><b>${n.title}</b>${n.read ? "" : '<span class="pill danger">NEW</span>'}<span class="n-time">${n.time}</span></div>
          <p>${n.body}</p>
        </div>
      </div>`).join("");
    view().innerHTML = `
      <div class="card">
        <div class="card__head" style="flex-wrap:wrap;gap:12px">
          <div><h3>알림 센터</h3><div class="sub">${DB.notifications.filter(n=>!n.read).length}개의 읽지 않은 알림</div></div>
          <div class="grow"></div>
          <div class="notif-filter">
            <button class="btn ghost" style="height:40px" data-f="all">전체</button>
            <button class="btn ghost" style="height:40px" data-f="critical">긴급</button>
          </div>
          <button class="btn dark" style="height:40px" id="readAll">${svg(I.check)} 모두 읽음</button>
        </div>
        <div class="notif-list" id="notifList">${rows}</div>
      </div>`;
    $("#readAll").addEventListener("click", () => { DB.notifications.forEach(n => n.read = true); updateNotifDot(); renderNotif(); toast("모든 알림을 읽음 처리했습니다", true); });
    view().querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => {
      const f = b.dataset.f;
      view().querySelectorAll(".notif-row").forEach((r, i) => {
        r.style.display = (f === "all" || DB.notifications[i].level === "critical") ? "" : "none";
      });
    }));
  }

  /* =========================================================
     6. 설정 화면
     ========================================================= */
  const SET_MENU = [
    { id: "account", label: "계정", icon: I.user },
    { id: "system", label: "시스템", icon: I.chip },
    { id: "display", label: "화면 모드", icon: I.display },
    { id: "dispatch", label: "출동 승인 방식", icon: I.siren },
    { id: "geofence", label: "제한 구역", icon: I.shield },
    { id: "notif", label: "알림 설정", icon: I.bell },
    { id: "facility", label: "시설 정보", icon: I.building },
    { id: "emergency", label: "응급 연결", icon: I.phone }
  ];
  function renderSettings() {
    const menu = SET_MENU.map(m => `<button class="${m.id === state.setSection ? "active" : ""}" data-s="${m.id}">${svg(m.icon)} ${m.label}</button>`).join("");
    view().innerHTML = `<div class="set-layout">
      <div class="card set-menu">${menu}</div>
      <div class="card set-panel"><div class="card__head"><h3 id="setTitle"></h3></div><div class="card__body" id="setBody"></div></div>
    </div>`;
    view().querySelectorAll("[data-s]").forEach(b => b.addEventListener("click", () => { state.setSection = b.dataset.s; renderSettings(); }));
    renderSetSection();
  }
  function toggle(key, label, desc) {
    const on = state.settings[key];
    return `<div class="set-item"><div class="si-main"><b>${label}</b><p>${desc}</p></div><div class="si-ctl"><div class="switch ${on ? "on" : ""}" data-t="${key}"></div></div></div>`;
  }
  function bindToggles() {
    view().querySelectorAll("[data-t]").forEach(s => s.addEventListener("click", () => {
      const k = s.dataset.t; state.settings[k] = !state.settings[k]; s.classList.toggle("on");
      toast((s.classList.contains("on") ? "켜짐: " : "꺼짐: ") + s.parentElement.parentElement.querySelector("b").textContent, s.classList.contains("on"));
    }));
  }
  function renderSetSection() {
    const s = state.setSection;
    const t = $("#setTitle"), b = $("#setBody");
    const M = SET_MENU.find(m => m.id === s);
    t.textContent = M.label;
    const html = {
      account: () => `<div class="set-account"><div class="big-av">관</div><div><b>김관제 주임</b><span>admin@icn-aed.kr · 응급 로봇 관리자</span></div></div>
        <div class="set-item"><div class="si-main"><b>소속</b><p>인천국제공항공사 · 응급의료 관제팀</p></div><div class="si-ctl"><span class="pill neutral">관리자 등급 A</span></div></div>
        <div class="set-item"><div class="si-main"><b>담당 구역</b><p>제1·2터미널 전 출국장 (로봇 6대)</p></div></div>
        <div class="set-item"><div class="si-main"><b>비밀번호</b><p>마지막 변경 30일 전</p></div><div class="si-ctl"><button class="btn ghost">변경</button></div></div>
        <div class="set-item"><div class="si-main"><b>2단계 인증</b><p>로그인 시 OTP 추가 인증</p></div><div class="si-ctl"><div class="switch on"></div></div></div>
        <div class="set-item"><div class="si-main"><b>로그아웃</b><p>현재 관리자 계정에서 로그아웃합니다</p></div><div class="si-ctl"><button class="btn" id="setLogout" style="background:var(--accent-soft);color:var(--accent)">로그아웃</button></div></div>`,
      system: () => `<div class="set-item"><div class="si-main"><b>펌웨어 자동 업데이트</b><p>야간 유휴 시간에 로봇 펌웨어를 자동 배포</p></div><div class="si-ctl"><div class="switch on"></div></div></div>
        ${toggle("sound", "관제 알림음", "긴급 이벤트 발생 시 사운드 재생")}
        <div class="set-item"><div class="si-main"><b>데이터 동기화 주기</b><p>로봇 텔레메트리 수집 간격</p></div><div class="si-ctl"><div class="seg"><button>1초</button><button class="active">3초</button><button>10초</button></div></div></div>
        <div class="set-item"><div class="si-main"><b>시스템 버전</b><p>관제 콘솔 v3.2.1 · 최신</p></div><div class="si-ctl"><span class="pill ok">최신</span></div></div>`,
      display: () => `<div class="set-item"><div class="si-main"><b>테마 모드</b><p>iPad 화면 밝기 환경에 맞춰 선택</p></div><div class="si-ctl"><div class="seg" id="themeSeg"><button class="active">라이트</button><button>다크</button><button>자동</button></div></div></div>
        <div class="set-item"><div class="si-main"><b>글자 크기</b><p>관제 화면 텍스트 배율</p></div><div class="si-ctl"><div class="seg"><button>보통</button><button class="active">크게</button><button>매우 크게</button></div></div></div>
        <div class="set-item"><div class="si-main"><b>화면 항상 켜짐</b><p>관제 중 iPad 화면 잠금 방지</p></div><div class="si-ctl"><div class="switch on"></div></div></div>
        <div class="set-item"><div class="si-main"><b>가로 모드 고정</b><p>iPad 회전 잠금</p></div><div class="si-ctl"><div class="switch on"></div></div></div>`,
      dispatch: () => `<div class="set-item"><div class="si-main"><b>출동 승인 방식</b><p>심정지 감지 시 로봇 출동 처리 방식</p></div></div>
        <div class="seg" style="width:100%;margin-bottom:12px"><button class="active" style="flex:1">수동 승인</button><button style="flex:1">자동 출동</button></div>
        ${toggle("autoDispatch", "신뢰도 95% 이상 자동 출동", "AI 감지 신뢰도가 매우 높으면 승인 없이 즉시 출동")}
        <div class="set-item"><div class="si-main"><b>승인 제한 시간</b><p>미승인 시 자동 출동까지 대기 시간</p></div><div class="si-ctl"><div class="seg"><button>10초</button><button class="active">30초</button><button>60초</button></div></div></div>
        <div class="set-item"><div class="si-main"><b>야간 자동 모드</b><p>00:00~05:00 관제 인력 최소 시간대 자동 출동</p></div><div class="si-ctl"><div class="switch on"></div></div></div>`,
      geofence: () => `<div class="set-item"><div class="si-main"><b>제한 구역 설정</b><p>로봇 진입이 금지된 구역을 관리합니다</p></div><div class="si-ctl"><button class="btn accent" style="height:40px">구역 추가</button></div></div>
        <div class="set-item"><div class="si-main"><b>보안검색대 이후 구역</b><p>제1터미널 · 출입 통제</p></div><div class="si-ctl"><span class="pill danger">진입 금지</span></div></div>
        <div class="set-item"><div class="si-main"><b>계류장/활주로</b><p>전 터미널 · 물리적 차단</p></div><div class="si-ctl"><span class="pill danger">진입 금지</span></div></div>
        <div class="set-item"><div class="si-main"><b>에스컬레이터 구간</b><p>안전 사유 우회</p></div><div class="si-ctl"><span class="pill warn">우회 경로</span></div></div>
        ${toggle("geofence", "제한 구역 강제 적용", "설정된 구역으로는 수동 제어 시에도 진입 차단")}`,
      notif: () => `${toggle("pushCritical", "긴급 알림 (심정지 감지)", "심정지 의심 감지 시 즉시 푸시 · 진동")}
        ${toggle("pushKit", "소모품 경고 알림", "AED 패드/배터리/장갑 부족 시 알림")}
        <div class="set-item"><div class="si-main"><b>배터리 경고 임계값</b><p>이 수치 이하로 떨어지면 알림</p></div><div class="si-ctl"><div class="seg"><button>20%</button><button class="active">35%</button><button>50%</button></div></div></div>
        <div class="set-item"><div class="si-main"><b>알림 수신 채널</b><p>관제 콘솔 외 추가 채널</p></div><div class="si-ctl"><div class="seg"><button class="active">앱</button><button>SMS</button><button>이메일</button></div></div></div>`,
      facility: () => `<div class="set-item"><div class="si-main"><b>시설명</b><p>인천국제공항 (ICN)</p></div><div class="si-ctl"><span class="pill neutral">T1 · T2</span></div></div>
        <div class="set-item"><div class="si-main"><b>운영 출국장</b><p>제1터미널 3개 · 제2터미널 3개</p></div><div class="si-ctl"><b>6개소</b></div></div>
        <div class="set-item"><div class="si-main"><b>배치 로봇</b><p>출국장당 1대 배치</p></div><div class="si-ctl"><b>6대</b></div></div>
        <div class="set-item"><div class="si-main"><b>층별 지도 버전</b><p>실내 측위 맵 데이터</p></div><div class="si-ctl"><span class="pill ok">v2026.06</span></div></div>
        <div class="set-item"><div class="si-main"><b>관제 센터 위치</b><p>제1터미널 지하 1층 통합운영센터</p></div></div>`,
      emergency: () => `<div class="set-item"><div class="si-main"><b>119 자동 신고 연동</b><p>출동 승인 시 위치·영상 자동 전송</p></div><div class="si-ctl"><div class="switch on"></div></div></div>
        <div class="set-item"><div class="si-main"><b>공항 의무실 핫라인</b><p>제1터미널 의료센터</p></div><div class="si-ctl"><button class="btn accent" style="height:40px">${svg(I.phone)} 연결</button></div></div>
        <div class="set-item"><div class="si-main"><b>공항소방대</b><p>중앙119안전센터</p></div><div class="si-ctl"><button class="btn ghost" style="height:40px">${svg(I.phone)} 연결</button></div></div>
        <div class="set-item"><div class="si-main"><b>인근 응급의료기관</b><p>인천공항 인근 권역응급의료센터 자동 안내</p></div><div class="si-ctl"><span class="pill ok">연동됨</span></div></div>
        <div class="set-item"><div class="si-main"><b>비상 방송 연동</b><p>출동 시 해당 구역 안내 방송 송출</p></div><div class="si-ctl"><div class="switch on"></div></div></div>`
    };
    b.innerHTML = (html[s] || html.account)();
    bindToggles();
    const lo = $("#setLogout"); if (lo) lo.addEventListener("click", logout);
    view().querySelectorAll(".seg button").forEach(btn => btn.addEventListener("click", () => {
      btn.parentElement.querySelectorAll("button").forEach(x => x.classList.remove("active")); btn.classList.add("active");
    }));
    view().querySelectorAll(".btn.accent, .btn.ghost").forEach(btn => {
      if (btn.textContent.includes("연결")) btn.addEventListener("click", () => toast("응급 연결을 시도합니다", true));
    });
  }

  /* =========================================================
     공통 초기화
     ========================================================= */
  function updateNotifDot() {
    const unread = DB.notifications.filter(n => !n.read).length;
    const dot = $("#notifDot");
    if (dot) dot.style.display = unread ? "block" : "none";
    renderNav();
  }
  const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
  function tickClock() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    $("#clock").textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    const de = $("#date");
    if (de) de.textContent = `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} (${WEEKDAYS[d.getDay()]})`;
  }

  function logout() {
    clearInterval(state.sim.timer);
    state.sim = { running: false, approved: false, progress: 0, timer: null };
    state.route = "map"; state.hallId = DB.halls[0].id; state.setSection = "account";
    closeModal();
    $("#loginPopup").classList.add("hidden");
    $("#app").classList.add("hidden");
    $("#login").classList.remove("hidden");
  }

  function initApp() {
    renderNav();
    $("#btnMenu").addEventListener("click", () => $("#app").classList.toggle("sidebar-collapsed"));
    updateNotifDot();
    tickClock(); setInterval(tickClock, 1000);
    go("map");
  }

  // 로그인 창(팝업) 열기/닫기
  const loginPopup = $("#loginPopup");
  $("#loginFab").addEventListener("click", () => { loginPopup.classList.remove("hidden"); const id = $("#lid"); if (id) id.focus(); });
  $("#loginClose").addEventListener("click", () => loginPopup.classList.add("hidden"));
  loginPopup.addEventListener("click", (e) => { if (e.target === loginPopup) loginPopup.classList.add("hidden"); });

  // 로그인 / 로그아웃
  let appReady = false;
  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#login").classList.add("hidden");
    $("#app").classList.remove("hidden");
    if (!appReady) { initApp(); appReady = true; } else { go("map"); }
  });
  $("#btnLogout").addEventListener("click", logout);

  /* ---------- 화면 클릭 탭 리플 + 클릭한 레이아웃 프레스 모션 ---------- */
  (function attachTapRipple() {
    const screen = document.querySelector(".ipad__screen");
    if (!screen) return;
    // 눌렸을 때 움직일 "레이아웃" 블록들 (가장 가까운 것 하나만)
    const PRESS_SEL = ".card, .stat, .rob-item, .kit-row, .notif-row, .dsp-row," +
      " .detect-item, .metric, .set-item, .rob-tab, .kit-tab, .map-tool," +
      " .btn, .nav a, .dpad button, .switch, .seg button";
    screen.addEventListener("pointerdown", (e) => {
      const rect = screen.getBoundingClientRect();
      const scale = rect.width / screen.offsetWidth || 1; // 목업 축소(transform) 보정
      const r = document.createElement("span");
      r.className = "tap-ripple";
      r.style.left = (e.clientX - rect.left) / scale + "px";
      r.style.top = (e.clientY - rect.top) / scale + "px";
      screen.appendChild(r);
      r.addEventListener("animationend", () => r.remove(), { once: true });

      // 클릭한 레이아웃 요소가 눌렸다 튕겨 돌아오도록
      const block = e.target.closest && e.target.closest(PRESS_SEL);
      if (block && screen.contains(block)) {
        clearTimeout(block._pressTimer);
        block.classList.remove("tap-press");
        void block.offsetWidth; // 재적용을 위한 리플로우
        block.classList.add("tap-press");
        // 애니메이션(.4s) 후 클래스 제거 — 연타 시 이전 타이머는 위에서 취소됨
        block._pressTimer = setTimeout(() => block.classList.remove("tap-press"), 430);
      }
    });
  })();
})();
