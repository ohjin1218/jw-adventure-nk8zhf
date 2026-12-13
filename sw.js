// 지우 모험 — 인터넷 없이도 되게 (서비스 워커, 2026-12-09)
// https 주소에 올렸을 때만 켜진다(게임 html 에서 https 일 때만 등록). 집 컴퓨터 시험(localhost·아이패드 http)에는 영향 없음.
// 방식: 게임 파일(html·js·json)은 '인터넷 먼저, 안 되면 저장해 둔 것' → 업데이트가 바로 반영됨
//       그림·글꼴은 '저장해 둔 것 먼저 보여 주고 뒤에서 새로 받아 둠' → 한 번 가 본 곳은 인터넷 없이도 그림이 나옴
// 새 버전을 올릴 때 VER 숫자를 바꾸면 예전 저장분을 정리한다.
const VER = 'jw-1213b-u12131045';   // 12-13 2차(요리 쉬운 단계·리듬 쉬움 4줄) / 12-13 1차(지우 의견 7가지) / 12-12 16차(앱 위쪽 단추 내리기) / 12-12 15차(앱 윗줄 뿌옇게) / 12-12 14차(우리 노래 3곡 더) / 12-12 13차(피아노 별빛 친구) / 12-12 12차(피아노 노래 6곡 더·마음대로 치기 중 노래 멈춤) / 12-12 11차(앱 아이콘 시안2) / 12-12 10차(빌린 도구도 손에) / 12-12 9차(도구 미션으로 얻기·가방에서 손에 들기) / 12-11 밤 8차(요리사 모자·옷장 도구 되돌림, 밤 창문 기운 창, 팔·손 선, 그네 앞뒤, 벤치 다리) / 12-11 저녁 7차(펫 장식 새 그림 125장·목욕통·펫 놀이·달리기·글씨 16px·숙제·앉은 자세·요리사 모자 3장·윗옷 목록 8장·별보기 띠 — 이름 같고 내용 바뀐 그림 있어 버전 올림) · 12-11 6차 묶음 A~M 전부(일기·할 일·숙제·글자·놀이 문턱·안전망·지도·큰 숲·바지·앉은 장면 새 그림·새 옷 보상) · 12-11 출시 전 급한 고침(숙제 정답·일기 사실대로·왼손 방향 단추·문 앞 연타·끓이기·큰 지도 시계·화면 굳음 막기·생일 할 일 판) · 12-11 5차 개선(첫날 도전장·캠핑 하트·집 안 엄마 아빠 앉은 모습·낚시 옷 2가지·펫 옆으로 비킴·섞기 손 떼기·원반 종이배 체력단련 승부차기 배구 새 그림 — 이름 같고 내용이 바뀐 그림 32장(던전 WPQ 6 + WPQ2 26)이라 버전을 바꿔야 예전 저장분이 지워지고 새 그림을 받아요 · 새 그림 spr_fish_rod_wait·spr_fish_rod_pull·mom_sit·dad_sit 은 처음 볼 때 받으니 CORE 는 그대로) · 12-10 4차 베타 전 고침(땅 경계 · 낙엽 줄이기 · 하늘섬 둘레 · 첫 진입 · 그림 손질 · AI 표시) — 이름 같고 내용만 바뀐 그림이 약 120장이라 버전을 바꿔야 예전 저장분이 지워지고 새 그림을 받아요(새 그림 back/hairover.png 는 처음 볼 때 받으니 CORE 는 그대로) · 12-10 4차 통합 마무리(음악회 기록·알 고르기 ▶·요리 결과 글·집 서버 개발 파일) · 12-10 4차 개선(A~I2·M 11개 묶음 + 통합: 새 그림 10장 · 이름 같고 내용이 바뀐 그림 6장(spr_mg_ds_*·spr_mg_pb_*) · 3차 유니폼 12장 → 버전을 바꿔야 예전 저장분이 지워지고 새 그림을 받아요. 그림은 처음 볼 때 받아 두니 CORE 는 그대로) · 12-10 2차 개선(수리반 R1~R3 + 지우 수첩·일기·운동 메달·길·할 일·음악 6개 묶음 + 통합) · 12-10 베타 1차 개선(7개 팀 대책회의 → 6개 묶음 고침) · 12-09 지우 옷·로비 그림 금지 숫자 지움 ·   // 12-09 소리(배경음·가사 노래) 넣음 · 출시점검: 인터넷 없을 때 피아노 창 안내
// 인터넷 없을 때 한 번도 안 연 피아노(창 안 페이지)를 열면 게임이 하나 더 뜨지 않게 이 안내를 보여 줌 (12-09 출시점검)
const OFF = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#fdf6e8;font:22px Jua,\'Malgun Gothic\',sans-serif;color:#5a3e26;text-align:center"><div>📶<br>인터넷이 연결되면<br>피아노를 칠 수 있어요</div></body>';
const CORE = ['./걷기시험판.html', './manifest.json', './글꼴/Jua-Regular.ttf',
  './그림/app_icon_180.png?v=2', './그림/app_icon_192.png?v=2', './그림/app_icon_512.png?v=2',
  './그림/UI/badge.png', './그림/UI/btn_b.png', './그림/UI/btn_g.png', './그림/UI/btn_r.png', './그림/UI/btn_y.png',
  './그림/UI/card.png', './그림/UI/frame.png', './그림/UI/pill.png', './그림/UI/pill2.png', './그림/UI/sign.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/__')) return;   // 저장 보내기 등은 건드리지 않음
  const snd = /\/%EC%86%8C%EB%A6%AC\/|\/소리\//.test(u.pathname) && /\.m4a$/i.test(u.pathname);   // 게임 소리(소리 폴더 m4a)는 통째로 받으니 저장해 둠 → 인터넷 없이도 남 (12-09)
  if (r.headers.has('range') || (!snd && /\.(mp4|m4a|mp3|webm|wav|ogg)$/i.test(u.pathname))) return;   // 영상은 조각(206)으로 오고 저장이 안 되니 그냥 통과 (12-09)
  const code = r.mode === 'navigate' || /\.(html|js|json)$/i.test(u.pathname);
  if (code) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? (r.destination === 'iframe' || !/%EA%B1%B7%EA%B8%B0|걷기시험판|\/$/.test(u.pathname) ? new Response(OFF, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : caches.match('./걷기시험판.html')) : Response.error()))));   // json 자리에 html 을 주지 않게
    return;
  }
  e.respondWith(caches.open(VER).then(c => c.match(r, { ignoreSearch: true }).then(m => {
    const net = fetch(r).then(res => { if (res.ok && res.status === 200) c.put(r, res.clone()).catch(() => {}); return res; }).catch(() => m);
    if (m) try { e.waitUntil(net.catch(() => {})); } catch (_) {}   // 뒤에서 새로 받는 것도 끝까지
    return m || net;
  })));
});
