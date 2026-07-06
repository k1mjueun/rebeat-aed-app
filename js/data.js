/* =========================================================
   AED 안내 로봇 관리자 앱 - 목업 데이터
   순수 JS 전역 객체. (GH Pages 정적 배포용)
   ========================================================= */
window.DB = (function () {
  // ---- 출국장(터미널 구역)별 로봇 배치 ----
  // 각 출국장에 로봇 1대. 좌표는 SVG 뷰박스(0~1000 x 0~640) 기준.
  const halls = [
    {
      id: "T1-1", name: "제1터미널 · 출국장 1", robot: "AED-01",
      robotPos: { x: 300, y: 300 }, dock: { x: 140, y: 500 },
      emergency: { x: 250, y: 175, since: "00:31", type: "심정지 의심" }, battery: 92, status: "dispatch"
    },
    {
      id: "T1-2", name: "제1터미널 · 출국장 2", robot: "AED-02",
      robotPos: { x: 620, y: 250 }, dock: { x: 860, y: 500 },
      emergency: { x: 500, y: 180, since: "00:42", type: "심정지 의심" }, battery: 78, status: "dispatch"
    },
    {
      id: "T1-3", name: "제1터미널 · 출국장 3", robot: "AED-03",
      robotPos: { x: 150, y: 500 }, dock: { x: 150, y: 500 },
      emergency: null, battery: 34, status: "charging"
    },
    {
      id: "T2-1", name: "제2터미널 · 출국장 1", robot: "AED-04",
      robotPos: { x: 500, y: 420 }, dock: { x: 500, y: 540 },
      emergency: null, battery: 100, status: "idle"
    },
    {
      id: "T2-2", name: "제2터미널 · 출국장 2", robot: "AED-05",
      robotPos: { x: 780, y: 360 }, dock: { x: 880, y: 520 },
      emergency: null, battery: 61, status: "return"
    },
    {
      id: "T2-3", name: "제2터미널 · 출국장 3", robot: "AED-06",
      robotPos: { x: 250, y: 200 }, dock: { x: 130, y: 480 },
      emergency: null, battery: 88, status: "idle"
    }
  ];

  // ---- 로봇 점검 항목 ----
  const robots = [
    {
      id: "AED-01", hall: "T1-출국장1", battery: 92, signal: "양호", firmware: "v3.2.1",
      lastCheck: "2026-07-03 08:12", state: "출동중",
      systems: { motor: "정상", lidar: "정상", camera: "정상", speaker: "정상", brake: "정상", wheels: "정상" }
    },
    {
      id: "AED-02", hall: "T1-출국장2", battery: 78, signal: "양호", firmware: "v3.2.1",
      lastCheck: "2026-07-03 07:50", state: "출동중",
      systems: { motor: "정상", lidar: "정상", camera: "정상", speaker: "정상", brake: "정상", wheels: "정상" }
    },
    {
      id: "AED-03", hall: "T1-출국장3", battery: 34, signal: "약함", firmware: "v3.1.9",
      lastCheck: "2026-07-02 22:03", state: "점검필요",
      systems: { motor: "정상", lidar: "경고", camera: "정상", speaker: "정상", brake: "정상", wheels: "마모" }
    },
    {
      id: "AED-04", hall: "T2-출국장1", battery: 100, signal: "양호", firmware: "v3.2.1",
      lastCheck: "2026-07-03 06:40", state: "정상",
      systems: { motor: "정상", lidar: "정상", camera: "정상", speaker: "정상", brake: "정상", wheels: "정상" }
    },
    {
      id: "AED-05", hall: "T2-출국장2", battery: 61, signal: "양호", firmware: "v3.2.0",
      lastCheck: "2026-07-03 05:15", state: "복귀중",
      systems: { motor: "정상", lidar: "정상", camera: "경고", speaker: "정상", brake: "정상", wheels: "정상" }
    },
    {
      id: "AED-06", hall: "T2-출국장3", battery: 88, signal: "양호", firmware: "v3.2.1",
      lastCheck: "2026-07-03 08:30", state: "정상",
      systems: { motor: "정상", lidar: "정상", camera: "정상", speaker: "정상", brake: "정상", wheels: "정상" }
    }
  ];

  // ---- AED 키트 점검 항목 (로봇별) ----
  const kits = [
    {
      robot: "AED-01",
      items: [
        { name: "AED 패드 (성인)", state: "정상", detail: "유효기간 2027-04", pct: 100 },
        { name: "AED 패드 (소아)", state: "정상", detail: "유효기간 2027-01", pct: 100 },
        { name: "AED 배터리", state: "정상", detail: "충전 98%", pct: 98 },
        { name: "CPR 장갑", state: "정상", detail: "3쌍 보유", pct: 100 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    },
    {
      robot: "AED-02",
      items: [
        { name: "AED 패드 (성인)", state: "정상", detail: "유효기간 2026-11", pct: 100 },
        { name: "AED 패드 (소아)", state: "경고", detail: "유효기간 임박 2026-08", pct: 40 },
        { name: "AED 배터리", state: "정상", detail: "충전 82%", pct: 82 },
        { name: "CPR 장갑", state: "정상", detail: "2쌍 보유", pct: 66 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    },
    {
      robot: "AED-03",
      items: [
        { name: "AED 패드 (성인)", state: "교체필요", detail: "유효기간 만료 2026-05", pct: 0 },
        { name: "AED 패드 (소아)", state: "정상", detail: "유효기간 2027-02", pct: 100 },
        { name: "AED 배터리", state: "경고", detail: "충전 28%", pct: 28 },
        { name: "CPR 장갑", state: "교체필요", detail: "0쌍 · 소진", pct: 0 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    },
    {
      robot: "AED-04",
      items: [
        { name: "AED 패드 (성인)", state: "정상", detail: "유효기간 2027-06", pct: 100 },
        { name: "AED 패드 (소아)", state: "정상", detail: "유효기간 2027-06", pct: 100 },
        { name: "AED 배터리", state: "정상", detail: "충전 100%", pct: 100 },
        { name: "CPR 장갑", state: "정상", detail: "3쌍 보유", pct: 100 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    },
    {
      robot: "AED-05",
      items: [
        { name: "AED 패드 (성인)", state: "정상", detail: "유효기간 2027-03", pct: 100 },
        { name: "AED 패드 (소아)", state: "정상", detail: "유효기간 2027-03", pct: 100 },
        { name: "AED 배터리", state: "정상", detail: "충전 64%", pct: 64 },
        { name: "CPR 장갑", state: "경고", detail: "1쌍 보유", pct: 33 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    },
    {
      robot: "AED-06",
      items: [
        { name: "AED 패드 (성인)", state: "정상", detail: "유효기간 2027-05", pct: 100 },
        { name: "AED 패드 (소아)", state: "정상", detail: "유효기간 2027-05", pct: 100 },
        { name: "AED 배터리", state: "정상", detail: "충전 90%", pct: 90 },
        { name: "CPR 장갑", state: "정상", detail: "3쌍 보유", pct: 100 },
        { name: "인공호흡 마스크", state: "정상", detail: "밀봉 확인", pct: 100 },
        { name: "가위/면도기", state: "정상", detail: "구비", pct: 100 }
      ]
    }
  ];

  // ---- 알림 ----
  const notifications = [
    { id: 1, level: "critical", title: "심정지 의심 감지", body: "제1터미널 출국장 2 · 게이트 24 인근에서 쓰러진 승객 감지. AED-02 출동 대기.", time: "방금 전", read: false },
    { id: 2, level: "warning", title: "AED 패드 유효기간 임박", body: "AED-02 소아용 패드 유효기간이 30일 이내입니다.", time: "12분 전", read: false },
    { id: 3, level: "warning", title: "배터리 부족", body: "AED-03 배터리 34%. 충전 도크 복귀를 권장합니다.", time: "38분 전", read: false },
    { id: 4, level: "info", title: "로봇 복귀 완료", body: "AED-05 훈련 출동 후 충전 도크 복귀 완료.", time: "1시간 전", read: true },
    { id: 5, level: "critical", title: "CPR 장갑 소진", body: "AED-03 CPR 장갑 재고 0. 즉시 보충 필요.", time: "2시간 전", read: true },
    { id: 6, level: "info", title: "펌웨어 업데이트 가능", body: "AED-03 · AED-05 신규 펌웨어 v3.2.1 배포됨.", time: "3시간 전", read: true }
  ];

  // ---- 진행 중 출동 타임라인 (응급 시뮬레이션) ----
  const dispatchLog = [
    { time: "07:42", text: "심정지 의심 감지 — 게이트 24 인근" },
    { time: "07:42", text: "CCTV 영상 분석: 승객 실신 추정 (신뢰도 94%)" },
    { time: "07:43", text: "관리자 승인 대기 중…" }
  ];

  // ---- 최근 출동 기록 (응급 화면 · 과거 이력) ----
  const dispatchHistory = [
    { date: "2026-07-04", time: "07:42", type: "심정지 의심", loc: "제1터미널 · 게이트 24", robot: "AED-02", eta: "1분 08초", status: "완료" },
    { date: "2026-07-03", time: "19:15", type: "낙상 감지", loc: "제2터미널 · 게이트 251", robot: "AED-05", eta: "1분 32초", status: "완료" },
    { date: "2026-07-03", time: "14:03", type: "실신 의심", loc: "제1터미널 · 게이트 12", robot: "AED-01", eta: "—", status: "반려" },
    { date: "2026-07-02", time: "22:47", type: "심정지 의심", loc: "제2터미널 · 게이트 268", robot: "AED-06", eta: "0분 58초", status: "완료" },
    { date: "2026-07-02", time: "09:21", type: "정기 훈련 출동", loc: "제1터미널 · 게이트 5", robot: "AED-03", eta: "1분 45초", status: "훈련" },
    { date: "2026-07-01", time: "18:34", type: "심정지 의심", loc: "제2터미널 · 게이트 244", robot: "AED-04", eta: "1분 15초", status: "완료" },
    { date: "2026-07-01", time: "11:07", type: "낙상 감지", loc: "제1터미널 · 게이트 8", robot: "AED-01", eta: "1분 02초", status: "완료" },
    { date: "2026-06-30", time: "20:52", type: "실신 의심", loc: "제2터미널 · 게이트 231", robot: "AED-05", eta: "—", status: "반려" },
    { date: "2026-06-30", time: "08:15", type: "정기 훈련 출동", loc: "제2터미널 · 게이트 260", robot: "AED-06", eta: "1분 38초", status: "훈련" },
    { date: "2026-06-29", time: "16:41", type: "심정지 의심", loc: "제1터미널 · 게이트 19", robot: "AED-02", eta: "1분 09초", status: "완료" },
    { date: "2026-06-29", time: "07:58", type: "낙상 감지", loc: "제2터미널 · 게이트 247", robot: "AED-04", eta: "1분 21초", status: "완료" },
    { date: "2026-06-28", time: "21:10", type: "심정지 의심", loc: "제1터미널 · 게이트 3", robot: "AED-01", eta: "1분 04초", status: "완료" },
    { date: "2026-06-28", time: "13:26", type: "실신 의심", loc: "제2터미널 · 게이트 253", robot: "AED-05", eta: "—", status: "반려" },
    { date: "2026-06-27", time: "10:49", type: "정기 훈련 출동", loc: "제1터미널 · 게이트 11", robot: "AED-03", eta: "1분 52초", status: "훈련" }
  ];

  return { halls, robots, kits, notifications, dispatchLog, dispatchHistory };
})();
