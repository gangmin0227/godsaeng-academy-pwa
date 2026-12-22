/* 갓생 아카데미 PWA 부가 스크립트
 * - 외부 웹(PWA)용 사용자 토큰/운영자 코드 헤더 주입
 * - 서비스 워커 등록 (오프라인 캐시)
 * - 아이폰 사파리 "홈 화면에 추가" 안내 배너
 * - 법적 고지 모달 (이용약관 · 개인정보처리방침 · 채팅 열람 고지 · 초상권/셀카 심사 안내 · 펫 확률 공개표 · 후원 안내)
 * 이 파일은 academy.js보다 먼저 로드되어야 한다. (window.__pwaAuthHeaders 정의)
 */
(function () {
  'use strict';

  // ------------------------------------------------------------------
  // 1) 외부 웹 사용자 식별 토큰 (localStorage에 보관)
  // ------------------------------------------------------------------
  var UID_KEY = 'gsa_web_uid';
  var ADMIN_KEY = 'gsa_web_admin_code';

  function randomUid() {
    var bytes = new Uint8Array(16);
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        window.crypto.getRandomValues(bytes);
      } else {
        for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
      }
    } catch (e) {
      for (var j = 0; j < bytes.length; j++) bytes[j] = Math.floor(Math.random() * 256);
    }
    var hex = '';
    for (var k = 0; k < bytes.length; k++) hex += ('0' + bytes[k].toString(16)).slice(-2);
    return 'web_' + hex;
  }

  function getUid() {
    var uid = '';
    try { uid = localStorage.getItem(UID_KEY) || ''; } catch (e) {}
    if (!uid) {
      uid = randomUid();
      try { localStorage.setItem(UID_KEY, uid); } catch (e) {}
    }
    return uid;
  }

  window.__pwaAuthHeaders = function () {
    var headers = { 'X-User': getUid() };
    try {
      var code = localStorage.getItem(ADMIN_KEY) || '';
      if (code) headers['X-Admin-Code'] = code;
    } catch (e) {}
    return headers;
  };

  // ------------------------------------------------------------------
  // 2) 서비스 워커 등록
  // ------------------------------------------------------------------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      try {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
      } catch (e) {}
    });
  }

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  // ------------------------------------------------------------------
  // 3) 스타일 주입 (PWA 전용 UI)
  // ------------------------------------------------------------------
  var EXTRA_CSS = [
    '/* --- 광고 슬롯 --- */',
    '.ad-slot { width: 100%; max-width: 560px; margin: 8px auto 0; padding: 0 14px; min-width: 0; }',
    '.ad-slot .ad-placeholder { display: flex; align-items: center; justify-content: center; min-height: 64px; border: 1px dashed rgba(197, 161, 90, .28); background: rgba(16, 21, 34, .45); color: #9F998D; font-size: 10.5px; letter-spacing: .08em; text-align: center; padding: 6px 10px; line-height: 1.5; }',
    '.ad-slot.bottom { margin: 6px auto 0; }',
    '.ad-slot ins, .ad-slot .kakao_ad_area { display: block; }',
    '/* --- ios 홈 화면 추가 안내 배너 --- */',
    '#a2hs-banner { position: fixed; left: 12px; right: 12px; bottom: calc(72px + env(safe-area-inset-bottom, 0px)); z-index: 120; max-width: 536px; margin: 0 auto; border: 1px solid rgba(197, 161, 90, .6); background: linear-gradient(180deg, rgba(32, 42, 63, .98), rgba(17, 23, 37, .98)); box-shadow: 0 10px 36px rgba(0, 0, 0, .55); padding: 12px 12px 11px; clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px); }',
    '#a2hs-banner .a2hs-head { display: flex; align-items: center; gap: 8px; font-family: "Do Hyeon", "Pretendard", sans-serif; font-size: 16px; color: #F4EEE2; }',
    '#a2hs-banner .a2hs-body { font-size: 12.5px; color: #E6D7B6; line-height: 1.55; margin-top: 5px; }',
    '#a2hs-banner .a2hs-body b { color: #EAD9B1; }',
    '#a2hs-banner .a2hs-close { margin-left: auto; width: 44px; height: 44px; flex: none; display: inline-flex; align-items: center; justify-content: center; background: rgba(19, 25, 39, .7); border: 1px solid rgba(203, 169, 101, .3); color: #E6D7B6; cursor: pointer; font-size: 18px; }',
    '/* --- 법적 고지 모달 --- */',
    '#legal-btn { font-family: "Pretendard", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: .02em; width: auto; min-width: 44px; padding: 0 9px; }',
    '#legal-overlay { position: fixed; inset: 0; z-index: 400; display: flex; align-items: flex-end; justify-content: center; background: rgba(8, 11, 18, .78); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); }',
    '#legal-overlay[hidden] { display: none !important; }',
    '#legal-box { width: 100%; max-width: 560px; max-height: 88vh; max-height: 88dvh; overflow: hidden; display: flex; flex-direction: column; background: linear-gradient(180deg, #172031, #101522); border: 1px solid rgba(197, 161, 90, .55); border-bottom: 0; box-shadow: 0 -18px 50px rgba(0, 0, 0, .6); padding-bottom: env(safe-area-inset-bottom, 0px); }',
    '#legal-box .legal-head { display: flex; align-items: center; gap: 8px; padding: 14px 14px 8px; }',
    '#legal-box .legal-title { font-family: "Do Hyeon", "Pretendard", sans-serif; font-size: 20px; color: #F4EEE2; flex: 1; }',
    '#legal-box .legal-close { width: 44px; height: 44px; flex: none; display: inline-flex; align-items: center; justify-content: center; background: rgba(19, 25, 39, .7); border: 1px solid rgba(203, 169, 101, .3); color: #E6D7B6; font-size: 20px; cursor: pointer; }',
    '#legal-box .legal-tabs { display: flex; gap: 6px; overflow-x: auto; padding: 0 14px 10px; scrollbar-width: none; min-width: 0; }',
    '#legal-box .legal-tabs::-webkit-scrollbar { display: none; }',
    '#legal-box .legal-tab { flex: none; min-height: 40px; padding: 0 11px; font-size: 12px; font-weight: 700; color: #E6D7B6; background: rgba(19, 25, 39, .7); border: 1px solid rgba(203, 169, 101, .25); cursor: pointer; }',
    '#legal-box .legal-tab.on { border-color: #C5A15A; color: #FFF6DF; background: rgba(103, 83, 47, .6); }',
    '#legal-box .legal-body { padding: 2px 16px 22px; overflow-y: auto; -webkit-overflow-scrolling: touch; font-size: 13px; line-height: 1.68; color: #EDE3CC; }',
    '#legal-box .legal-body h4 { font-family: "Do Hyeon", "Pretendard", sans-serif; font-weight: 400; font-size: 15.5px; color: #E0C282; margin: 16px 0 6px; }',
    '#legal-box .legal-body h4:first-child { margin-top: 6px; }',
    '#legal-box .legal-body p { margin: 0 0 8px; overflow-wrap: anywhere; }',
    '#legal-box .legal-body ul { margin: 0 0 10px; padding-left: 18px; }',
    '#legal-box .legal-body li { margin-bottom: 4px; }',
    '#legal-box .legal-body .legal-note { border-left: 2px solid #C5A15A; background: rgba(103, 83, 47, .45); padding: 8px 10px; margin: 8px 0 12px; color: #F1E4C6; font-size: 12.5px; }',
    '#legal-box .legal-body table { width: 100%; border-collapse: collapse; margin: 6px 0 12px; font-size: 12.5px; }',
    '#legal-box .legal-body th, #legal-box .legal-body td { border: 1px solid rgba(197, 161, 90, .28); padding: 6px 8px; text-align: left; }',
    '#legal-box .legal-body th { background: rgba(103, 83, 47, .4); color: #EAD9B1; font-weight: 700; }',
    '#legal-box .legal-body .rate-myth { color: #EAD9B1; font-weight: 700; }',
    '#legal-box .legal-admin { margin-top: 16px; border-top: 1px dashed rgba(197, 161, 90, .25); padding-top: 12px; }',
    '#legal-box .legal-admin input { width: 100%; min-height: 44px; background: rgba(15, 20, 33, .85); border: 1px solid rgba(203, 169, 101, .35); color: #F3ECDC; padding: 0 10px; font-size: 13px; margin-top: 6px; }',
    '#legal-box .legal-admin .btn { margin-top: 8px; }',
    '#legal-box .legal-admin .legal-msg { font-size: 11.5px; color: #CDD8CE; margin-top: 6px; }',
    'body.has-bottom-ad #app { padding-bottom: calc(var(--tabh) + env(safe-area-inset-bottom, 0px) + 96px); }',
    '.supporter-box { border: 1px solid rgba(197, 161, 90, .45); background: linear-gradient(180deg, rgba(91, 74, 42, .45), rgba(40, 33, 20, .45)); padding: 11px; margin: 8px 0 12px; }',
    '.supporter-box .supporter-title { font-family: "Do Hyeon", "Pretendard", sans-serif; font-size: 15px; color: #EAD9B1; }',
    '.supporter-box .supporter-sub { font-size: 12px; color: #D9C9A6; margin-top: 4px; line-height: 1.55; }',
    '.supporter-slot { margin-top: 8px; min-height: 44px; display: flex; align-items: center; justify-content: center; border: 1px dashed rgba(197, 161, 90, .4); color: #CFC2A2; font-size: 11.5px; text-align: center; padding: 6px 8px; }'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById('pwa-extra-style')) return;
    var st = document.createElement('style');
    st.id = 'pwa-extra-style';
    st.textContent = EXTRA_CSS;
    document.head.appendChild(st);
  }

  // ------------------------------------------------------------------
  // 4) 아이폰 사파리 "홈 화면에 추가" 배너
  // ------------------------------------------------------------------
  function isStandalone() {
    return (window.navigator.standalone === true) ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  }
  function isIosSafari() {
    var ua = navigator.userAgent || '';
    var ios = /iPad|iPhone|iPod/.test(ua) || (ua.indexOf('Macintosh') >= 0 && navigator.maxTouchPoints > 1);
    var safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|Whale|NAVER/.test(ua);
    return ios && safari;
  }
  function showA2hsBanner() {
    if (isStandalone() || !isIosSafari()) return;
    try { if (sessionStorage.getItem('gsa_a2hs_closed') === '1') return; } catch (e) {}
    if (document.getElementById('a2hs-banner')) return;
    var b = document.createElement('div');
    b.id = 'a2hs-banner';
    b.innerHTML =
      '<div class="a2hs-head"><span>📲 홈 화면에 추가하고 앱처럼 쓰기</span>' +
      '<button type="button" class="a2hs-close" aria-label="안내 닫기">✕</button></div>' +
      '<div class="a2hs-body">사파리 하단의 <b>공유(□↑)</b> 버튼을 누르고 <b>「홈 화면에 추가」</b>를 선택하면 전체 화면 앱처럼 열립니다.</div>';
    document.body.appendChild(b);
    b.querySelector('.a2hs-close').addEventListener('click', function () {
      try { sessionStorage.setItem('gsa_a2hs_closed', '1'); } catch (e) {}
      b.remove();
    });
  }

  // ------------------------------------------------------------------
  // 5) 법적 고지 모달
  // ------------------------------------------------------------------
  var LEGAL_TABS = [
    { key: 'terms', label: '이용약관' },
    { key: 'privacy', label: '개인정보처리방침' },
    { key: 'chat', label: '채팅 열람 고지' },
    { key: 'portrait', label: '초상권·셀카 심사' },
    { key: 'odds', label: '펫 확률 공개표' },
    { key: 'support', label: '후원 안내' }
  ];

  function legalHtml(key) {
    if (key === 'terms') {
      return '' +
        '<h4>제1조 (목적)</h4>' +
        '<p>본 약관은 갓생 아카데미(이하 "서비스") 이용에 관한 조건과 절차를 정합니다. 서비스는 퀘스트·학습 기록·펫 수집·광장·1:1 채팅 등 자기계발 게임 요소를 제공하는 웹 서비스입니다.</p>' +
        '<h4>제2조 (계정과 식별)</h4>' +
        '<p>서비스는 별도 회원가입 없이 브라우저에 저장된 무작위 식별 토큰으로 이용자를 구분합니다. 브라우저 데이터를 삭제하면 계정과 기록을 되찾을 수 없으니 주의하시기 바랍니다.</p>' +
        '<h4>제3조 (금지 행위)</h4>' +
        '<ul>' +
        '<li>타인을 사칭하거나 욕설·혐오·성적·불법 내용을 게시하는 행위</li>' +
        '<li>타인의 사진·개인정보를 동의 없이 올리거나 유포하는 행위</li>' +
        '<li>퀘스트 완료를 거짓으로 신고하는 등 운영을 방해하는 행위(어뷰징)</li>' +
        '<li>서비스의 정상 작동을 방해하거나 자동화 수단으로 과도한 요청을 보내는 행위</li>' +
        '</ul>' +
        '<h4>제4조 (운영자의 조치)</h4>' +
        '<p>운영자는 규정 위반이 확인되면 경고, XP·마석 회수(페널티), 게시물·사진 삭제, 채팅 이용 제한, 계정 추방 등의 조치를 할 수 있습니다. 중대한 위반은 사전 통지 없이 즉시 조치될 수 있습니다.</p>' +
        '<h4>제5조 (서비스의 변경·중단)</h4>' +
        '<p>서비스는 무료로 제공되며, 운영상·기술상 필요에 따라 내용이 변경되거나 중단될 수 있습니다. 광고 노출 등으로 운영 비용을 충당할 수 있습니다.</p>' +
        '<h4>제6조 (책임의 한계)</h4>' +
        '<p>이용자가 게시한 내용과 이용자 간 채팅의 내용에 대한 책임은 해당 이용자에게 있습니다. 서비스는 천재지변·통신 장애 등 불가항력으로 인한 손해에 대해 책임을 지지 않습니다.</p>' +
        '<h4>제7조 (준거법)</h4>' +
        '<p>본 약관은 대한민국 법률에 따르며, 분쟁은 관련 법령이 정한 관할 법원에서 다룹니다.</p>' +
        '<h4>제8조 (AI 페이스메이커 안내)</h4>' +
        '<div class="legal-note">초기 학습 동기부여를 위해 <b>AI 페이스메이커</b> 계정이 서비스 내에 함께 표시될 수 있습니다.</div>' +
        '<ul>' +
        '<li>AI 페이스메이커는 실제 이용자가 아닌 가상의 학습 캐릭터이며, 스터디 목록·프로필·채팅방에 <b>AI</b> 뱃지로 표시됩니다.</li>' +
        '<li>AI 페이스메이커는 시간표에 따라 공부 시간이 실시간으로 올라가며, 친구 요청을 보내면 즉시 자동 수락되고 1:1 채팅에서는 컨셉에 맞는 공부 응원 답장이 자동으로 전송됩니다.</li>' +
        '<li>AI 페이스메이커에게 좋아요(응원)는 무료로 누를 수 있으나, 펫 선물·재화(마석)·유료 아이템은 전송할 수 없으며 어떤 재화도 차감되지 않습니다.</li>' +
        '<li>AI 페이스메이커와의 대화 내용은 다른 이용자에게 공개되지 않으며, 운영자는 서비스 안전 목적으로 열람할 수 있습니다.</li>' +
        '</ul>' +
        '<div class="legal-note">시행일: 2026년 12월 21일 · 문의: 서비스 운영자 (마이페이지/운영국 공지 참고)</div>';
    }
    if (key === 'privacy') {
      return '' +
        '<h4>1. 수집하는 정보</h4>' +
        '<ul>' +
        '<li>닉네임, 상태 메시지, 캐릭터 파츠(아바타 설정)</li>' +
        '<li>프로필 사진(셀카) — 이용자가 직접 업로드한 경우에 한함</li>' +
        '<li>퀘스트·학습 시간·오답 노트·모험 일지·펫 보유 현황 등 서비스 이용 기록</li>' +
        '<li>1:1 채팅 내용(이용자 간 주고받은 메시지)</li>' +
        '<li>브라우저에 생성한 무작위 이용자 식별 토큰 및 운영자 코드(해당 시)</li>' +
        '</ul>' +
        '<h4>2. 이용 목적</h4>' +
        '<p>계정 구분, 상태창·실시간 스터디 목록·채팅·운영국 기능 제공, 부정 이용(어뷰징) 방지, 프로필 사진 심사, 서비스 개선에 사용합니다.</p>' +
        '<h4>3. 보관 및 파기</h4>' +
        '<p>수집한 정보는 서비스 서버의 SQLite 데이터베이스에 암호화되지 않은 형태로 저장됩니다. 운영자가 삭제하거나 서비스를 종료하면 지체 없이 파기합니다. 이용자는 인앱 기능 또는 운영자 문의로 자신의 정보 삭제를 요청할 수 있습니다.</p>' +
        '<h4>4. 제3자 제공</h4>' +
        '<p>법령에 특별한 규정이 있거나 수사기관의 적법한 요청이 없는 한, 이용자의 개인정보를 외부에 판매·제공하지 않습니다. 다만 광고 게재를 위해 Google AdSense·카카오 애드핏 등 제3자 광고 사업자가 쿠키·광고 식별자를 사용할 수 있으며, 각 사업자의 개인정보처리방침이 적용됩니다.</p>' +
        '<h4>5. 이용자의 권리</h4>' +
        '<p>이용자는 자신의 닉네임·상태 메시지·사진·채팅 등을 언제든지 수정·삭제할 수 있습니다. 셀카 사진은 프로필에서 삭제 요청 시 서버에서도 삭제됩니다.</p>' +
        '<h4>6. 아동·청소년</h4>' +
        '<p>만 14세 미만 아동은 법정대리인의 동의 없이 개인정보(특히 셀카 사진)를 입력하지 않도록 주의해 주세요.</p>' +
        '<h4>7. AI 페이스메이커</h4>' +
        '<p>스터디 목록에 함께 표시되는 AI 페이스메이커는 실제 개인의 정보가 없는 가상 계정입니다. AI 페이스메이커와 주고받은 응원 메시지는 이용자의 서비스 이용 기록으로만 저장되며 제3자에게 제공되지 않습니다.</p>' +
        '<div class="legal-note">시행일: 2026년 12월 21일 · 개인정보 보호책임자: 서비스 운영자</div>';
    }
    if (key === 'chat') {
      return '' +
        '<h4>채팅 열람 고지</h4>' +
        '<div class="legal-note">1:1 채팅은 비공개 대화가 아니라 <b>운영자가 열람할 수 있는 공간</b>입니다. 아래 내용을 확인하고 이용해 주세요.</div>' +
        '<ul>' +
        '<li>이용자 간 1:1 채팅 내용은 암호화되지 않은 상태로 서비스 서버(SQLite)에 저장됩니다.</li>' +
        '<li>운영자는 서비스 안전, 약관·운영 규정 위반(욕설, 사기, 불법 거래, 괴롭힘 등) 확인을 위해 <b>채팅 내용을 열람</b>할 수 있습니다. 운영국 탭의 「채팅 감시」 화면에서 대화 방과 메시지를 확인합니다.</li>' +
        '<li>운영자는 위반이 확인된 메시지를 삭제하거나 해당 이용자에게 페널티(경고·이용 제한·추방)를 부여할 수 있습니다.</li>' +
        '<li>운영자 외의 다른 이용자에게는 대화 내용이 공개되지 않습니다.</li>' +
        '<li><b>AI 페이스메이커</b>와의 채팅은 가상 캐릭터가 보내는 자동 응원 답장이며 실제 상담이나 조언이 아닙니다. 채팅방 상단에 <b>AI 페이스메이커</b> 뱃지가 표시됩니다.</li>' +
        '<li>주민등록번호, 계좌 비밀번호, 비밀번호, 연락처 등 <b>민감한 개인정보는 채팅에 입력하지 마세요.</b></li>' +
        '<li>화를 가라앉히고 싶다면 채팅 대신 운영국에 신고하거나 대화를 중단해 주세요.</li>' +
        '</ul>' +
        '<h4>운영국이 확인하는 정보</h4>' +
        '<p>운영자는 어뷰징·부정 완료 신고 검토를 위해 퀘스트 제목·완료 인증 문구·학습 기록 요약을 볼 수 있으며, 필요 시 페널티(XP 회수)나 마석 회수 조치를 합니다.</p>';
    }
    if (key === 'portrait') {
      return '' +
        '<h4>초상권·셀카 심사 안내</h4>' +
        '<ul>' +
        '<li>프로필 사진(셀카)은 <b>본인 사진</b> 또는 초상권자의 동의를 받은 사진만 업로드할 수 있습니다.</li>' +
        '<li>업로드된 사진은 자동으로 도트 픽셀 아트로 변환되지만, 원본과 변환본 모두 서버에 저장되며 운영자 심사를 거칩니다.</li>' +
        '<li>타인의 사진, 유명인·아이돌 사진, 성적·폭력적이거나 불법적인 사진, 광고·스팸성 이미지는 승인되지 않거나 삭제·반려될 수 있습니다.</li>' +
        '<li>사진은 운영자가 승인한 뒤에만 공개 프로필·광장에 반영됩니다. 반려 시 사유가 표시되고 사진은 삭제됩니다.</li>' +
        '<li>사진 도용으로 신고가 접수되면 즉시 비공개 처리하고, 반복 위반 시 계정 이용이 제한될 수 있습니다.</li>' +
        '<li>셀카를 올리지 않아도 서비스의 모든 기능(퀘스트·학습·펫·채팅)을 이용할 수 있습니다.</li>' +
        '</ul>' +
        '<div class="legal-note">사진 삭제 요청: 프로필 편집 → 사진 삭제, 또는 운영국 문의. 삭제 시 서버에 보관된 승인 사진과 심사 대기 사진이 함께 삭제됩니다.</div>';
    }
    if (key === 'odds') {
      return '' +
        '<h4>펫 소환(가챠) 확률 공개표</h4>' +
        '<p>펫 소환 1회 비용은 <b>마석 30개</b>, 10연뽑 비용은 <b>마석 300개</b>(남은 무료 뽑기 횟수는 먼저 차감)입니다. 등급이 먼저 확률에 따라 정해지고, 해당 등급 안의 동물 종은 동일한 확률로 배정됩니다.</p>' +
        '<table>' +
        '<thead><tr><th>등급</th><th>확률</th><th>소환 시 XP 배율</th></tr></thead>' +
        '<tbody>' +
        '<tr><td>흔함 (Common)</td><td>50%</td><td>×1.03</td></tr>' +
        '<tr><td>일반 (Uncommon)</td><td>29%</td><td>×1.06</td></tr>' +
        '<tr><td>희귀 (Rare)</td><td>14%</td><td>×1.10</td></tr>' +
        '<tr><td>영웅 (Epic)</td><td>5%</td><td>×1.18</td></tr>' +
        '<tr><td>전설 (Legendary)</td><td>1.5%</td><td>×1.30</td></tr>' +
        '<tr><td><span class="rate-myth">신화 (Mythic)</span></td><td><span class="rate-myth">0.5%</span></td><td>×1.50</td></tr>' +
        '</tbody></table>' +
        '<h4>등급별 동물 종 (총 18종)</h4>' +
        '<ul>' +
        '<li><b>흔함</b> (50%) · 뚱뚱한 집비둘기, 멍때리는 알파카, 식빵 코기 — 각 1/3</li>' +
        '<li><b>일반</b> (29%) · 턱시도 고양이, 아기 수달, 레서판다 — 각 1/3</li>' +
        '<li><b>희귀</b> (14%) · 북극여우, 아기 하프물범, 쿼카 — 각 1/3</li>' +
        '<li><b>영웅</b> (5%) · 설표, 검독수리, 백공작 — 각 1/3</li>' +
        '<li><b>전설</b> (1.5%) · 백호, 백색 신수 사슴, 그림자 기사 강민 — 각 1/3</li>' +
        '<li><b>신화</b> (0.5%) · 황금 불사조, 천년 백사, 암흑 군주 강민 — 각 1/3</li>' +
        '</ul>' +
        '<div class="legal-note">표시된 확률은 1회 소환 기준이며 합계 100%입니다(10연뽑은 1회씩 같은 확률을 적용). 확률은 게임 밸런스 조정 시 사전에 본 표를 통해 고지합니다. 펫 소환에는 현금 결제가 필요하지 않으며, 마석은 퀘스트·학습·칭호 달성으로만 얻을 수 있습니다.</div>';
    }
    if (key === 'support') {
      return '' +
        '<h4>서포터(광고 제거·후원) 안내</h4>' +
        '<div class="supporter-box">' +
        '<div class="supporter-title">😎 갓생 아카데미 서포터</div>' +
        '<div class="supporter-sub">광고 없이 더 쾌적하게 쓰고 싶다면 후원·서포터 구독으로 서버 비용을 함께해 주세요. 정식 결제 연동(Toss Payments · 포트원/아임포트 · BuyMeACoffee)은 아래 슬롯에 링크를 넣어 연결합니다.</div>' +
        '<div class="supporter-slot" id="supporter-slot">[후원 링크 / 결제 버튼 슬롯 — DEPLOY_AND_MONETIZE.md 참고]</div>' +
        '</div>' +
        '<h4>수익금은 어디에 쓰나요?</h4>' +
        '<ul>' +
        '<li>서버 호스팅·도메인 유지비</li>' +
        '<li>셀카 저장 공간 및 이미지 심사 운영</li>' +
        '<li>정기 이벤트(시즌 퀘스트·칭호·펫 추가) 운영</li>' +
        '</ul>' +
        '<p>현재 서비스는 무료로 운영되며, 사진·현금 결제가 필요한 기능은 없습니다. 유료 아이템 도입 시 이용약관과 환불 정책을 먼저 공지합니다.</p>';
    }
    return '';
  }

  function openLegal(initialKey) {
    var overlay = document.getElementById('legal-overlay');
    if (overlay) overlay.remove();
    overlay = document.createElement('div');
    overlay.id = 'legal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<div id="legal-box">' +
      '<div class="legal-head"><div class="legal-title">약관 · 안내</div>' +
      '<button type="button" class="legal-close" aria-label="닫기">✕</button></div>' +
      '<div class="legal-tabs" role="tablist"></div>' +
      '<div class="legal-body" tabindex="0"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    var tabsEl = overlay.querySelector('.legal-tabs');
    var bodyEl = overlay.querySelector('.legal-body');
    var adminHtml =
      '<div class="legal-admin">' +
      '<div class="field-label" style="margin-top:0;color:#C5A15A;font-size:11.5px;font-weight:700;">운영자(owner) 코드</div>' +
      '<div class="hint">배포 시 설정한 ADMIN_CODE를 입력하면 운영국 탭이 열립니다. (모르면 비워 두세요)</div>' +
      '<input type="password" id="legal-admin-input" autocomplete="off" placeholder="운영자 코드">' +
      '<button type="button" class="btn ghost sm" id="legal-admin-save">운영자 코드 저장</button>' +
      '<div class="legal-msg" id="legal-admin-msg"></div>' +
      '</div>';
    var current = initialKey || 'terms';
    function renderTabs() {
      tabsEl.innerHTML = '';
      LEGAL_TABS.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'legal-tab' + (t.key === current ? ' on' : '');
        b.textContent = t.label;
        b.addEventListener('click', function () { current = t.key; renderTabs(); });
        tabsEl.appendChild(b);
      });
      bodyEl.innerHTML = legalHtml(current) + (current === 'terms' || current === 'privacy' ? adminHtml : '');
      bodyEl.scrollTop = 0;
      var saveBtn = bodyEl.querySelector('#legal-admin-save');
      if (saveBtn) {
        try {
          var existing = localStorage.getItem(ADMIN_KEY) || '';
          bodyEl.querySelector('#legal-admin-input').value = existing;
        } catch (e) {}
        saveBtn.addEventListener('click', function () {
          var val = bodyEl.querySelector('#legal-admin-input').value.trim();
          var msg = bodyEl.querySelector('#legal-admin-msg');
          try {
            if (val) localStorage.setItem(ADMIN_KEY, val); else localStorage.removeItem(ADMIN_KEY);
            msg.textContent = val ? '저장했습니다. 새로고침하면 운영국 탭이 열립니다.' : '운영자 코드를 지웠습니다.';
          } catch (e) { msg.textContent = '저장할 수 없는 브라우저입니다.'; }
        });
      }
    }
    renderTabs();
    overlay.querySelector('.legal-close').addEventListener('click', function () { overlay.remove(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); }
    });
  }
  window.__openLegal = openLegal;

  // ------------------------------------------------------------------
  // 6) 초기화
  // ------------------------------------------------------------------
  ready(function () {
    injectStyle();
    getUid();
    var btn = document.getElementById('legal-btn');
    if (btn) btn.addEventListener('click', function () { openLegal('terms'); });
    var supportBtn = document.getElementById('support-btn');
    if (supportBtn) supportBtn.addEventListener('click', function () { openLegal('support'); });
    var bottomAd = document.getElementById('ad-banner-bottom');
    if (bottomAd && bottomAd.offsetHeight > 0) document.body.classList.add('has-bottom-ad');
    showA2hsBanner();
  });
})();
