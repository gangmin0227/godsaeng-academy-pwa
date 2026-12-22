(function () {
  'use strict';

  // ======================================================================
  // Constants
  // ======================================================================
  const GRADE_COLORS = { F: '#8B8478', E: '#667D75', D: '#8C9B93', C: '#B3A27C', B: '#C5A15A', A: '#E0BE74', S: '#EAD9A8' };
  const GRADE_ORDER = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
  const S_XP = 3500;
  const S_STREAK = 14;
  const PIXEL_GRIDS = [14, 18, 24];
  const DEFAULT_PIXEL_GRID = 18;

  const FALLBACK_CONFIG = {
    app: '갓생 아카데미',
    grades: [
      { key: 'F', min_xp: 0, title: '미각성자', color: '#8B8478' },
      { key: 'E', min_xp: 60, title: '각성자', color: '#667D75' },
      { key: 'D', min_xp: 180, title: '견습 훈련생', color: '#8C9B93' },
      { key: 'C', min_xp: 420, title: '정식 훈련생', color: '#B3A27C' },
      { key: 'B', min_xp: 900, title: '정예 훈련생', color: '#C5A15A' },
      { key: 'A', min_xp: 1800, title: '특급 훈련생', color: '#E0BE74' },
      { key: 'S', min_xp: 3500, title: '전설의 각성자', color: '#EAD9A8', min_streak: 14, approval: true }
    ],
    categories: [
      { key: 'study', name: '공부', icon: '📚', mult: 1.2 },
      { key: 'exercise', name: '운동', icon: '💪', mult: 1.2 },
      { key: 'reading', name: '독서', icon: '📖', mult: 1.1 },
      { key: 'create', name: '창작', icon: '🎨', mult: 1.1 },
      { key: 'self', name: '자기관리', icon: '🧘', mult: 1.0 },
      { key: 'chores', name: '집안일', icon: '🧹', mult: 0.9 },
      { key: 'etc', name: '기타', icon: '⚡', mult: 1.0 }
    ],
    daily_cap: 150,
    difficulties: [
      { key: 'low', name: '하', xp: 10, mana: 10, min_wait: 60, color: '#7D998F', desc: '가벼운 루틴' },
      { key: 'mid', name: '중', xp: 25, mana: 25, min_wait: 180, color: '#A79A7D', desc: '꾸준한 도전' },
      { key: 'high', name: '상', xp: 45, mana: 45, min_wait: 300, color: '#C5A15A', desc: '집중이 필요한 과제' },
      { key: 'extreme', name: '극한', xp: 70, mana: 70, min_wait: 600, color: '#E0BE74', desc: '한계까지 몰아붙이는 퀘스트' }
    ],
    min_wait: { floor: 60, ratio: 0.15, ceil: 300 },
    limits: { min: 2, max: 600, max_active: 15 },
    avatar_counts: { hair: 6, face: 5, outfit: 5, bg: 6 },
    abilities: [
      { key: 'wisdom', name: '지혜', icon: '📘', color: '#C5A15A', desc: '학습 세션으로 쌓이는 지식의 힘' },
      { key: 'will', name: '의지', icon: '🔥', color: '#D4B06A', desc: '퀘스트 완료로 단련되는 실행의 힘' },
      { key: 'vitality', name: '생명력', icon: '❤', color: '#7D998F', desc: '운동 퀘스트로 길러지는 생명의 힘' },
      { key: 'insight', name: '통찰', icon: '🧠', color: '#A79A7D', desc: '오답·복습 노트로 얻는 통찰' },
      { key: 'achieve', name: '성취', icon: '🏆', color: '#E0BE74', desc: '과목 목표 달성으로 쌓이는 성취' }
    ],
    study: {
      min_session_sec: 60, max_manual_min: 720, max_stopwatch_sec: 86400, max_subjects: 20,
      subject_colors: ['#E85D75', '#F59E0B', '#14B8A6', '#3B82F6', '#65A30D', '#8B5CF6', '#EC4899', '#64748B'],
      daily_goal_xp: 20, wrong_note_xp: 15, wrong_review_xp: 10,
      quest_ability_xp: { low: 10, mid: 20, high: 35, extreme: 50 },
      mock_ability_xp: { low: 25, mid: 40, high: 60, extreme: 90 }
    },
    adventure_moods: [
      { key: 'great', name: '최고', emoji: '🤩' },
      { key: 'good', name: '좋음', emoji: '😊' },
      { key: 'calm', name: '평온', emoji: '😌' },
      { key: 'tired', name: '피곤', emoji: '😪' },
      { key: 'hard', name: '힘듦', emoji: '😤' },
      { key: 'sad', name: '울적', emoji: '🥲' }
    ],
    pet: {
      gacha_cost: 30,
      gift_cost: 30,
      sell_reward: 15,
      grades: [
        { key: 'common', name: '흔함', en: 'Common', rate: 65.0, rate_text: '65%', xp_mult: 1.03, color: '#9A9282' },
        { key: 'uncommon', name: '일반', en: 'Uncommon', rate: 28.0, rate_text: '28%', xp_mult: 1.06, color: '#667D75' },
        { key: 'rare', name: '희귀', en: 'Rare', rate: 6.5, rate_text: '6.5%', xp_mult: 1.10, color: '#B3A27C' },
        { key: 'epic', name: '영웅', en: 'Epic', rate: 0.49, rate_text: '0.49%', xp_mult: 1.18, color: '#C5A15A' },
        { key: 'legendary', name: '전설', en: 'Legendary', rate: 0.009, rate_text: '0.009%', xp_mult: 1.30, color: '#E0BE74' },
        { key: 'mythic', name: '신화', en: 'Mythic', rate: 0.001, rate_text: '0.001%', xp_mult: 1.50, color: '#E8E1D2' }
      ],
      species: [
        { key: 'pigeon', name: '뚱뚱한 집비둘기', grade: 'common', desc: '간식 냄새를 맡으면 어디든 날아오는 동네 대장' },
        { key: 'alpaca', name: '멍때리는 알파카', grade: 'common', desc: '공부하는 척하며 창밖을 바라보는 알파카' },
        { key: 'corgi', name: '식빵 코기', grade: 'common', desc: '식빵처럼 납작 엎드려 책상을 지키는 코기' },
        { key: 'tuxcat', name: '턱시도 고양이', grade: 'uncommon', desc: '정장을 입은 듯 단정한 옷차림의 고양이' },
        { key: 'otter', name: '아기 수달', grade: 'uncommon', desc: '물속에서도 조용히 집중하는 아기 수달' },
        { key: 'redpanda', name: '레서판다', grade: 'uncommon', desc: '복슬복슬 꼬리로 시험운을 부르는 레서판다' },
        { key: 'arcticfox', name: '북극여우', grade: 'rare', desc: '눈처럼 흰 털로 추위를 이겨내는 북극여우' },
        { key: 'snowyowl', name: '수리부엉이', grade: 'rare', desc: '밤샘 공부를 함께하는 고요한 부엉이' },
        { key: 'blackpanther', name: '흑표범', grade: 'rare', desc: '어둠 속에서도 빛나는 집중력을 지닌 흑표범' },
        { key: 'snowleopard', name: '설표', grade: 'epic', desc: '눈산의 절벽을 가볍게 오르는 설표' },
        { key: 'goldeneagle', name: '검독수리', grade: 'epic', desc: '솟아올라 멀리 내다보는 날카로운 눈의 맹금' },
        { key: 'whitepeacock', name: '백공작', grade: 'epic', desc: '하얀 깃을 활짝 펼쳐 품위를 과시하는 백공작' },
        { key: 'whitetiger', name: '백호', grade: 'legendary', desc: '눈처럼 흰 털에 금빛 눈동자를 지닌 산신의 호랑이' },
        { key: 'whiteceerdeer', name: '백색 신수 사슴', grade: 'legendary', desc: '금빛 뿔을 지닌 백색 신수 사슴' },
        { key: 'birdofparadise', name: '극락조', grade: 'legendary', desc: '황금빛 깃을 펼쳐 보여주는 아름다운 극락조' },
        { key: 'goldenphoenix', name: '황금 불사조', grade: 'mythic', desc: '황금빛 날개로 영원한 불꽃을 지키는 신화의 새' },
        { key: 'whiteserpent', name: '천년 백사', grade: 'mythic', desc: '천 년을 살아낸 백색 영물, 금빛 비늘의 뱀' },
        { key: 'moonwolf', name: '월광 은랑', grade: 'mythic', desc: '달빛을 머금은 신화 속 은빛 늑대' }
      ],
      accessories: [
        { key: 'none', name: '없음' }, { key: 'ribbon', name: '리본' }, { key: 'glasses', name: '안경' },
        { key: 'cape', name: '망토' }, { key: 'crown', name: '왕관' }, { key: 'goldchain', name: '금목걸이' }
      ],
      affection_max: 100, name_max: 12,
      quest_xp: { low: 12, mid: 25, high: 45, extreme: 70 },
      snack_cost: 5, snack_free_daily: 1, snack_affection: 8, snack_xp: 10
    },
    titles: [
      { key: 'egg', name: '알에서 깨어난 자', icon: '🥚', tier: 'start', kind: 'auto', cond_text: '아카데미에 입학하면 자동 획득', desc: '모든 것은 알에서 시작된다.' },
      { key: 'born', name: '태어난 자', icon: '🐣', tier: 'common', kind: 'auto', cond_text: '첫 퀘스트 완료', desc: '첫 퀘스트를 격파하고 세상에 첫발을 내디뎠다.' },
      { key: 'one_leg', name: '한 발로 서기', icon: '🦵', tier: 'common', kind: 'auto', cond_text: '퀘스트 3회 완료', desc: '이제 한 발로 설 수 있다. 아직 흔들리지만.' },
      { key: 'two_legs', name: '두 발로 서는 자', icon: '🧍', tier: 'rare', kind: 'auto', cond_text: '퀘스트 5회 완료', desc: '두 발로 우뚝 섰다. 제법 각성자다워졌다.' },
      { key: 'walker', name: '아장아장 걷는 자', icon: '🚶', tier: 'rare', kind: 'auto', cond_text: '퀘스트 10회 완료', desc: '아장아장, 하지만 멈추지 않는다.' },
      { key: 'caught', name: '날먹 검거됨', icon: '🚨', tier: 'penalty', kind: 'auto', cond_text: '날먹/어뷰징 페널티 1회 이상', desc: '운영국의 레이더에 포착되었다. 반성하자.' },
      { key: 'flame', name: '불꽃의 생존자', icon: '🔥', tier: 'epic', kind: 'auto', cond_text: '7일 연속 생존 (연속 달성 7일)', desc: '7일 동안 꺼지지 않는 생존의 불꽃.' },
      { key: 'absolute', name: '절대 각성자', icon: '👑', tier: 'legendary', kind: 'auto', cond_text: 'S급 달성', desc: '아카데미의 정점, 전설의 각성자.' },
      { key: 'zoo_owner', name: '동물농장 주인', icon: '🐾', tier: 'epic', kind: 'auto', cond_text: '희귀 이상 펫 획득', desc: '희귀한 친구들이 집에 넘쳐난다.' },
      { key: 'chosen_one', name: '신수의 선택을 받은 자', icon: '✨', tier: 'mythic', kind: 'auto', cond_text: '전설/신화 펫 획득', desc: '전설과 신화 속 신수가 주인을 선택했다.' },
      { key: 'creator', name: '아카데미 창조주', icon: '🏛', tier: 'owner', kind: 'owner', cond_text: '운영자(owner) 전용', desc: '갓생 아카데미를 세운 창조주.' },
      { key: 'first_gen', name: '1기 선발대', icon: '🎖', tier: 'special', kind: 'grant', cond_text: '운영자 수여 전용', desc: '아카데미 첫 기수, 1기 선발대원.' }
    ],
    default_routines: [
      { key: 'wake', title: '기상 인증', category: 'self', difficulty: 'low', limit_min: 5 },
      { key: 'water', title: '물 500ml 마시기', category: 'self', difficulty: 'low', limit_min: 5 },
      { key: 'vocab', title: '영단어 30개', category: 'study', difficulty: 'mid', limit_min: 10 },
      { key: 'stretch', title: '스트레칭 10분', category: 'exercise', difficulty: 'low', limit_min: 5 },
      { key: 'reading', title: '독서 20페이지', category: 'reading', difficulty: 'mid', limit_min: 15 },
      { key: 'clean', title: '책상 정리', category: 'chores', difficulty: 'low', limit_min: 5 }
    ]
  };

  const AVATAR_NAMES = {
    hair: ['스파이크', '가르마', '장발', '포니테일', '금발 삐죽', '삭발'],
    face: ['무표정', '미소', '결의', '냉소', '놀람'],
    outfit: ['아카데미 교복', '후드', '헌터 갑옷', '정장', '트레이닝복'],
    bg: ['미드나잇', '오로라', '노을', '심연', '홍련', '황혼']
  };

  const QUEST_STATUS = {
    active: { label: '진행 중', cls: 'on' },
    completed: { label: '완료', cls: 'done' },
    expired: { label: '만료', cls: 'off' },
    invalidated: { label: '무효', cls: 'bad' },
    cancelled: { label: '취소', cls: 'off' }
  };

  const State = {
    cfg: FALLBACK_CONFIG,
    plaza: [],
    world: null,
    meData: null,
    role: 'member',
    tab: 'quests',
    homeShowHistory: false,
    tutStep: -1,
    offset: 0,
    chats: [],
    chatsLoaded: false,
    activeChat: null,
    chatDraft: null,
    admin: null,
    adminTab: 'users',
    adminFilter: 'all',
    plazaQuery: '',
    offline: false,
    banned: false,
    onboardShown: false,
    lastPenaltyAt: null,
    sheets: [],
    avSeq: 0,
    study: null,
    studyLoading: false,
    studyDate: null,
    studyPick: null,
    studyView: 'timer',
    studyRange: 'day',
    noteFilter: 'all',
    petDetailId: null,
    plazaFilter: 'all',
    plazaFetchedAt: 0,
    studyLiveTimer: null,
    liveTickTimer: null,
    adminChats: null
  };

  // ======================================================================
  // Tiny DOM helpers
  // ======================================================================
  function h(tag, attrs) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        const v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k === 'dataset' && typeof v === 'object') Object.assign(el.dataset, v);
        else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === 'disabled' || k === 'hidden' || k === 'checked' || k === 'readOnly') el[k] = !!v;
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (let i = 2; i < arguments.length; i++) addKids(el, arguments[i]);
    return el;
  }
  function addKids(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { for (let i = 0; i < kid.length; i++) addKids(el, kid[i]); return; }
    el.append(kid && kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  // ======================================================================
  // Formatting
  // ======================================================================
  const DTF_CLOCK = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false });
  const DTF_DAY = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', weekday: 'short' });
  const DTF_STAMP = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  const DTF_KEY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' });

  function safeFmt(fmt, ts) {
    try { return fmt.format(new Date(ts * 1000)); } catch (e) { return ''; }
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function fmtTimeStamp(ts) { return safeFmt(DTF_CLOCK, ts); }
  function fmtDay(ts) { return safeFmt(DTF_DAY, ts); }
  function fmtStamp(ts) { return safeFmt(DTF_STAMP, ts); }
  function dayKey(ts) { return safeFmt(DTF_KEY, ts); }
  function nowS() { return Date.now() / 1000 + State.offset; }
  function fmtCountdown(sec) {
    let s = Math.max(0, Math.ceil(sec));
    const hh = Math.floor(s / 3600); s -= hh * 3600;
    const mm = Math.floor(s / 60); const ss = s % 60;
    if (hh > 0) return hh + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
    return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }
  function fmtDur(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60), r = s % 60;
    if (m && r) return m + '분 ' + r + '초';
    if (m) return m + '분';
    return r + '초';
  }
  // v9 시간 표기: 2:27:05 / 44분 8초 / 오전 9:50
  function fmtHMS(sec) {
    let s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); const r = s % 60;
    return h + ':' + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }
  function fmtDurKo(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    const out = [];
    if (h) out.push(h + '시간');
    if (m) out.push(m + '분');
    if (r || !out.length) out.push(r + '초');
    return out.join(' ');
  }
  function fmtDurShort(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    if (h) return h + '시간' + (m ? ' ' + m + '분' : '');
    if (m) return m + '분';
    return s + '초';
  }
  const DTF_HMS_PARTS = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  function kstHMS(ts) {
    try {
      const parts = DTF_HMS_PARTS.formatToParts(new Date(ts * 1000));
      const o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      let hh = parseInt(o.hour, 10); if (hh === 24) hh = 0;
      return { h: hh || 0, m: parseInt(o.minute, 10) || 0, s: parseInt(o.second, 10) || 0 };
    } catch (e) {
      const d = new Date(ts * 1000);
      return { h: d.getHours(), m: d.getMinutes(), s: d.getSeconds() };
    }
  }
  function timeInputValue(ts) {
    const p = kstHMS(ts);
    return String(p.h).padStart(2, '0') + ':' + String(p.m).padStart(2, '0') + ':' + String(p.s).padStart(2, '0');
  }
  function hmKoLabel(ts) {
    const p = kstHMS(ts);
    const ampm = p.h < 12 ? '오전' : '오후';
    const h12 = p.h % 12 || 12;
    return ampm + ' ' + h12 + ':' + String(p.m).padStart(2, '0');
  }
  function parseTimeInput(v) {
    const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(v || '').trim());
    if (!m) return null;
    const hh = parseInt(m[1], 10), mm = parseInt(m[2], 10), ss = parseInt(m[3] || '0', 10);
    if (hh > 23 || mm > 59 || ss > 59) return null;
    return hh * 3600 + mm * 60 + ss;
  }
  function parseIsoUTC(iso) {
    const p = String(iso || '').split('-');
    return new Date(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)));
  }
  function addDaysISO(iso, n) {
    const d = parseIsoUTC(iso);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  const DOW_KO = ['일', '월', '화', '수', '목', '금', '토'];
  function weekDaysISO(iso) {
    const d = parseIsoUTC(iso);
    const dowMon = (d.getUTCDay() + 6) % 7;
    const mon = addDaysISO(iso, -dowMon);
    return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return addDaysISO(mon, i); });
  }
  function studyDateTitle(iso) {
    const d = parseIsoUTC(iso);
    return (d.getUTCMonth() + 1) + '. ' + d.getUTCDate() + ' (' + DOW_KO[d.getUTCDay()] + ')';
  }
  function fmtChatTime(ts) {
    if (dayKey(ts) === dayKey(nowS())) return fmtTimeStamp(ts);
    return fmtStamp(ts);
  }
  function fmtQuestStamp(ts) {
    return dayKey(ts) === dayKey(nowS()) ? fmtTimeStamp(ts) : fmtStamp(ts);
  }
  function questTimeLine(q) {
    if (!q || !q.completed_at || !q.created_at) return '';
    const sec = Math.max(0, Math.round(q.completed_at - q.created_at));
    return fmtQuestStamp(q.created_at) + ' 등록 → ' + fmtQuestStamp(q.completed_at) + ' 완료 (' + fmtDur(sec) + ' 소요)';
  }
  function clampInt(v, max) {
    v = parseInt(v, 10);
    if (isNaN(v) || v < 0) v = 0;
    if (v >= max) v = max - 1;
    return v;
  }
  function catOf(key) {
    const list = (State.cfg && State.cfg.categories) || FALLBACK_CONFIG.categories;
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return { key: 'etc', name: '기타', icon: '⚡', mult: 1.0 };
  }
  function gradeInfo(key) {
    const list = (State.cfg && State.cfg.grades) || FALLBACK_CONFIG.grades;
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return { key: key, min_xp: 0, title: '', color: GRADE_COLORS[key] || '#8b97ad' };
  }
  function gradeColor(key) { return gradeInfo(key).color || GRADE_COLORS[key] || '#8b97ad'; }
  function cfgMinWait() { return (State.cfg && State.cfg.min_wait) || FALLBACK_CONFIG.min_wait; }
  function cfgLimits() { return (State.cfg && State.cfg.limits) || FALLBACK_CONFIG.limits; }
  function cfgDailyCap() { return (State.cfg && State.cfg.daily_cap) || FALLBACK_CONFIG.daily_cap; }

  function calcMinWait(limitMin, diffKey) {
    const mw = cfgMinWait();
    const d = diffInfo(diffKey);
    const ratioWait = Math.max(mw.floor, Math.min(Math.round(limitMin * 60 * mw.ratio), mw.ceil));
    return Math.max(d.min_wait || 0, ratioWait);
  }
  function minLimitFor(diffKey) {
    const d = diffInfo(diffKey);
    return Math.max(cfgLimits().min, Math.ceil(((d.min_wait || 0) + 30) / 60));
  }
  function diffInfo(key) {
    const list = (State.cfg && State.cfg.difficulties) || FALLBACK_CONFIG.difficulties;
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return FALLBACK_CONFIG.difficulties[1];
  }
  function diffChip(key) {
    const d = diffInfo(key);
    return h('span', { class: 'diff-chip d-' + d.key, text: '난이도 ' + d.name });
  }
  function abilityInfo(key) {
    const list = (State.cfg && State.cfg.abilities) || FALLBACK_CONFIG.abilities;
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return { key: key, name: key || '', icon: '✦', color: '#C5A15A' };
  }
  function questAbilityHint(q) {
    if (q.status === 'completed' && q.ability_key) {
      const a = abilityInfo(q.ability_key);
      return a.icon + ' ' + a.name + ' +' + (q.ability_xp || 0) + ' XP';
    }
    const st = (State.cfg && State.cfg.study) || FALLBACK_CONFIG.study;
    if (q.goal_type === 'mock') return '🏆 모의고사 목표 · 완료 시 성취 +' + (((st.mock_ability_xp || {})[q.difficulty]) || 0) + ' XP';
    if (q.category === 'exercise') return '❤ 운동 퀘스트 · 완료 시 생명력 +' + (((st.quest_ability_xp || {})[q.difficulty]) || 0) + ' XP';
    return '🔥 퀘스트 완료 시 의지 +' + (((st.quest_ability_xp || {})[q.difficulty]) || 0) + ' XP';
  }
  function estimateGrade(xp) {
    const grades = (State.cfg && State.cfg.grades) || FALLBACK_CONFIG.grades;
    let g = 'F';
    for (let i = 0; i < grades.length; i++) {
      if (grades[i].key === 'S') break;
      if (xp >= grades[i].min_xp) g = grades[i].key; else break;
    }
    return g;
  }

  // ======================================================================
  // Pets / mana helpers
  // ======================================================================
  function cfgPet() {
    const p = State.cfg && State.cfg.pet;
    if (p && Array.isArray(p.grades) && Array.isArray(p.species)) return p;
    return FALLBACK_CONFIG.pet;
  }
  function petGrades() { return cfgPet().grades || FALLBACK_CONFIG.pet.grades; }
  function petGradeInfo(key) {
    const list = petGrades();
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[0];
  }
  function petSpeciesList() { return cfgPet().species || FALLBACK_CONFIG.pet.species; }
  function petSpeciesInfo(key) {
    const list = petSpeciesList();
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return { key: key, name: key || '알 수 없는 펫', grade: 'common', desc: '' };
  }
  function petMultText(m) {
    const n = Math.round(Number(m || 1) * 100) / 100;
    return '×' + String(n);
  }
  function calcPetXp(base, mult) {
    return Math.floor(Number(base || 0) * Number(mult || 1) + 0.5 + 1e-9);
  }
  function manaText(n) { return '💎 ' + fmtNum(n || 0); }

  // ---- SVG pet art (static markup; no user data goes into these strings) ----
  // v4: 실제 동물 기반 18종 (6등급 × 3종) 귀여운 수집형 펫 일러스트
  const PET_ART = {
    pigeon: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'pg" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#cfd8e6"/><stop offset=".6" stop-color="#8fa0b8"/><stop offset="1" stop-color="#5d6d86"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="28" ry="5" fill="#101522" opacity=".35"/>' +
        '<path d="M18 72 Q12 52 30 44 Q30 24 50 24 Q72 24 74 44 Q92 50 84 72 Q80 86 50 88 Q20 86 18 72 Z" fill="url(#' + p + 'pg)" stroke="#eef2f8" stroke-width="1.4" stroke-opacity=".55"/>' +
        '<path d="M40 38 Q50 44 60 38 Q56 50 50 50 Q44 50 40 38 Z" fill="#7fb0a2" opacity=".65"/>' +
        '<circle cx="38" cy="46" r="5.6" fill="#1a2233"/><circle cx="62" cy="46" r="5.6" fill="#1a2233"/>' +
        '<circle cx="40" cy="44" r="2" fill="#fff"/><circle cx="64" cy="44" r="2" fill="#fff"/>' +
        '<path d="M46 54 L50 60 L54 54 Z" fill="#f0a84c" stroke="#b87428" stroke-width="1"/>' +
        '<circle cx="28" cy="58" r="4.2" fill="#ff9db5" opacity=".55"/><circle cx="72" cy="58" r="4.2" fill="#ff9db5" opacity=".55"/>' +
        '<path d="M36 78 L34 86 M44 80 L44 88 M56 80 L56 88 M64 78 L66 86" stroke="#e89a5a" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M70 68 Q84 62 88 50 Q80 56 72 58 Z" fill="#6f7f99" stroke="#cfd8e6" stroke-width="1"/>' +
        '</svg>';
    },
    alpaca: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'ap" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fff6e6"/><stop offset=".65" stop-color="#ecdcc2"/><stop offset="1" stop-color="#cbb797"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="26" ry="5" fill="#101522" opacity=".32"/>' +
        '<path d="M22 70 Q16 44 30 32 Q24 16 38 18 Q40 6 52 14 Q64 4 68 18 Q82 16 74 32 Q86 44 78 70 Q70 86 50 86 Q30 86 22 70 Z" fill="url(#' + p + 'ap)" stroke="#fff8ec" stroke-width="1.4"/>' +
        '<path d="M34 46 Q42 44 46 50 M54 50 Q58 44 66 46" stroke="#8a7656" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="40" cy="48" r="4.6" fill="#3a3128"/><circle cx="60" cy="48" r="4.6" fill="#3a3128"/>' +
        '<circle cx="41.6" cy="46.6" r="1.7" fill="#fff"/><circle cx="61.6" cy="46.6" r="1.7" fill="#fff"/>' +
        '<ellipse cx="50" cy="58" rx="4" ry="2.8" fill="#a88e6c"/>' +
        '<path d="M46 62 Q50 65 54 62" stroke="#6e5a3e" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="30" cy="56" r="4.4" fill="#ffb3c0" opacity=".55"/><circle cx="70" cy="56" r="4.4" fill="#ffb3c0" opacity=".55"/>' +
        '<path d="M38 22 Q42 14 46 22 M52 20 Q56 12 60 20" stroke="#e6d4b6" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '</svg>';
    },
    corgi: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'cg" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffc67a"/><stop offset=".6" stop-color="#e8933c"/><stop offset="1" stop-color="#b8661e"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="30" ry="5" fill="#101522" opacity=".32"/>' +
        '<path d="M24 48 Q14 20 34 30 Q34 42 40 46 Z" fill="#d9822e" stroke="#ffd9a3" stroke-width="1.4"/>' +
        '<path d="M76 48 Q86 20 66 30 Q66 42 60 46 Z" fill="#d9822e" stroke="#ffd9a3" stroke-width="1.4"/>' +
        '<path d="M29 42 Q23 27 34 33 Z" fill="#ffb3c0"/><path d="M71 42 Q77 27 66 33 Z" fill="#ffb3c0"/>' +
        '<path d="M16 74 Q14 46 36 36 Q46 30 50 30 Q54 30 64 36 Q86 46 84 74 Q82 88 50 88 Q18 88 16 74 Z" fill="url(#' + p + 'cg)" stroke="#ffe0b0" stroke-width="1.4"/>' +
        '<path d="M50 36 Q40 50 42 70 Q50 84 58 70 Q60 50 50 36 Z" fill="#fff6e8" opacity=".95"/>' +
        '<path d="M34 52 Q40 48 45 53" stroke="#4a2c12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M55 53 Q60 48 66 52" stroke="#4a2c12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="40" cy="56" r="3.6" fill="#3a220e"/><circle cx="60" cy="56" r="3.6" fill="#3a220e"/>' +
        '<circle cx="41" cy="54.6" r="1.3" fill="#fff"/><circle cx="61" cy="54.6" r="1.3" fill="#fff"/>' +
        '<ellipse cx="50" cy="63" rx="4" ry="3" fill="#3a220e"/>' +
        '<path d="M46 67 Q50 73 54 67 Z" fill="#ff8a9c"/><path d="M50 69 L50 74" stroke="#ff8a9c" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="28" cy="64" r="4.4" fill="#ff9db5" opacity=".5"/><circle cx="72" cy="64" r="4.4" fill="#ff9db5" opacity=".5"/>' +
        '<path d="M30 78 Q50 86 70 78" stroke="#b8661e" stroke-width="1.8" fill="none" opacity=".5"/>' +
        '</svg>';
    },
    tuxcat: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'tc" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#4a556b"/><stop offset=".65" stop-color="#272f42"/><stop offset="1" stop-color="#141a28"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="25" ry="5" fill="#101522" opacity=".4"/>' +
        '<path d="M26 44 L20 14 L44 30 Z" fill="#2b3346" stroke="#aab6cc" stroke-width="1.4"/>' +
        '<path d="M74 44 L80 14 L56 30 Z" fill="#2b3346" stroke="#aab6cc" stroke-width="1.4"/>' +
        '<path d="M29 38 L26 22 L39 31 Z" fill="#ffb3c8"/><path d="M71 38 L74 22 L61 31 Z" fill="#ffb3c8"/>' +
        '<path d="M22 68 Q20 34 50 30 Q80 34 78 68 Q76 88 50 88 Q24 88 22 68 Z" fill="url(#' + p + 'tc)" stroke="#d6deea" stroke-width="1.4" stroke-opacity=".5"/>' +
        '<path d="M50 52 Q36 56 34 74 Q36 86 50 86 Q64 86 66 74 Q64 56 50 52 Z" fill="#f6f2ea"/>' +
        '<path d="M50 52 L40 60 L50 74 L60 60 Z" fill="#fff" stroke="#d8d2c4" stroke-width="1"/>' +
        '<path d="M50 58 L44 62 L50 72 L56 62 Z" fill="#c5a15a"/>' +
        '<ellipse cx="38" cy="50" rx="4.6" ry="5.4" fill="#d9e6a8"/><ellipse cx="62" cy="50" rx="4.6" ry="5.4" fill="#d9e6a8"/>' +
        '<ellipse cx="38" cy="50" rx="1.4" ry="4" fill="#1c2434"/><ellipse cx="62" cy="50" rx="1.4" ry="4" fill="#1c2434"/>' +
        '<path d="M46 62 Q50 65 54 62" stroke="#3a4358" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M50 60 L48 63 L52 63 Z" fill="#ff9db5"/>' +
        '<circle cx="30" cy="58" r="4" fill="#ffb3c8" opacity=".35"/><circle cx="70" cy="58" r="4" fill="#ffb3c8" opacity=".35"/>' +
        '<path d="M14 62 L26 64 M14 70 L26 69 M86 62 L74 64 M86 70 L74 69" stroke="#aab6cc" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>' +
        '</svg>';
    },
    otter: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'ot" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#c99a6e"/><stop offset=".65" stop-color="#9a6e48"/><stop offset="1" stop-color="#6e4a2e"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="27" ry="5" fill="#101522" opacity=".32"/>' +
        '<circle cx="22" cy="42" r="8" fill="#8a6040" stroke="#d8b48c" stroke-width="1.2"/><circle cx="78" cy="42" r="8" fill="#8a6040" stroke="#d8b48c" stroke-width="1.2"/>' +
        '<path d="M20 70 Q16 34 50 30 Q84 34 80 70 Q76 88 50 88 Q24 88 20 70 Z" fill="url(#' + p + 'ot)" stroke="#f0d8b8" stroke-width="1.4" stroke-opacity=".55"/>' +
        '<ellipse cx="50" cy="62" rx="17" ry="14" fill="#e8c9a4" opacity=".9"/>' +
        '<circle cx="38" cy="48" r="5" fill="#2a1a0e"/><circle cx="62" cy="48" r="5" fill="#2a1a0e"/>' +
        '<circle cx="39.6" cy="46.4" r="1.8" fill="#fff"/><circle cx="63.6" cy="46.4" r="1.8" fill="#fff"/>' +
        '<ellipse cx="50" cy="56" rx="4.6" ry="3.4" fill="#3a2414"/>' +
        '<path d="M44 61 Q47 64 50 61 Q53 64 56 61" stroke="#3a2414" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M26 54 L14 52 M26 58 L14 60 M74 54 L86 52 M74 58 L86 60" stroke="#f0d8b8" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' +
        '<circle cx="30" cy="56" r="4" fill="#ffb3c0" opacity=".5"/><circle cx="70" cy="56" r="4" fill="#ffb3c0" opacity=".5"/>' +
        '<path d="M40 78 Q50 74 60 78 Q58 86 50 86 Q42 86 40 78 Z" fill="#f2e4cf" stroke="#c5a15a" stroke-width="1.2"/>' +
        '<path d="M50 76 L50 86" stroke="#c5a15a" stroke-width="1.4"/>' +
        '</svg>';
    },
    redpanda: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'rp" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#f2a25c"/><stop offset=".65" stop-color="#c96f34"/><stop offset="1" stop-color="#8e4620"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="27" ry="5" fill="#101522" opacity=".32"/>' +
        '<path d="M70 78 Q96 74 92 54 Q90 42 80 44 Q86 54 76 62 Z" fill="#c96f34" stroke="#ffd0a0" stroke-width="1.2"/>' +
        '<path d="M82 60 L88 58 M84 68 L91 66" stroke="#8e4620" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M26 42 L20 14 L44 30 Z" fill="#b85e2c" stroke="#ffe0b8" stroke-width="1.4"/>' +
        '<path d="M74 42 L80 14 L56 30 Z" fill="#b85e2c" stroke="#ffe0b8" stroke-width="1.4"/>' +
        '<path d="M29 36 L26 22 L38 30 Z" fill="#fff2e0"/><path d="M71 36 L74 22 L62 30 Z" fill="#fff2e0"/>' +
        '<path d="M22 66 Q20 32 50 30 Q80 32 78 66 Q76 86 50 86 Q24 86 22 66 Z" fill="url(#' + p + 'rp)" stroke="#ffe0b8" stroke-width="1.4" stroke-opacity=".55"/>' +
        '<path d="M28 52 Q34 44 44 48 Q50 58 44 70 Q32 70 28 60 Z" fill="#fff2e0"/>' +
        '<path d="M72 52 Q66 44 56 48 Q50 58 56 70 Q68 70 72 60 Z" fill="#fff2e0"/>' +
        '<circle cx="39" cy="53" r="4.4" fill="#2a160c"/><circle cx="61" cy="53" r="4.4" fill="#2a160c"/>' +
        '<circle cx="40.4" cy="51.6" r="1.6" fill="#fff"/><circle cx="62.4" cy="51.6" r="1.6" fill="#fff"/>' +
        '<ellipse cx="50" cy="62" rx="4.4" ry="3.2" fill="#2a160c"/>' +
        '<path d="M46 67 Q50 70 54 67" stroke="#2a160c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="31" cy="62" r="3.6" fill="#ffb3c0" opacity=".55"/><circle cx="69" cy="62" r="3.6" fill="#ffb3c0" opacity=".55"/>' +
        '</svg>';
    },
    arcticfox: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'af" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe0f0"/></linearGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="27" ry="5" fill="#101522" opacity=".28"/>' +
        '<path d="M24 42 L18 12 L44 30 Z" fill="#eef6ff" stroke="#b9d2ea" stroke-width="1.4"/>' +
        '<path d="M76 42 L82 12 L56 30 Z" fill="#eef6ff" stroke="#b9d2ea" stroke-width="1.4"/>' +
        '<path d="M27 36 L24 21 L37 30 Z" fill="#9fc4e6"/><path d="M73 36 L76 21 L63 30 Z" fill="#9fc4e6"/>' +
        '<path d="M22 68 Q20 34 50 30 Q80 34 78 68 Q76 88 50 88 Q24 88 22 68 Z" fill="url(#' + p + 'af)" stroke="#ffffff" stroke-width="1.4"/>' +
        '<path d="M50 50 Q36 54 34 72 Q38 84 50 84 Q62 84 66 72 Q64 54 50 50 Z" fill="#f4f9ff"/>' +
        '<path d="M36 52 Q42 48 46 53" stroke="#3a4a60" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M54 53 Q58 48 64 52" stroke="#3a4a60" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="40" cy="56" r="3.6" fill="#2a3a52"/><circle cx="60" cy="56" r="3.6" fill="#2a3a52"/>' +
        '<circle cx="41" cy="54.6" r="1.3" fill="#fff"/><circle cx="61" cy="54.6" r="1.3" fill="#fff"/>' +
        '<path d="M47 64 L50 67 L53 64 Z" fill="#3a4a60"/>' +
        '<path d="M50 67 L50 71 M50 71 Q46 74 43 71 M50 71 Q54 74 57 71" stroke="#3a4a60" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="28" cy="62" r="4" fill="#ffb3c8" opacity=".5"/><circle cx="72" cy="62" r="4" fill="#ffb3c8" opacity=".5"/>' +
        '<path d="M76 70 Q92 68 90 52 Q86 60 78 62 Z" fill="#eef6ff" stroke="#b9d2ea" stroke-width="1.2"/>' +
        '</svg>';
    },
    snowyowl: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'so" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#dbe4ee"/><stop offset="1" stop-color="#9fb0c4"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="25" ry="5" fill="#101522" opacity=".3"/>' +
        '<path d="M24 36 Q20 16 34 24 Q31 30 33 38 Z" fill="#c2cedc" stroke="#ffffff" stroke-width="1.2"/>' +
        '<path d="M76 36 Q80 16 66 24 Q69 30 67 38 Z" fill="#c2cedc" stroke="#ffffff" stroke-width="1.2"/>' +
        '<ellipse cx="50" cy="56" rx="30" ry="32" fill="url(#' + p + 'so)" stroke="#ffffff" stroke-width="1.4"/>' +
        '<path d="M26 62 Q20 76 30 84 Q34 74 36 64 Z" fill="#c2cedc" opacity=".7"/><path d="M74 62 Q80 76 70 84 Q66 74 64 64 Z" fill="#c2cedc" opacity=".7"/>' +
        '<circle cx="38" cy="50" r="11.5" fill="#1c2c3e" stroke="#e0be74" stroke-width="2.2"/>' +
        '<circle cx="62" cy="50" r="11.5" fill="#1c2c3e" stroke="#e0be74" stroke-width="2.2"/>' +
        '<circle cx="38" cy="50" r="4.8" fill="#f0c866"/><circle cx="62" cy="50" r="4.8" fill="#f0c866"/>' +
        '<circle cx="39.4" cy="48.6" r="1.7" fill="#fff"/><circle cx="63.4" cy="48.6" r="1.7" fill="#fff"/>' +
        '<path d="M50 56 L45 63 L55 63 Z" fill="#f0a84c" stroke="#b87428" stroke-width="1"/>' +
        '<path d="M40 76 Q50 82 60 76" stroke="#9fb0c4" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M42 34 L44 38 L48 40 L44 42 L42 46 L40 42 L36 40 L40 38 Z" fill="#fff3c8"/>' +
        '</svg>';
    },
    blackpanther: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'bp" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#4a4e63"/><stop offset=".65" stop-color="#262938"/><stop offset="1" stop-color="#12141f"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="26" ry="5" fill="#101522" opacity=".4"/>' +
        '<path d="M26 42 L20 16 L44 30 Z" fill="#232636" stroke="#8c93aa" stroke-width="1.3"/>' +
        '<path d="M74 42 L80 16 L56 30 Z" fill="#232636" stroke="#8c93aa" stroke-width="1.3"/>' +
        '<path d="M29 37 L26 24 L38 31 Z" fill="#8a6f8a"/><path d="M71 37 L74 24 L62 31 Z" fill="#8a6f8a"/>' +
        '<path d="M20 68 Q18 34 50 30 Q82 34 80 68 Q78 88 50 88 Q22 88 20 68 Z" fill="url(#' + p + 'bp)" stroke="#b0b6c8" stroke-width="1.3" stroke-opacity=".45"/>' +
        '<g fill="#6c7088" opacity=".55"><circle cx="30" cy="40" r="2.2"/><circle cx="64" cy="38" r="1.8"/><circle cx="70" cy="60" r="2"/><circle cx="28" cy="62" r="1.6"/></g>' +
        '<ellipse cx="38" cy="52" rx="5.4" ry="4.4" fill="#f0c866"/><ellipse cx="62" cy="52" rx="5.4" ry="4.4" fill="#f0c866"/>' +
        '<ellipse cx="38" cy="52" rx="1.6" ry="3.4" fill="#1a1c28"/><ellipse cx="62" cy="52" rx="1.6" ry="3.4" fill="#1a1c28"/>' +
        '<circle cx="39.4" cy="50.4" r="1.2" fill="#fff"/><circle cx="63.4" cy="50.4" r="1.2" fill="#fff"/>' +
        '<ellipse cx="50" cy="62" rx="4.2" ry="3" fill="#2f3246"/>' +
        '<path d="M45 67 Q50 71 55 67" stroke="#8c93aa" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M30 64 L16 62 M30 68 L16 70 M70 64 L84 62 M70 68 L84 70" stroke="#b0b6c8" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>' +
        '</svg>';
    },
    snowleopard: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'sl" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#f4f7fb"/><stop offset=".65" stop-color="#c9d4e0"/><stop offset="1" stop-color="#94a3b8"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="26" ry="5" fill="#101522" opacity=".3"/>' +
        '<path d="M26 42 L21 18 L44 30 Z" fill="#c2cedc" stroke="#ffffff" stroke-width="1.3"/>' +
        '<path d="M74 42 L79 18 L56 30 Z" fill="#c2cedc" stroke="#ffffff" stroke-width="1.3"/>' +
        '<path d="M29 37 L26 25 L38 31 Z" fill="#8fa1b8"/><path d="M71 37 L74 25 L62 31 Z" fill="#8fa1b8"/>' +
        '<path d="M21 68 Q19 34 50 30 Q81 34 79 68 Q77 88 50 88 Q23 88 21 68 Z" fill="url(#' + p + 'sl)" stroke="#ffffff" stroke-width="1.4"/>' +
        '<g fill="none" stroke="#6f7f96" stroke-width="1.8" opacity=".7"><circle cx="30" cy="42" r="3"/><circle cx="66" cy="40" r="2.6"/><circle cx="72" cy="62" r="2.8"/><circle cx="27" cy="64" r="2.4"/><circle cx="50" cy="36" r="2.2"/></g>' +
        '<ellipse cx="38" cy="52" rx="5" ry="4.6" fill="#3a6a8a"/><ellipse cx="62" cy="52" rx="5" ry="4.6" fill="#3a6a8a"/>' +
        '<ellipse cx="38" cy="52" rx="1.5" ry="3.4" fill="#17222e"/><ellipse cx="62" cy="52" rx="1.5" ry="3.4" fill="#17222e"/>' +
        '<circle cx="39.4" cy="50.4" r="1.2" fill="#fff"/><circle cx="63.4" cy="50.4" r="1.2" fill="#fff"/>' +
        '<path d="M46 62 L50 65 L54 62 Z" fill="#5a6a82"/>' +
        '<path d="M50 65 L50 69 M50 69 Q46 72 43 69 M50 69 Q54 72 57 69" stroke="#5a6a82" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="29" cy="60" r="3.6" fill="#ffb3c8" opacity=".5"/><circle cx="71" cy="60" r="3.6" fill="#ffb3c8" opacity=".5"/>' +
        '<path d="M78 72 Q96 70 92 52 Q88 62 80 64 Z" fill="#dfe8f2" stroke="#ffffff" stroke-width="1.2"/>' +
        '</svg>';
    },
    goldeneagle: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'ge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b970"/><stop offset="1" stop-color="#8a5e2a"/></linearGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="28" ry="5" fill="#110e08" opacity=".35"/>' +
        '<path d="M26 58 Q4 42 8 20 Q26 30 38 46 Z" fill="#a8793c" stroke="#f2d39a" stroke-width="1.4"/>' +
        '<path d="M74 58 Q96 42 92 20 Q74 30 62 46 Z" fill="#a8793c" stroke="#f2d39a" stroke-width="1.4"/>' +
        '<path d="M20 46 L12 30 M28 50 L20 34 M80 46 L88 30 M72 50 L80 34" stroke="#7a5424" stroke-width="1.6"/>' +
        '<ellipse cx="50" cy="56" rx="25" ry="28" fill="url(#' + p + 'ge)" stroke="#ffe9b8" stroke-width="1.4"/>' +
        '<path d="M32 42 Q38 30 50 32 Q62 30 68 42 Q60 48 50 46 Q40 48 32 42 Z" fill="#fff4d8" opacity=".85"/>' +
        '<path d="M35 52 Q41 48 46 53" stroke="#2e1c08" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M54 53 Q59 48 65 52" stroke="#2e1c08" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="41" cy="56" r="3.6" fill="#2a1806"/><circle cx="59" cy="56" r="3.6" fill="#2a1806"/>' +
        '<circle cx="42" cy="54.6" r="1.3" fill="#fff"/><circle cx="60" cy="54.6" r="1.3" fill="#fff"/>' +
        '<path d="M44 62 Q50 60 56 62 L50 72 Z" fill="#f0a84c" stroke="#b87428" stroke-width="1.4"/>' +
        '<path d="M50 40 L52 45 L57 46 L52 48 L50 53 L48 48 L43 46 L48 45 Z" fill="#fff1c2"/>' +
        '<path d="M40 80 L36 88 M50 82 L50 90 M60 80 L64 88" stroke="#e0be74" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';
    },
    whitepeacock: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'wp" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef2f4"/><stop offset="1" stop-color="#c2d0d6"/></radialGradient></defs>' +
        '<ellipse cx="50" cy="89" rx="28" ry="5" fill="#101522" opacity=".25"/>' +
        '<g stroke="#e6d9b8" stroke-width="1.4" fill="#f6f8f8">' +
        '<path d="M50 66 Q14 56 10 24 Q28 34 40 52 Z"/><path d="M50 66 Q86 56 90 24 Q72 34 60 52 Z"/>' +
        '<path d="M50 68 Q20 74 14 94 Q34 84 44 72 Z"/><path d="M50 68 Q80 74 86 94 Q66 84 56 72 Z"/>' +
        '</g>' +
        '<g fill="#c5a15a" opacity=".8"><circle cx="18" cy="34" r="2.4"/><circle cx="82" cy="34" r="2.4"/><circle cx="24" cy="82" r="2.2"/><circle cx="76" cy="82" r="2.2"/></g>' +
        '<ellipse cx="50" cy="56" rx="18" ry="20" fill="url(#' + p + 'wp)" stroke="#ffffff" stroke-width="1.4"/>' +
        '<path d="M42 24 Q44 12 48 18 Q50 8 52 18 Q56 12 58 24 Q50 20 50 28 Q50 20 42 24 Z" fill="#e0be74" stroke="#fff1c8" stroke-width="1"/>' +
        '<circle cx="43" cy="52" r="3.4" fill="#2a3040"/><circle cx="57" cy="52" r="3.4" fill="#2a3040"/>' +
        '<circle cx="44.2" cy="50.8" r="1.2" fill="#fff"/><circle cx="58.2" cy="50.8" r="1.2" fill="#fff"/>' +
        '<path d="M46 60 L50 64 L54 60 Z" fill="#e0be74"/>' +
        '<path d="M40 76 L36 86 M50 78 L50 88 M60 76 L64 86" stroke="#c5a15a" stroke-width="2.6" stroke-linecap="round"/>' +
        '</svg>';
    },
    whitetiger: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'wt" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef1f6"/><stop offset="1" stop-color="#c2cad8"/></radialGradient></defs>' +
        '<circle cx="50" cy="52" r="44" fill="#e0be74" opacity=".16"/>' +
        '<ellipse cx="50" cy="89" rx="27" ry="5" fill="#101522" opacity=".3"/>' +
        '<path d="M24 42 L18 14 L44 30 Z" fill="#eef2f8" stroke="#c5a15a" stroke-width="1.5"/>' +
        '<path d="M76 42 L82 14 L56 30 Z" fill="#eef2f8" stroke="#c5a15a" stroke-width="1.5"/>' +
        '<path d="M27 36 L24 22 L37 30 Z" fill="#f0b7c0"/><path d="M73 36 L76 22 L63 30 Z" fill="#f0b7c0"/>' +
        '<path d="M20 68 Q18 34 50 30 Q82 34 80 68 Q78 88 50 88 Q22 88 20 68 Z" fill="url(#' + p + 'wt)" stroke="#e0be74" stroke-width="1.6"/>' +
        '<g stroke="#3d4658" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M42 34 L46 42 M50 32 L50 42 M58 34 L54 42"/><path d="M24 58 L32 60 M24 66 L32 66 M76 58 L68 60 M76 66 L68 66"/></g>' +
        '<ellipse cx="38" cy="52" rx="5.4" ry="4.8" fill="#c9972f"/><ellipse cx="62" cy="52" rx="5.4" ry="4.8" fill="#c9972f"/>' +
        '<ellipse cx="38" cy="52" rx="1.7" ry="3.6" fill="#1a1408"/><ellipse cx="62" cy="52" rx="1.7" ry="3.6" fill="#1a1408"/>' +
        '<circle cx="39.4" cy="50.4" r="1.3" fill="#fff"/><circle cx="63.4" cy="50.4" r="1.3" fill="#fff"/>' +
        '<path d="M46 62 L50 65 L54 62 Z" fill="#3d4658"/>' +
        '<path d="M50 65 L50 69 M50 69 Q46 72 43 69 M50 69 Q54 72 57 69" stroke="#3d4658" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
        '<circle cx="29" cy="60" r="4" fill="#ffb3c8" opacity=".5"/><circle cx="71" cy="60" r="4" fill="#ffb3c8" opacity=".5"/>' +
        '<path d="M50 28 L52 33 L57 34 L52 36 L50 41 L48 36 L43 34 L48 33 Z" fill="#e0be74"/>' +
        '</svg>';
    },
    whiteceerdeer: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><radialGradient id="' + p + 'wd" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f2f0e6"/><stop offset="1" stop-color="#d2c9b4"/></radialGradient></defs>' +
        '<circle cx="50" cy="52" r="44" fill="#c5a15a" opacity=".16"/>' +
        '<ellipse cx="50" cy="89" rx="26" ry="5" fill="#101522" opacity=".28"/>' +
        '<g stroke="#c5a15a" stroke-width="3.4" fill="none" stroke-linecap="round">' +
        '<path d="M36 30 Q28 18 22 10 M30 22 L20 22 M26 16 L30 8"/>' +
        '<path d="M64 30 Q72 18 78 10 M70 22 L80 22 M74 16 L70 8"/>' +
        '</g>' +
        '<g fill="#e8d9a8"><circle cx="22" cy="10" r="2.6"/><circle cx="78" cy="10" r="2.6"/><circle cx="30" cy="22" r="1.8"/><circle cx="70" cy="22" r="1.8"/></g>' +
        '<ellipse cx="27" cy="44" rx="8" ry="5" fill="#f4f1e8" stroke="#d8cfba" stroke-width="1.2" transform="rotate(-28 27 44)"/>' +
        '<ellipse cx="73" cy="44" rx="8" ry="5" fill="#f4f1e8" stroke="#d8cfba" stroke-width="1.2" transform="rotate(28 73 44)"/>' +
        '<path d="M22 68 Q20 36 50 32 Q80 36 78 68 Q76 88 50 88 Q24 88 22 68 Z" fill="url(#' + p + 'wd)" stroke="#e0be74" stroke-width="1.5"/>' +
        '<ellipse cx="50" cy="66" rx="13" ry="11" fill="#fffaf0" opacity=".9"/>' +
        '<path d="M34 52 Q40 48 45 53" stroke="#4a3a22" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M55 53 Q60 48 66 52" stroke="#4a3a22" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="40" cy="56" r="3.8" fill="#3a2c18"/><circle cx="60" cy="56" r="3.8" fill="#3a2c18"/>' +
        '<circle cx="41" cy="54.6" r="1.4" fill="#fff"/><circle cx="61" cy="54.6" r="1.4" fill="#fff"/>' +
        '<ellipse cx="50" cy="64" rx="3.4" ry="2.4" fill="#b88a6a"/>' +
        '<path d="M46 68 Q50 71 54 68" stroke="#7a5a3a" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
        '<circle cx="30" cy="62" r="3.8" fill="#ffb3c8" opacity=".5"/><circle cx="70" cy="62" r="3.8" fill="#ffb3c8" opacity=".5"/>' +
        '<circle cx="50" cy="40" r="2.4" fill="#e0be74"/>' +
        '</svg>';
    },
    birdofparadise: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'bp2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#e0be74"/><stop offset="1" stop-color="#b07e2c"/></linearGradient></defs>' +
        '<circle cx="50" cy="52" r="44" fill="#e0be74" opacity=".16"/>' +
        '<ellipse cx="50" cy="89" rx="24" ry="5" fill="#101522" opacity=".3"/>' +
        '<path d="M52 66 Q86 76 96 50 Q84 58 76 48 Q88 40 90 24 Q74 38 62 52 Z" fill="#e6b85c" stroke="#fff0c0" stroke-width="1.2"/>' +
        '<path d="M52 68 Q82 88 74 98 Q62 86 54 78 Z" fill="#f2d38a" stroke="#fff0c0" stroke-width="1.1"/>' +
        '<ellipse cx="44" cy="58" rx="22" ry="24" fill="url(#' + p + 'bp2)" stroke="#fff3cc" stroke-width="1.5"/>' +
        '<path d="M36 30 Q38 16 44 22 Q46 10 50 22 Q54 16 56 30 Q46 26 46 34 Q46 26 36 30 Z" fill="#ffd76a" stroke="#fff3cc" stroke-width="1"/>' +
        '<circle cx="37" cy="54" r="3.8" fill="#2a2008"/><circle cx="53" cy="54" r="3.8" fill="#2a2008"/>' +
        '<circle cx="38.2" cy="52.6" r="1.4" fill="#fff"/><circle cx="54.2" cy="52.6" r="1.4" fill="#fff"/>' +
        '<path d="M41 62 L45 67 L49 62 Z" fill="#e07a3c" stroke="#a8501c" stroke-width="1"/>' +
        '<circle cx="29" cy="60" r="3.8" fill="#ffb3c8" opacity=".6"/><circle cx="59" cy="60" r="3.8" fill="#ffb3c8" opacity=".5"/>' +
        '<path d="M36 80 L32 88 M44 82 L44 90" stroke="#c5a15a" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M74 30 L76 36 L82 38 L76 40 L74 46 L72 40 L66 38 L72 36 Z" fill="#fff3c8"/>' +
        '</svg>';
    },
    goldenphoenix: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c2"/><stop offset=".5" stop-color="#e8b64a"/><stop offset="1" stop-color="#c56a1c"/></linearGradient><linearGradient id="' + p + 'gf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e07a2c"/><stop offset=".6" stop-color="#f2c96a"/><stop offset="1" stop-color="#fff6d4"/></linearGradient></defs>' +
        '<circle cx="50" cy="52" r="45" fill="#e0be74" opacity=".18"/>' +
        '<path d="M50 60 Q10 62 4 26 Q24 40 38 36 Q28 18 20 4 Q40 16 46 40 Z" fill="url(#' + p + 'gf)" stroke="#fff0c2" stroke-width="1"/>' +
        '<path d="M50 60 Q90 62 96 26 Q76 40 62 36 Q72 18 80 4 Q60 16 54 40 Z" fill="url(#' + p + 'gf)" stroke="#fff0c2" stroke-width="1"/>' +
        '<path d="M50 44 Q28 50 24 78 Q36 86 50 80 Q64 86 76 78 Q72 50 50 44 Z" fill="url(#' + p + 'gp)" stroke="#fff3cc" stroke-width="1.3"/>' +
        '<circle cx="50" cy="40" r="15" fill="url(#' + p + 'gp)" stroke="#fff3cc" stroke-width="1.3"/>' +
        '<path d="M44 26 Q46 12 50 18 Q54 8 58 24 Q52 22 50 28 Z" fill="#fff3c2" stroke="#e0be74" stroke-width="1"/>' +
        '<path d="M42 38 Q46 35 49 38" stroke="#5a3208" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M51 38 Q55 35 59 38" stroke="#5a3208" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M50 41 L46 46 L54 46 Z" fill="#fff0a8" stroke="#c07a1c" stroke-width="1"/>' +
        '<path d="M50 80 Q44 90 36 94 M50 80 Q50 92 50 98 M50 80 Q56 90 64 94" stroke="#f2c96a" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
        '<g fill="#fff6d4"><circle cx="78" cy="18" r="2"/><circle cx="22" cy="22" r="1.8"/><circle cx="88" cy="48" r="1.5"/><circle cx="12" cy="48" r="1.4"/></g>' +
        '</svg>';
    },
    whiteserpent: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f0ead8"/><stop offset="1" stop-color="#c9bfa2"/></linearGradient></defs>' +
        '<circle cx="50" cy="52" r="44" fill="#e8e1d2" opacity=".12"/>' +
        '<ellipse cx="50" cy="90" rx="30" ry="5" fill="#101522" opacity=".28"/>' +
        '<path d="M22 86 Q8 70 20 58 Q34 48 34 30 Q34 14 52 12 Q72 12 76 30 Q80 48 66 58 Q56 66 58 86 Z" fill="url(#' + p + 'ws)" stroke="#e0be74" stroke-width="1.5"/>' +
        '<g fill="none" stroke="#c5a15a" stroke-width="1.6" opacity=".75"><path d="M30 74 Q46 80 60 72"/><path d="M26 62 Q40 68 54 60"/><path d="M34 50 Q48 56 66 48"/></g>' +
        '<ellipse cx="42" cy="34" rx="4.6" ry="5.2" fill="#c9972f"/><ellipse cx="62" cy="34" rx="4.6" ry="5.2" fill="#c9972f"/>' +
        '<ellipse cx="42" cy="34" rx="1.4" ry="4" fill="#1a1408"/><ellipse cx="62" cy="34" rx="1.4" ry="4" fill="#1a1408"/>' +
        '<circle cx="43.4" cy="32.4" r="1.3" fill="#fff"/><circle cx="63.4" cy="32.4" r="1.3" fill="#fff"/>' +
        '<circle cx="33" cy="42" r="3.6" fill="#ffb3c8" opacity=".55"/><circle cx="71" cy="42" r="3.6" fill="#ffb3c8" opacity=".55"/>' +
        '<path d="M50 46 L50 54 M50 54 L46 58 M50 54 L54 58" stroke="#c98c76" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M44 22 L46 26 L50 27 L46 29 L44 33 L42 29 L38 27 L42 26 Z" fill="#e0be74"/>' +
        '</svg>';
    },
    moonwolf: function (p) {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + p + 'mw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5fb"/><stop offset=".55" stop-color="#b8c4da"/><stop offset="1" stop-color="#6c7c9e"/></linearGradient></defs>' +
        '<circle cx="50" cy="52" r="44" fill="#e8e1d2" opacity=".12"/>' +
        '<path d="M76 18 Q86 26 84 38 Q78 30 72 28 Q78 24 76 18 Z" fill="#f0e4c0" opacity=".9"/>' +
        '<ellipse cx="50" cy="89" rx="26" ry="5" fill="#101522" opacity=".32"/>' +
        '<path d="M24 40 L18 10 L44 28 Z" fill="#8ea0c4" stroke="#eef3ff" stroke-width="1.3"/>' +
        '<path d="M76 40 L82 10 L56 28 Z" fill="#8ea0c4" stroke="#eef3ff" stroke-width="1.3"/>' +
        '<path d="M27 35 L23 19 L37 29 Z" fill="#3a4a6a"/><path d="M73 35 L77 19 L63 29 Z" fill="#3a4a6a"/>' +
        '<path d="M22 66 Q20 32 50 28 Q80 32 78 66 Q76 88 50 88 Q24 88 22 66 Z" fill="url(#' + p + 'mw)" stroke="#ffffff" stroke-width="1.4"/>' +
        '<path d="M50 50 Q38 52 36 68 Q40 82 50 84 Q60 82 64 68 Q62 52 50 50 Z" fill="#f6f9ff"/>' +
        '<path d="M36 54 L46 58 L37 61 Z" fill="#c9a75a" stroke="#3a4a6a" stroke-width="1"/><path d="M64 54 L54 58 L63 61 Z" fill="#c9a75a" stroke="#3a4a6a" stroke-width="1"/>' +
        '<circle cx="41" cy="58" r="1.8" fill="#1c2438"/><circle cx="59" cy="58" r="1.8" fill="#1c2438"/>' +
        '<path d="M50 62 L45 68 L50 72 L55 68 Z" fill="#3a4a6a"/>' +
        '<path d="M50 72 L50 76 M50 76 Q46 79 43 76 M50 76 Q54 79 57 76" stroke="#3a4a6a" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="30" cy="62" r="3.6" fill="#ffb3c8" opacity=".5"/><circle cx="70" cy="62" r="3.6" fill="#ffb3c8" opacity=".5"/>' +
        '<path d="M50 14 L51.6 18 L56 19.6 L51.6 21.2 L50 25 L48.4 21.2 L44 19.6 L48.4 18 Z" fill="#fff3c8"/>' +
        '</svg>';
    }
  };

  // ---- 장식(accessory) 오버레이 — 100x100 좌표계에서 펫 위에 실제로 씌워진다 ----
  const ACCESSORY_ART = {
    ribbon: function () {
      return '<g><path d="M62 22 Q54 12 58 26 Q54 34 66 28 Z" fill="#C98C76" stroke="#F2D9CC" stroke-width="1.4"/><path d="M68 22 Q78 12 74 26 Q78 34 64 28 Z" fill="#C98C76" stroke="#F2D9CC" stroke-width="1.4"/><circle cx="65" cy="25" r="4" fill="#E7A98F" stroke="#FFF" stroke-width="1.2"/></g>';
    },
    glasses: function () {
      return '<g fill="none" stroke="#C5A15A" stroke-width="3"><circle cx="39" cy="53" r="10.5" fill="rgba(232,225,210,.16)"/><circle cx="61" cy="53" r="10.5" fill="rgba(232,225,210,.16)"/><path d="M49.5 53 L50.5 53"/><path d="M28.5 51 L21 48 M71.5 51 L79 48"/></g><g fill="#fff" opacity=".65"><circle cx="35" cy="49" r="2"/><circle cx="57" cy="49" r="2"/></g>';
    },
    cape: function () {
      return '<g><path d="M22 62 Q6 76 10 94 Q26 88 40 86 L44 66 Z" fill="#8E3B32" stroke="#E0BE74" stroke-width="2"/><path d="M78 62 Q94 76 90 94 Q74 88 60 86 L56 66 Z" fill="#8E3B32" stroke="#E0BE74" stroke-width="2"/><path d="M28 70 Q16 80 18 88" stroke="#E0BE74" stroke-width="1.4" fill="none" opacity=".7"/><path d="M72 70 Q84 80 82 88" stroke="#E0BE74" stroke-width="1.4" fill="none" opacity=".7"/></g>';
    },
    crown: function () {
      return '<g><path d="M34 26 L37 8 L44 18 L50 6 L56 18 L63 8 L66 26 Z" fill="#C5A15A" stroke="#F6E9C5" stroke-width="1.6" stroke-linejoin="round"/><rect x="34" y="24" width="32" height="6" rx="3" fill="#E0BE74" stroke="#F6E9C5" stroke-width="1.2"/><circle cx="50" cy="20" r="2.6" fill="#C98C76"/><circle cx="40" cy="21" r="1.8" fill="#8FA79E"/><circle cx="60" cy="21" r="1.8" fill="#8FA79E"/><circle cx="50" cy="8" r="2" fill="#FFF6DF"/></g>';
    },
    goldchain: function () {
      return '<g fill="none" stroke="#C5A15A" stroke-width="3" stroke-dasharray="4 2.5" stroke-linecap="round"><path d="M30 76 Q50 88 70 76"/></g><path d="M50 82 L54 88 L50 94 L46 88 Z" fill="#E0BE74" stroke="#FFF6DF" stroke-width="1.4"/>';
    }
  };

  function petSVG(speciesKey, size, accessory) {
    const fn = PET_ART[speciesKey] || PET_ART.pigeon;
    const wrap = h('span', { class: 'pet-art' });
    if (size) { wrap.style.width = size + 'px'; wrap.style.height = size + 'px'; }
    wrap.innerHTML = fn('p' + (++State.avSeq) + '_');
    const accFn = (accessory && accessory !== 'none' && ACCESSORY_ART[accessory]) ? ACCESSORY_ART[accessory] : null;
    if (accFn) {
      const overlay = document.createElement('span');
      overlay.className = 'pet-acc';
      overlay.innerHTML = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + accFn() + '</svg>';
      wrap.append(overlay);
    }
    return wrap;
  }

  function petMiniEl(pet, size) {
    if (!pet) return null;
    const g = petGradeInfo(pet.grade);
    const sz = size || 30;
    const el = h('span', { class: 'pet-mini pg-' + pet.grade, title: '[' + g.name + '] ' + (pet.name || '') });
    el.style.width = sz + 'px';
    el.style.height = sz + 'px';
    el.append(petSVG(pet.species, Math.max(12, sz - 4), pet.accessory));
    el.append(h('span', { class: 'pet-mini-grade', text: (g.name || '?').slice(0, 1) }));
    return el;
  }

  function petCornerBadge(pet, size) {
    if (!pet) return null;
    return h('span', { class: 'pet-corner' }, petMiniEl(pet, size || 32));
  }

  function petGradeTag(gradeKey) {
    const g = petGradeInfo(gradeKey);
    return h('span', { class: 'pet-grade-tag pg-' + g.key, text: g.name });
  }

  function isLiked(uid) {
    const ids = State.meData && Array.isArray(State.meData.liked_ids) ? State.meData.liked_ids : [];
    return ids.indexOf(uid) >= 0;
  }
  function isFriendUser(uid) {
    const fs = State.meData && Array.isArray(State.meData.friends) ? State.meData.friends : [];
    return fs.some(function (f) { return f.id === uid; });
  }
  function isBlockedUser(uid) {
    const bs = State.meData && Array.isArray(State.meData.blocks) ? State.meData.blocks : [];
    return bs.some(function (b) { return b.id === uid; });
  }
  function blockConfirmBody(target) {
    return target.nickname + '님을 차단할까요? 차단하면 친구 관계가 해제되고 서로 1:1 채팅·친구 요청·펫 선물을 할 수 없습니다. 광장과 친구 목록에서도 서로 보이지 않습니다.';
  }
  function confirmBlockUser(target, onDone) {
    openConfirm({
      title: '차단', body: blockConfirmBody(target), confirmLabel: '차단', cancelLabel: '취소', danger: true, focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/block', { target_id: target.id });
        if (!res.ok) { toast(res.message || '차단하지 못했습니다.', 'warn'); return false; }
        toast(res.message || (target.nickname + '님을 차단했습니다.'), 'ok');
        if (State.activeChat && State.activeChat.peer && State.activeChat.peer.id === target.id) {
          State.activeChat.blockedByMe = true;
          State.activeChat.blockedByThem = false;
          State.activeChat.canChat = false;
        }
        if (State.chatDraft && State.chatDraft.peerId === target.id) State.chatDraft = { peerId: target.id, text: '' };
        await refreshMe();
        await loadChats();
        if (typeof onDone === 'function') await onDone(res);
        renderAll();
        return true;
      }
    });
  }
  async function unblockUser(target, onDone) {
    const res = await api('POST', 'api/unblock', { target_id: target.id });
    if (!res.ok) { toast(res.message || '차단을 해제하지 못했습니다.', 'warn'); return false; }
    toast(res.message || '차단을 해제했습니다.', 'ok');
    if (State.activeChat && State.activeChat.peer && State.activeChat.peer.id === target.id) {
      State.activeChat.blockedByMe = false;
      State.activeChat.canChat = !State.activeChat.blockedByThem;
    }
    await refreshMe();
    await loadChats();
    if (typeof onDone === 'function') await onDone(res);
    renderAll();
    return true;
  }

  // ======================================================================
  // Avatar SVG parts
  // ======================================================================
  const BG_DEFS = [
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1533"/><stop offset="1" stop-color="#263a78"/></linearGradient>',
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#05222c"/><stop offset="1" stop-color="#0e6d6a"/></linearGradient>',
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0b2e"/><stop offset="0.55" stop-color="#6b2447"/><stop offset="1" stop-color="#d06a45"/></linearGradient>',
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03101c"/><stop offset="1" stop-color="#0a4052"/></linearGradient>',
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0610"/><stop offset="1" stop-color="#741234"/></linearGradient>',
    '<linearGradient id="{p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1206"/><stop offset="1" stop-color="#6a4a12"/></linearGradient>'
  ];
  const BG_FX = [
    '<g fill="#cfe4ff" opacity=".8"><circle cx="30" cy="28" r="1.4"/><circle cx="168" cy="40" r="1.1"/><circle cx="152" cy="22" r="0.9"/><circle cx="44" cy="62" r="0.8"/><circle cx="178" cy="120" r="1.2"/><circle cx="20" cy="130" r="1"/></g>',
    '<path d="M-10 60 Q50 20 110 55 T210 40 L210 0 L-10 0 Z" fill="#3df2c8" opacity=".2"/><path d="M-10 40 Q70 80 140 35 T210 60 L210 0 L-10 0 Z" fill="#54b8ff" opacity=".16"/>',
    '<circle cx="100" cy="150" r="52" fill="#ffb36b" opacity=".28"/><circle cx="100" cy="150" r="30" fill="#ffd9a0" opacity=".34"/>',
    '<g fill="none" stroke="#4fe6ff" opacity=".22"><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="52"/><circle cx="100" cy="100" r="34"/></g>',
    '<g fill="#ff6a7a" opacity=".55"><circle cx="34" cy="46" r="2"/><circle cx="162" cy="70" r="2.6"/><circle cx="150" cy="148" r="1.8"/><circle cx="48" cy="120" r="1.4"/><circle cx="176" cy="168" r="2"/></g>',
    '<g stroke="#ffd27a" stroke-width="1" opacity=".22"><line x1="0" y1="40" x2="200" y2="40"/><line x1="0" y1="70" x2="200" y2="70"/><line x1="0" y1="100" x2="200" y2="100"/></g>'
  ];

  const HAIR = [
    { // 0 스파이크
      back: '',
      front: '<path d="M60 92 Q54 62 70 46 L68 30 L84 40 L92 22 L102 38 L114 20 L120 40 L138 32 L134 50 Q148 64 140 92 Q138 70 126 62 Q112 56 100 56 Q84 56 74 62 Q62 70 60 92 Z" fill="#1a1e33"/><path d="M92 22 L102 38 L114 20 L120 40 L138 32 L134 50 Q128 44 118 44 Q112 36 102 46 Q96 34 92 22 Z" fill="#2a3252" opacity=".9"/>'
    },
    { // 1 가르마
      back: '',
      front: '<path d="M60 94 Q56 46 100 42 Q144 46 140 94 Q137 72 122 66 Q110 62 104 50 Q102 64 88 68 Q70 72 60 94 Z" fill="#1c2440"/><path d="M100 44 Q124 48 134 74" stroke="#3c4d86" stroke-width="2" fill="none" opacity=".8"/>'
    },
    { // 2 장발
      back: '<path d="M56 82 Q54 36 100 34 Q146 36 144 82 L148 166 Q138 172 126 166 L124 96 L76 96 L74 166 Q62 172 52 166 Z" fill="#aab7dc"/>',
      front: '<path d="M58 90 Q56 42 100 40 Q144 42 142 90 Q136 70 120 64 Q106 60 100 54 Q94 60 80 64 Q64 70 58 90 Z" fill="#cfd8f5"/><path d="M100 42 Q118 48 126 70" stroke="#eef2ff" stroke-width="2" fill="none" opacity=".7"/>'
    },
    { // 3 포니테일
      back: '<path d="M134 66 Q174 68 174 112 Q166 136 148 144 Q158 112 134 98 Z" fill="#7a2233"/>',
      front: '<path d="M60 92 Q56 44 100 42 Q144 44 140 92 Q136 70 120 64 Q108 62 100 54 Q88 62 74 66 Q64 72 60 92 Z" fill="#8a2639"/><path d="M98 44 Q118 48 128 68" stroke="#c04a5e" stroke-width="2" fill="none" opacity=".7"/>'
    },
    { // 4 금발 삐죽
      back: '',
      front: '<path d="M58 94 Q52 48 100 42 Q148 48 142 94 Q136 74 126 68 Q118 60 112 66 Q106 56 100 64 Q94 56 88 66 Q82 60 74 68 Q64 74 58 94 Z" fill="#d8b55a"/><path d="M84 50 Q100 42 116 50" stroke="#f3dc9a" stroke-width="2.4" fill="none" opacity=".85"/>'
    },
    { // 5 삭발
      back: '',
      front: '<path d="M64 82 Q68 50 100 48 Q132 50 136 82 Q122 66 100 66 Q78 66 64 82 Z" fill="#23283d"/>'
    }
  ];

  const FACES = [
    // 0 무표정
    '<g stroke="#1b1f33" stroke-width="3" stroke-linecap="round" fill="none"><path d="M77 85 L92 85"/><path d="M108 85 L123 85"/><path d="M92 108 L108 108"/></g><circle cx="85" cy="86" r="2.2" fill="#1b1f33"/><circle cx="115" cy="86" r="2.2" fill="#1b1f33"/>',
    // 1 미소
    '<g stroke="#1b1f33" stroke-width="3" stroke-linecap="round" fill="none"><path d="M77 88 Q84 80 92 88"/><path d="M108 88 Q116 80 123 88"/><path d="M91 105 Q100 114 109 105"/></g>',
    // 2 결의
    '<g stroke="#1b1f33" stroke-width="3" stroke-linecap="round" fill="none"><path d="M76 79 L92 83"/><path d="M124 79 L108 83"/><ellipse cx="85" cy="90" rx="5" ry="4.2" fill="#fff" stroke-width="2"/><ellipse cx="115" cy="90" rx="5" ry="4.2" fill="#fff" stroke-width="2"/><path d="M92 108 L108 108"/></g><circle cx="86" cy="90" r="2.2" fill="#1b1f33"/><circle cx="114" cy="90" r="2.2" fill="#1b1f33"/>',
    // 3 냉소
    '<g stroke="#1b1f33" stroke-width="3" stroke-linecap="round" fill="none"><path d="M76 84 L92 84"/><path d="M108 84 L124 84"/><path d="M80 92 Q85 90 90 92" stroke-width="2"/><path d="M110 92 Q115 90 120 92" stroke-width="2"/><path d="M92 107 Q101 112 110 104"/></g>',
    // 4 놀람
    '<g stroke="#1b1f33" stroke-width="3" stroke-linecap="round" fill="none"><path d="M78 78 Q85 74 92 78"/><path d="M108 78 Q115 74 122 78"/><circle cx="85" cy="90" r="5.5" fill="#fff" stroke-width="2"/><circle cx="115" cy="90" r="5.5" fill="#fff" stroke-width="2"/><ellipse cx="100" cy="109" rx="4.5" ry="5.5" fill="#1b1f33" stroke="none"/></g><circle cx="85" cy="90" r="2.2" fill="#1b1f33"/><circle cx="115" cy="90" r="2.2" fill="#1b1f33"/>'
  ];

  const OUTFITS = [
    // 0 아카데미 교복
    '<path d="M46 200 L58 164 Q66 146 100 142 Q134 146 142 164 L154 200 Z" fill="#141c3a"/><path d="M46 200 L58 164 Q64 150 82 145 L84 200 Z" fill="#0d132a"/><path d="M154 200 L142 164 Q136 150 118 145 L116 200 Z" fill="#0d132a"/><path d="M86 142 L100 164 L114 142 L108 138 L100 148 L92 138 Z" fill="#f2f6ff"/><path d="M100 150 L96 158 L100 196 L104 158 Z" fill="#35d6e6"/><circle cx="100" cy="158" r="3" fill="#ffd15c"/><path d="M58 164 L72 200" stroke="#2a3a6e" stroke-width="1.5" fill="none"/><path d="M142 164 L128 200" stroke="#2a3a6e" stroke-width="1.5" fill="none"/><path d="M60 168 L74 164" stroke="#ffd15c" stroke-width="2"/>',
    // 1 후드
    '<path d="M46 200 L58 164 Q66 146 100 142 Q134 146 142 164 L154 200 Z" fill="#3a3558"/><path d="M74 148 Q100 170 126 148 L132 158 Q100 182 68 158 Z" fill="#4b4570"/><path d="M84 150 L84 200 L116 200 L116 150 Q100 166 84 150 Z" fill="#2b2745"/><line x1="94" y1="160" x2="92" y2="196" stroke="#d8d4f0" stroke-width="2"/><line x1="106" y1="160" x2="108" y2="196" stroke="#d8d4f0" stroke-width="2"/><circle cx="92" cy="197" r="2.4" fill="#d8d4f0"/><circle cx="108" cy="197" r="2.4" fill="#d8d4f0"/>',
    // 2 헌터 갑옷
    '<path d="M42 200 L56 162 Q64 144 100 140 Q136 144 144 162 L158 200 Z" fill="#1d2733"/><path d="M44 162 Q60 142 82 144 L78 170 L54 174 Z" fill="#33465a"/><path d="M156 162 Q140 142 118 144 L122 170 L146 174 Z" fill="#33465a"/><path d="M78 146 L100 162 L122 146 L118 200 L82 200 Z" fill="#26374a"/><path d="M100 162 L100 200" stroke="#49e0ff" stroke-width="2"/><path d="M84 172 L96 176" stroke="#49e0ff" stroke-width="2"/><path d="M116 172 L104 176" stroke="#49e0ff" stroke-width="2"/><circle cx="100" cy="156" r="5" fill="#49e0ff"/><circle cx="100" cy="156" r="2.4" fill="#d7fbff"/>',
    // 3 정장
    '<path d="M46 200 L58 164 Q66 146 100 142 Q134 146 142 164 L154 200 Z" fill="#14151d"/><path d="M86 142 L100 172 L114 142 L108 138 L100 152 L92 138 Z" fill="#f5f5f7"/><path d="M100 154 L96 162 L100 198 L104 162 Z" fill="#c9314f"/><path d="M66 150 L84 146 L86 200 L60 200 Z" fill="#1e2030"/><path d="M134 150 L116 146 L114 200 L140 200 Z" fill="#1e2030"/>',
    // 4 트레이닝복
    '<path d="M46 200 L58 164 Q66 146 100 142 Q134 146 142 164 L154 200 Z" fill="#123a4a"/><path d="M100 144 L100 200" stroke="#0b222c" stroke-width="2"/><path d="M58 164 Q66 148 92 144 L92 150 Q70 154 64 170 Z" fill="#35d6e6"/><path d="M142 164 Q134 148 108 144 L108 150 Q130 154 136 170 Z" fill="#35d6e6"/><line x1="76" y1="156" x2="68" y2="200" stroke="#f2f6ff" stroke-width="2.5"/><line x1="124" y1="156" x2="132" y2="200" stroke="#f2f6ff" stroke-width="2.5"/>'
  ];

  function auraParts(grade, p) {
    if (grade === 'F') return { defs: '', back: '', front: '' };
    const col = gradeColor(grade);
    const lvl = Math.max(0, GRADE_ORDER.indexOf(grade));
    let defs = '<radialGradient id="' + p + 'au"><stop offset="0" stop-color="' + col + '" stop-opacity=".75"/><stop offset=".6" stop-color="' + col + '" stop-opacity=".22"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient>';
    let back = '<circle cx="100" cy="100" r="' + (62 + lvl * 4) + '" fill="url(#' + p + 'au)" opacity="' + (0.35 + lvl * 0.07).toFixed(2) + '"/>';
    if (lvl >= 2) back += '<circle cx="100" cy="100" r="78" fill="none" stroke="' + col + '" stroke-width="2.5" opacity=".55"/>';
    if (lvl >= 3) back += '<circle cx="100" cy="100" r="86" fill="none" stroke="' + col + '" stroke-width="1" opacity=".45" stroke-dasharray="3 6"/>';
    if (lvl >= 4) {
      let rays = '';
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const x1 = (100 + Math.cos(a) * 72).toFixed(1), y1 = (100 + Math.sin(a) * 72).toFixed(1);
        const x2 = (100 + Math.cos(a) * 92).toFixed(1), y2 = (100 + Math.sin(a) * 92).toFixed(1);
        rays += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
      }
      back += rays;
    }
    let front = '';
    if (grade === 'S') {
      front += '<g class="av-spin"><circle cx="100" cy="100" r="91" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="10 7" opacity=".9"/><circle cx="100" cy="100" r="97" fill="none" stroke="#ffd15c" stroke-width="1.5" stroke-dasharray="2 8" opacity=".85"/></g>';
      front += '<path d="M84 31 L92 15 L100 27 L108 15 L116 31 L112 39 L88 39 Z" fill="#ffd15c" stroke="#fff2c4" stroke-width="1.2"/>';
      front += '<g fill="#ffe28a"><circle cx="30" cy="44" r="2.2"/><circle cx="172" cy="60" r="2.6"/><circle cx="160" cy="160" r="2"/><circle cx="38" cy="150" r="1.6"/></g>';
    }
    if (grade === 'A') {
      front += '<path d="M28 118 Q14 96 30 76" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><path d="M24 132 Q6 104 24 70" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/><path d="M172 118 Q186 96 170 76" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><path d="M176 132 Q194 104 176 70" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>';
    }
    return { defs: defs, back: back, front: front };
  }

  function avatarSVG(av, grade, key) {
    const p = 'a' + key + '_';
    const hairIdx = clampInt(av && av.hair, HAIR.length);
    const faceIdx = clampInt(av && av.face, FACES.length);
    const outfitIdx = clampInt(av && av.outfit, OUTFITS.length);
    const bgIdx = clampInt(av && av.bg, BG_DEFS.length);
    const hair = HAIR[hairIdx];
    const aura = auraParts(grade || 'F', p);
    const defs = '<defs>' + BG_DEFS[bgIdx].replace(/\{p\}/g, p) +
      '<radialGradient id="' + p + 'skin" cx=".42" cy=".35" r=".85"><stop offset="0" stop-color="#f6d3b3"/><stop offset="1" stop-color="#e0ad84"/></radialGradient>' +
      aura.defs + '</defs>';
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      defs +
      '<rect width="200" height="200" fill="url(#' + p + 'bg)"/>' +
      BG_FX[bgIdx] +
      aura.back +
      '<rect x="90" y="114" width="20" height="30" rx="9" fill="#d9a37c"/>' +
      OUTFITS[outfitIdx] +
      (hair.back || '') +
      '<circle cx="63" cy="90" r="7" fill="#e7b88f"/><circle cx="137" cy="90" r="7" fill="#e7b88f"/>' +
      '<circle cx="100" cy="86" r="38" fill="url(#' + p + 'skin)"/>' +
      FACES[faceIdx] +
      hair.front +
      aura.front +
      '</svg>';
  }

  function avatarEl(u, size) {
    const grade = (u && u.grade) || 'F';
    const wrap = h('div', { class: 'avatar g-' + grade });
    wrap.style.width = size + 'px';
    wrap.style.height = size + 'px';
    const fallback = function () {
      clear(wrap);
      const d = document.createElement('div');
      d.className = 'av-svg';
      d.innerHTML = avatarSVG((u && u.avatar) || null, grade, ++State.avSeq);
      wrap.append(d);
    };
    if (u && u.use_photo && (u.photo || u.id)) {
      const frame = h('div', { class: 'av-frame' });
      const img = document.createElement('img');
      img.alt = '';
      img.addEventListener('error', function () { fallback(); }, { once: true });
      img.src = u.photo ? u.photo : ('api/photo/' + u.id);
      frame.append(img);
      wrap.append(frame);
    } else {
      fallback();
    }
    return wrap;
  }

  function gradeBadge(grade, title) {
    const b = h('span', { class: 'grade-badge gb-' + grade });
    b.append(h('b', { class: 'gb-letter', text: grade }));
    if (title) b.append(h('span', { class: 'gb-title', text: title }));
    return b;
  }

  // ---- v4: 칭호 배지 ----
  function titlesConfig() {
    return (State.cfg && Array.isArray(State.cfg.titles) && State.cfg.titles.length) ? State.cfg.titles : (FALLBACK_CONFIG.titles || []);
  }
  function titleBadge(t, cls) {
    if (!t || !t.key) return null;
    const b = h('span', {
      class: 'title-badge' + (cls ? ' ' + cls : '') + ' tier-' + (t.tier || 'common'),
      title: (t.desc || '') + (t.cond_text ? ' · ' + t.cond_text : '')
    });
    b.append(h('span', { class: 'tb-ico', text: t.icon || '🏷' }));
    b.append(h('span', { class: 'tb-nm', text: t.name || '' }));
    return b;
  }

  function sysHead(left, right) {
    const s = h('div', { class: 'sys-head' });
    s.append(h('span', { text: left }));
    if (right) s.append(h('span', { class: 'sh-r', text: right }));
    return s;
  }

  // ======================================================================
  // API
  // ======================================================================
  async function api(method, path, body) {
    const opts = { method: method, headers: {}, credentials: 'same-origin' };
    if (typeof window.__pwaAuthHeaders === 'function') {
      try { Object.assign(opts.headers, window.__pwaAuthHeaders() || {}); } catch (e) {}
    }
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    let res;
    try { res = await fetch(path, opts); }
    catch (e) { return { ok: false, error: 'network', message: '백엔드에 연결할 수 없습니다.' }; }
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!data || typeof data !== 'object') data = { ok: false, error: 'bad_response', message: '응답을 읽을 수 없습니다.' };
    data._status = res.status;
    if (data.error === 'banned') showBanned(data.message || '아카데미에서 추방된 계정입니다.');
    return data;
  }

  // ======================================================================
  // Toasts
  // ======================================================================
  function toast(text, kind) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const t = h('div', { class: 'toast' + (kind ? ' ' + kind : ''), text: String(text || '') });
    root.append(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { if (t.parentNode) t.remove(); }, 280); }, 2700);
  }

  // ======================================================================
  // Sheets / confirm
  // ======================================================================
  function openSheet(title, bodyEl, opts) {
    opts = opts || {};
    const root = document.getElementById('sheet-root');
    const overlay = h('div', { class: 'overlay' + (opts.center ? ' center' : '') });
    const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' });
    const handle = { overlay: overlay, sheet: sheet, content: null };
    if (opts.noHeader !== true) {
      const head = h('div', { class: 'sheet-head' });
      const titles = h('div', { class: 'sheet-titles' });
      if (opts.tag) titles.append(h('div', { class: 'sys-tag', text: '[ ' + opts.tag + ' ]' }));
      titles.append(h('h3', { class: 'sheet-title', text: String(title || '') }));
      head.append(titles);
      if (!opts.noClose) head.append(h('button', { class: 'icon-btn sheet-close', 'aria-label': '닫기', onclick: function () { closeSheet(handle); }, html: closeIcon() }));
      sheet.append(head);
    }
    const content = h('div', { class: 'sheet-body' });
    if (Array.isArray(bodyEl)) bodyEl.forEach(function (x) { if (x) content.append(x); });
    else if (bodyEl) content.append(bodyEl);
    sheet.append(content);
    overlay.append(sheet);
    if (opts.dismissible !== false) {
      overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSheet(handle); });
    }
    root.append(overlay);
    document.body.classList.add('no-scroll');
    handle.content = content;
    handle.dismissible = opts.dismissible !== false;
    handle.setBusy = function (b) { overlay.classList.toggle('busy', !!b); };
    State.sheets.push(handle);
    return handle;
  }
  function closeSheet(handle) {
    if (!handle) handle = State.sheets[State.sheets.length - 1];
    if (!handle) return;
    const i = State.sheets.indexOf(handle);
    if (i >= 0) State.sheets.splice(i, 1);
    if (handle.overlay && handle.overlay.parentNode) handle.overlay.remove();
    if (!State.sheets.length) document.body.classList.remove('no-scroll');
  }
  function closeAllSheets() {
    State.sheets.slice().forEach(function (s) { closeSheet(s); });
  }
  function closeIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  }
  function backIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  }

  function openConfirm(opts) {
    opts = opts || {};
    const root = document.getElementById('confirm-root');
    clear(root);
    const overlay = h('div', { class: 'overlay center' });
    const sheet = h('div', { class: 'sheet confirm-sheet', role: 'alertdialog', 'aria-modal': 'true' });
    sheet.append(h('div', { class: 'sys-tag', text: '[ SYSTEM ]' }));
    sheet.append(h('h3', { class: 'sheet-title', text: String(opts.title || '확인') }));
    if (opts.body) sheet.append(h('p', { class: 'confirm-body', text: String(opts.body) }));
    let input = null;
    if (opts.input) {
      if (opts.inputLabel) sheet.append(h('label', { class: 'field-label', text: opts.inputLabel }));
      input = h('input', { class: 'input', type: 'text', maxlength: String(opts.inputMax || 60), placeholder: opts.inputPlaceholder || '', value: opts.inputValue || '' });
      sheet.append(input);
    }
    const row = h('div', { class: 'btn-row confirm-row' });
    const cancel = h('button', { class: 'btn ghost', text: opts.cancelLabel || '취소' });
    const ok = h('button', { class: 'btn ' + (opts.danger ? 'danger' : 'primary'), text: opts.confirmLabel || '확인' });
    row.append(cancel, ok);
    sheet.append(row);
    overlay.append(sheet);
    root.append(overlay);
    const close = function () { clear(root); };
    cancel.addEventListener('click', close);
    ok.addEventListener('click', async function () {
      if (ok.disabled) return;
      ok.disabled = true; cancel.disabled = true;
      const prev = ok.textContent; ok.textContent = '처리 중...';
      let done = true;
      try { done = await opts.onConfirm(input ? input.value : undefined); }
      catch (e) { done = false; toast('처리 중 오류가 발생했습니다.', 'warn'); }
      ok.disabled = false; cancel.disabled = false; ok.textContent = prev;
      if (done !== false) close();
    });
    if (input && opts.focusInput !== false) setTimeout(function () { try { input.focus(); } catch (e) {} }, 80);
  }

  // ======================================================================
  // Me loading
  // ======================================================================
  async function loadMe(opts) {
    opts = opts || {};
    const res = await api('GET', 'api/me');
    if (!res.ok) {
      if (res.error === 'network') { State.offline = true; renderAll(); }
      else if (res.error !== 'banned') toast(res.message || '상태를 불러오지 못했습니다.', 'warn');
      return res;
    }
    applyMe(res);
    return res;
  }
  function applyMe(res) {
    State.meData = res;
    State.role = res.role === 'owner' ? 'owner' : 'member';
    State.offset = (res.now || Date.now() / 1000) - Date.now() / 1000;
    State.offline = false;
    const adminTabBtn = document.getElementById('tab-admin');
    if (adminTabBtn) adminTabBtn.hidden = State.role !== 'owner';
    if (State.tab === 'admin' && State.role !== 'owner') State.tab = 'quests';
    renderAll();
    if (!res.me.onboarded && !State.onboardShown) {
      State.onboardShown = true;
      setTimeout(function () { openEditor({ onboard: true }); }, 280);
    }
    if (res.me.onboarded) setTimeout(maybeShowHomeTutorial, 650);
    if (res.penalty && res.penalty.active && res.penalty.at && State.lastPenaltyAt !== res.penalty.at) {
      State.lastPenaltyAt = res.penalty.at;
      setTimeout(function () {
        toast('[ 시스템 경고 ] 어뷰징 페널티 -' + res.penalty.amount + ' XP — ' + res.penalty.note, 'warn');
      }, 420);
    }
    const newTitles = res.titles && Array.isArray(res.titles.new) ? res.titles.new : [];
    newTitles.forEach(function (t, i) {
      setTimeout(function () {
        toast('[ 칭호 해금 ] ' + (t.icon || '🏷') + ' ' + t.name + ' 획득!', 'ok');
      }, 300 + i * 400);
    });
  }
  async function refreshMe(opts) {
    const res = await api('GET', 'api/me');
    if (res.ok) applyMe(res);
    else if (res.error === 'network') { State.offline = true; renderAll(); }
    return res;
  }

  // ======================================================================
  // Chrome: topbar, tabs, boot
  // ======================================================================
  function applyWide() {
    if (window.innerWidth >= 760) document.documentElement.setAttribute('data-wide', '');
    else document.documentElement.removeAttribute('data-wide');
  }

  function initChrome() {
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { switchTab(btn.getAttribute('data-tab')); });
    });
    const brand = document.getElementById('brand-btn');
    brand.addEventListener('click', function () { switchTab('quests'); });
    brand.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); switchTab('quests'); } });
    document.getElementById('sync-btn').addEventListener('click', manualSync);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const confirmRoot = document.getElementById('confirm-root');
        if (confirmRoot && confirmRoot.firstChild) { clear(confirmRoot); return; }
        const top = State.sheets[State.sheets.length - 1];
        if (top && top.dismissible !== false) closeSheet(top);
      }
    });
  }

  function renderAll() {
    renderTopStatus();
    renderTabbar();
    renderView();
  }

  function renderTopStatus() {
    const root = document.getElementById('top-status');
    if (!root) return;
    clear(root);
    if (State.banned) { root.append(h('span', { class: 'tag banned', text: '추방됨' })); return; }
    if (State.offline) { root.append(h('span', { class: 'top-pill', text: '공개 광장' })); return; }
    if (!State.meData) { root.append(h('span', { class: 'top-pill mono', text: 'SYNCING...' })); return; }
    const me = State.meData.me;
    const pill = h('button', { class: 'top-pill', onclick: function () { switchTab('status'); } });
    pill.append(h('span', { class: 'tp-grade gb-' + me.grade, text: me.grade }));
    pill.append(h('span', { class: 'tp-name', text: me.nickname }));
    if (State.meData.penalty && State.meData.penalty.active) pill.append(h('span', { class: 'penalty-dot', text: '⚠' }));
    pill.append(h('span', { class: 'mono dim', text: fmtNum(me.xp) + ' XP' }));
    root.append(pill);
  }

  function renderTabbar() {
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      const t = btn.getAttribute('data-tab');
      const on = t === State.tab || (t === 'plaza' && State.tab === 'chat');
      btn.classList.toggle('active', on);
    });
    const unread = State.meData && State.meData.stats ? State.meData.stats.unread || 0 : 0;
    const badge = document.getElementById('chat-badge');
    if (badge) {
      badge.hidden = unread <= 0;
      badge.textContent = unread > 99 ? '99+' : String(unread);
    }
    document.querySelectorAll('.chat-sub-badge').forEach(function (b) {
      b.hidden = unread <= 0;
      b.textContent = unread > 99 ? '99+' : String(unread);
    });
    const petBadge = document.getElementById('pet-badge');
    if (petBadge) {
      const gifts = State.meData && typeof State.meData.unread_gifts === 'number' ? State.meData.unread_gifts : 0;
      petBadge.hidden = gifts <= 0;
      petBadge.textContent = gifts > 99 ? '99+' : String(gifts);
    }
    const plazaBadge = document.getElementById('plaza-badge');
    if (plazaBadge) {
      const reqIn = State.meData && State.meData.stats ? State.meData.stats.friend_requests_in || 0 : 0;
      plazaBadge.hidden = reqIn <= 0;
      plazaBadge.textContent = reqIn > 99 ? '99+' : String(reqIn);
    }
  }

  function renderView() {
    const tabs = ['status', 'quests', 'study', 'plaza', 'pets', 'chat', 'admin'];
    tabs.forEach(function (t) {
      const sec = document.getElementById('view-' + t);
      if (!sec) return;
      const on = State.tab === t;
      sec.hidden = !on;
      sec.classList.toggle('active', on);
    });
    if (State.banned) return;
    if (State.tab === 'status') renderStatus();
    else if (State.tab === 'quests') renderQuests();
    else if (State.tab === 'study') renderStudy();
    else if (State.tab === 'plaza') renderPlaza();
    else if (State.tab === 'pets') renderPets();
    else if (State.tab === 'chat') renderChat();
    else if (State.tab === 'admin') renderAdmin();
  }

  function switchTab(tab) {
    if (tab === 'admin' && State.role !== 'owner') return;
    if (State.tab === 'plaza' && tab !== 'plaza') stopStudyLivePoll();
    if (State.tab === 'chat' && tab !== 'chat') stopChatPoll();
    State.tab = tab;
    if (tab === 'plaza') refreshPlaza();
    if (tab === 'chat') { if (State.activeChat) { /* keep thread */ } else loadChats(); }
    if (tab === 'admin') { renderView(); loadAdmin(true); return; }
    if (tab === 'study') { renderAll(); loadStudy(State.studyDate || null); return; }
    if ((tab === 'status' || tab === 'quests' || tab === 'pets') && State.meData) refreshMe().catch(function () {});
    renderAll();
    if (tab === 'quests') setTimeout(maybeShowHomeTutorial, 500);
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  async function manualSync() {
    const btn = document.getElementById('sync-btn');
    if (btn) btn.classList.add('spinning');
    try {
      if (!State.meData) await loadMe();
      else await refreshMe();
      await refreshPlaza(false);
      if (State.tab === 'chat' && !State.activeChat) await loadChats();
      if (State.tab === 'admin' && State.role === 'owner') await loadAdmin(true);
      if (!State.offline && !State.banned) toast('[ 시스템 ] 최신 상태로 동기화했습니다.', 'ok');
    } finally {
      setTimeout(function () { if (btn) btn.classList.remove('spinning'); }, 350);
    }
  }

  async function refreshPlaza(rerender) {
    const res = await api('GET', 'api/load');
    if (res.ok) {
      if (res.config && Array.isArray(res.config.grades)) State.cfg = res.config;
      const at = Date.now() / 1000;
      State.plazaFetchedAt = at;
      State.plaza = (res.plaza || []).map(function (u) { u._fetchedAt = at; return u; });
      State.world = res.world || null;
      if (State.tab === 'plaza') {
        if (rerender === false) renderPlazaList();
        else renderPlaza();
      }
    }
    return res;
  }

  // ======================================================================
  // Shared small pieces
  // ======================================================================
  function gradeBadgeNoTitle(grade) { return gradeBadge(grade, ''); }

  function statCell(label, value, ico, sub) {
    const c = h('div', { class: 'stat-cell' });
    c.append(h('div', { class: 'stat-head' }, h('span', { text: ico }), h('span', { text: label })));
    c.append(h('div', { class: 'stat-val', text: value }));
    if (sub) c.append(h('div', { class: 'stat-sub', text: sub }));
    return c;
  }

  function condRow(label, ok, note) {
    const r = h('div', { class: 'cond-row ' + (ok ? 'ok' : 'no') });
    r.append(h('span', { class: 'cond-mark', text: ok ? '✓' : '✕' }));
    r.append(h('span', { text: label }));
    if (note) r.append(h('span', { class: 'cond-note', text: note }));
    return r;
  }

  function loadingPanel(msg) {
    return h('div', { class: 'sys empty-panel' }, h('div', { class: 'loading-line', text: msg || '불러오는 중...' }));
  }

  function offlineNotice() {
    const el = h('div', { class: 'sys empty-panel' });
    el.append(h('div', { class: 'locked-icon', text: '🌙' }));
    el.append(h('div', { class: 'locked-title', text: '공개 화면으로 열렸습니다' }));
    el.append(h('div', { class: 'locked-sub', text: '개인 상태창 · 퀘스트 · 채팅은 Pickle 앱에서 미니앱을 열면 백엔드와 연결됩니다. 광장 탭에서는 공개 프로필을 볼 수 있습니다.' }));
    el.append(h('div', { class: 'btn-row', style: 'justify-content:center' }, h('button', { class: 'btn ghost', text: '광장 보기', onclick: function () { State.tab = 'plaza'; renderAll(); } })));
    return el;
  }

  // ======================================================================
  // STATUS VIEW — RPG lobby
  // ======================================================================
  function calcCombatPower(d, me, st) {
    const petCount = (d.pets || []).length;
    const petMult = me.pet ? Number(me.pet.xp_mult || 1) : 1;
    return Math.round(
      (me.xp || 0) * 1.2 + (me.streak || 0) * 30 + (me.best_streak || 0) * 10 +
      petCount * 40 + Math.round((petMult - 1) * 400) + (st.likes || 0) * 15 + (st.mana || 0) * 0.5
    );
  }
  function calcAttrs(d, me, st) {
    // v3: 5대 능력치 (지혜·의지·생명력·통찰·성취) — 서버(SQLite) 값 그대로 사용
    if (Array.isArray(d.abilities) && d.abilities.length) return d.abilities;
    return (FALLBACK_CONFIG.abilities || []).map(function (a) {
      return { key: a.key, name: a.name, icon: a.icon, color: a.color, xp: 0, level: 1, level_text: 'Lv.1', progress_pct: 0, next_level_xp: 100, xp_to_next: 100, desc: a.desc };
    });
  }
  function systemQuote(d, me, st) {
    if (d.penalty && d.penalty.active) return '[경고] 운영자의 감시망이 작동 중입니다. 페널티 기록이 감지되었습니다.';
    if (me.grade === 'S') return '[SYSTEM] 전설의 각성자 — 아카데미의 규격을 초월했습니다.';
    if (st.daily_xp >= cfgDailyCap()) return '[SYSTEM] 금일 생존 한계에 도달했습니다. 내일 다시 각성하십시오.';
    if ((me.streak || 0) >= 7) return '[SYSTEM] 각성자의 생존 의지가 확인되었습니다. 연속 생존 ' + me.streak + '일 기록 중.';
    if (me.pet) return '[SYSTEM] 동반자 [' + petGradeInfo(me.pet.grade).name + '] ' + me.pet.name + '의 유대가 확인되었습니다. 전투력이 상승합니다.';
    if ((st.completed || 0) === 0) return '[SYSTEM] 각성자의 생존 의지가 확인되었습니다. 첫 퀘스트를 발령받으십시오.';
    return '[SYSTEM] 각성자의 생존 의지가 확인되었습니다. 생존을 계속하십시오.';
  }

  function renderStatus() {
    const root = document.getElementById('view-status');
    if (!root) return;
    clear(root);
    if (State.offline) { root.append(offlineNotice()); return; }
    if (!State.meData) { root.append(loadingPanel('상태창을 동기화하는 중...')); return; }
    const d = State.meData, me = d.me, st = d.stats;

    // ---------- RPG game lobby hero
    const gc = gradeColor(me.grade);
    const hero = h('section', { class: 'sys hero game-lobby', style: '--gc:' + gc });
    hero.append(sysHead('STATUS WINDOW', 'NO. ' + String(me.id).padStart(4, '0')));
    if (d.penalty && d.penalty.active) hero.append(penaltyBanner(d.penalty));
    const cp = calcCombatPower(d, me, st);
    const attrs = calcAttrs(d, me, st);

    // v6: 2D 정면 스테이지
    const stage = h('div', { class: 'hero-stage g-' + me.grade });
    stage.append(h('div', { class: 'stage-sky' }));
    stage.append(h('div', { class: 'stage-layer lay-glow' }, h('div', { class: 'stage-glow' })));
    stage.append(h('div', { class: 'stage-layer lay-rings' },
      h('div', { class: 'stage-ring r1' }), h('div', { class: 'stage-ring r2' })));
    stage.append(h('div', { class: 'stage-particles', 'aria-hidden': 'true' },
      h('i', {}), h('i', {}), h('i', {}), h('i', {}), h('i', {})));
    const avWrap = h('div', { class: 'hero-avatar stage-char' });
    avWrap.append(avatarEl({ avatar: me.avatar, grade: me.grade, use_photo: me.use_photo, photo: me.photo, id: me.id }, 148));
    avWrap.append(h('div', { class: 'hero-avatar-badge' }, gradeBadge(me.grade, '')));
    stage.append(h('div', { class: 'stage-layer lay-char' }, avWrap));
    if (me.pet) {
      const g = petGradeInfo(me.pet.grade);
      const dock = h('div', { class: 'stage-pet pg-' + me.pet.grade });
      dock.append(petMiniEl(me.pet, 58));
      const dp = h('div', { class: 'stage-pet-info' });
      dp.append(h('span', { class: 'stage-pet-name', text: '[' + g.name + '] ' + me.pet.name }));
      dp.append(h('span', { class: 'stage-pet-mult mono', text: 'XP ' + petMultText(me.pet.xp_mult) + ' 배율' }));
      dock.append(dp);
      stage.append(h('div', { class: 'stage-layer lay-pet' }, dock));
    }
    const cpPlate = h('div', { class: 'cp-plate' });
    cpPlate.append(h('span', { class: 'cp-label mono', text: 'COMBAT POWER' }));
    cpPlate.append(h('b', { class: 'cp-val', text: 'CP ' + fmtNum(cp) }));
    stage.append(cpPlate);
    hero.append(stage);

    const info = h('div', { class: 'hero-info lobby-info' });
    if (me.title) info.append(h('div', { class: 'hero-title-line' }, titleBadge(me.title, 'lg')));
    info.append(h('div', { class: 'hero-name-row' },
      h('div', { class: 'hero-name', text: me.nickname }),
      h('button', { type: 'button', class: 'btn ghost sm nick-edit-btn', text: '✏️ 닉네임 변경', onclick: openNicknameEditor })));
    info.append(h('div', { class: 'hero-id mono', text: '# ' + String(me.id).padStart(4, '0') + (me.is_owner ? '  ·  운영자' : '') }));
    info.append(h('div', { class: 'hero-bio' + (me.bio ? '' : ' empty'), text: me.bio || '상태 메시지가 없습니다.' }));
    info.append(h('div', { class: 'sys-quote', text: systemQuote(d, me, st) }));
    if (me.pet) {
      const g = petGradeInfo(me.pet.grade);
      info.append(h('div', { class: 'hero-pet pg-' + me.pet.grade },
        petMiniEl(me.pet, 22),
        h('span', { text: '[' + g.name + '] ' + me.pet.name }),
        h('b', { class: 'mono', text: 'XP ' + petMultText(me.pet.xp_mult) })));
    } else {
      info.append(h('div', { class: 'hero-pet none', text: '🐾 장착 펫 없음 — 펫 탭에서 소환하세요' }));
    }
    hero.append(info);
    if (me.photo_status === 'pending') {
      hero.append(h('div', { class: 'photo-review pending' }, h('span', { class: 'pr-ico', text: '⏳' }), h('span', { text: '프로필 사진 운영자 승인 대기 중 — 승인되면 공개 프로필에 반영됩니다.' })));
    } else if (me.photo_status === 'rejected') {
      hero.append(h('div', { class: 'photo-review rejected' }, h('span', { class: 'pr-ico', text: '🚫' }), h('span', { text: '프로필 사진 반려됨' + (me.photo_reject_reason ? ' — ' + me.photo_reject_reason : '') + ' · 다른 사진으로 다시 요청할 수 있습니다.' })));
    }

    const xpBlock = h('div', { class: 'xp-block' });
    const next = d.next_grade;
    const xpLine = h('div', { class: 'xp-line' });
    xpLine.append(h('span', { class: 'mono xp-val', text: fmtNum(me.xp) + (next ? ' / ' + fmtNum(next.min_xp) : '') + ' XP' }));
    let xpNote = '';
    if (me.grade === 'S') xpNote = '최고 등급 달성 — 전설의 각성자';
    else if (me.grade === 'A') xpNote = 'A급 최상위 — S급은 조건 달성 후 운영자 승인';
    else if (next) xpNote = '다음 등급 ' + next.key + '급까지 ' + fmtNum(Math.max(0, next.min_xp - me.xp)) + ' XP';
    xpLine.append(h('span', { class: 'xp-note', text: xpNote }));
    xpBlock.append(xpLine);
    let pct = 100;
    if (me.grade !== 'S' && next) {
      const curMin = gradeInfo(me.grade).min_xp || 0;
      pct = Math.min(100, Math.max(0, Math.round((me.xp - curMin) * 100 / Math.max(1, next.min_xp - curMin))));
    }
    xpBlock.append(h('div', { class: 'xpbar' + (me.grade === 'S' || me.grade === 'A' ? ' gold' : '') }, h('i', { style: 'width:' + pct + '%' })));
    hero.append(xpBlock);

    const attrPanel = h('div', { class: 'hero-attrs' });
    attrPanel.append(h('div', { class: 'attrs-head mono', text: 'AWAKENER ATTRIBUTES · 5대 능력치' }));
    attrs.forEach(function (a) {
      const row = h('div', { class: 'attr-row' });
      row.append(h('span', { class: 'attr-ico', text: a.icon || '✦' }));
      row.append(h('span', { class: 'attr-name', text: a.name }));
      const bar = h('div', { class: 'attr-bar' });
      const pct = Math.max(4, Math.min(100, Number(a.progress_pct || 0)));
      const fill = h('i', { style: 'width:' + pct + '%' });
      const col = a.color || '#C5A15A';
      fill.style.background = 'linear-gradient(90deg, ' + col + '88, ' + col + ')'; fill.style.boxShadow = 'none';
      bar.append(fill);
      row.append(bar);
      row.append(h('span', { class: 'attr-val mono', text: a.level_text || ('Lv.' + (a.level || 1)) }));
      row.append(h('span', { class: 'attr-hint', text: fmtNum(a.xp || 0) + ' XP · 다음 레벨까지 ' + fmtNum(a.xp_to_next || 0) + ' (' + Math.min(100, Number(a.progress_pct || 0)) + '%)' }));
      attrPanel.append(row);
    });
    hero.append(attrPanel);

    const stats = h('div', { class: 'stat-grid' });
    stats.append(statCell('생존 일수', me.streak + '일', '🔥', '최고 ' + me.best_streak + '일'));
    stats.append(statCell('오늘 XP', st.daily_xp + ' / ' + cfgDailyCap(), '⚡', '일일 피로도'));
    stats.append(statCell('마석', fmtNum(me.mana || 0) + '개', '💎', '격파·운영국 지급'));
    stats.append(statCell('받은 좋아요', fmtNum(st.likes || 0), '❤', '내가 누른 ' + fmtNum(st.likes_given || 0)));
    stats.append(statCell('격파 퀘스트', fmtNum(st.completed), '✅', '진행 중 ' + st.active));
    stats.append(statCell('생존율', st.success_rate + '%', '🎯', '무효 ' + st.invalidated + ' · 만료 ' + st.expired));
    stats.append(statCell('오늘 학습', fmtNum(st.study_today_min || 0) + '분', '⏱', '총 ' + fmtNum(st.study_total_min || 0) + '분'));
    stats.append(statCell('과목 · 오답', fmtNum(st.subjects || 0) + '과목', '📚', '복습 전 오답 ' + fmtNum(st.wrong_notes_open || 0)));
    hero.append(stats);

    const dPct = Math.min(100, Math.round(st.daily_xp * 100 / Math.max(1, cfgDailyCap())));
    const fatigue = h('div', { class: 'fatigue' });
    const fh = h('div', { class: 'fatigue-head' });
    fh.append(h('span', { text: '일일 피로도 (XP 상한)' }), h('span', { class: 'mono', text: st.daily_xp + ' / ' + cfgDailyCap() }));
    fatigue.append(fh);
    fatigue.append(h('div', { class: 'xpbar cyan' }, h('i', { style: 'width:' + dPct + '%' })));
    if (st.daily_xp >= cfgDailyCap()) fatigue.append(h('div', { class: 'hint warn', text: '[SYSTEM] 금일 생존 한계에 도달했습니다. 추가 퀘스트는 기록만 남습니다.' }));
    hero.append(fatigue);

    hero.append(h('div', { class: 'btn-row' },
      h('button', { class: 'btn primary grow', text: '캐릭터 꾸미기 · 사진 등록', onclick: function () { openEditor({}); } }),
      h('button', { class: 'btn gold', text: '🐾 펫 연구소', onclick: function () { switchTab('pets'); } })));
    hero.append(h('div', { class: 'btn-row' },
      h('button', { class: 'btn ghost grow', text: '⏱ 학습 · 스톱워치 · 모험 일지', onclick: function () { switchTab('study'); } })));
    root.append(hero);

    // ---------- two-column on wide
    const grid = h('div', { class: 'status-grid' });
    const colL = h('div', { class: 'col' });
    const colR = h('div', { class: 'col' });

    // grade ladder
    const ladder = h('section', { class: 'sys' });
    ladder.append(sysHead('GRADE LADDER', '등급 체계 F → S'));
    const trail = h('div', { class: 'grade-trail' });
    (State.cfg.grades || FALLBACK_CONFIG.grades).forEach(function (g) {
      const node = h('div', { class: 'grade-node' + (g.key === me.grade ? ' current' : ''), style: '--gc:' + gradeColor(g.key) });
      node.append(h('span', { class: 'gn-letter', text: g.key }));
      node.append(h('span', { class: 'gn-min mono', text: fmtNum(g.min_xp) + ' XP' }));
      if (g.key === 'S') node.append(h('span', { class: 'gn-lock', text: me.grade === 'S' ? '승인됨' : '승인제' }));
      trail.append(node);
    });
    ladder.append(trail);

    const s = d.s;
    const sBox = h('div', { class: 'sbox' + (me.grade === 'S' ? ' done' : '') });
    sBox.append(h('div', { class: 'sbox-title', text: 'S급 승급 조건 — 전설의 각성자' }));
    const cond = h('div', { class: 'sbox-cond' });
    cond.append(condRow('누적 XP ' + fmtNum(S_XP) + ' 이상', s.xp_ok, '현재 ' + fmtNum(me.xp)));
    cond.append(condRow('연속 달성 ' + S_STREAK + '일 이상', s.streak_ok, '현재 ' + me.streak + '일'));
    cond.append(condRow('운영자(owner) 승급 승인', s.status === 'approved', s.status === 'approved' ? '승인됨' : (s.status === 'pending' ? '심사 대기 중' : (s.status === 'rejected' ? '반려됨' : '승인 필요'))));
    sBox.append(cond);
    if (s.note && s.status !== 'none' && s.status !== 'approved') sBox.append(h('div', { class: 'sbox-note', text: '운영국 메모: ' + s.note }));
    if (s.status === 'pending') {
      sBox.append(h('div', { class: 'sbox-cta' }, h('span', { class: 'pending-tag', text: '✦ S급 승급 심사 대기 중 — 운영자 승인을 기다리는 중입니다.' })));
    } else if (s.status === 'approved') {
      sBox.append(h('div', { class: 'sbox-done', text: '✦ S급 달성 — 갓생 아카데미의 전설이 되었습니다.' }));
    } else if (s.eligible) {
      sBox.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn gold big', text: 'S급 승급 심사 신청', onclick: requestPromotion })));
    } else if (s.status === 'rejected') {
      sBox.append(h('div', { class: 'hint', text: '심사가 반려되었습니다. 조건을 다시 확인한 뒤 재신청할 수 있습니다.' }));
    } else {
      sBox.append(h('div', { class: 'hint', text: '세 조건을 모두 달성하면 S급 승급 심사를 신청할 수 있습니다. A급이 아니거나 조건이 부족하면 신청할 수 없습니다.' }));
    }
    ladder.append(sBox);
    colL.append(ladder);

    // titles (v4)
    const titleSec = h('section', { class: 'sys titles-panel' });
    const tAll = (d.titles && Array.isArray(d.titles.all)) ? d.titles.all : [];
    const tUnlocked = tAll.filter(function (t) { return t.unlocked; });
    titleSec.append(sysHead('TITLES', '칭호 ' + tUnlocked.length + ' / ' + tAll.length));
    const tEqLine = h('div', { class: 'titles-equip-line' });
    if (me.title) tEqLine.append(titleBadge(me.title, 'lg'));
    else tEqLine.append(h('span', { class: 'dim', text: '장착한 대표 칭호 없음' }));
    tEqLine.append(h('button', { class: 'btn ghost sm', text: '🏷 칭호함 · 전체 보기', onclick: function () { openTitleSheet(); } }));
    titleSec.append(tEqLine);
    const nextLocked = tAll.filter(function (t) { return !t.unlocked; }).slice(0, 3);
    if (nextLocked.length) {
      titleSec.append(h('div', {
        class: 'hint',
        text: '다음 칭호: ' + nextLocked.map(function (t) { return (t.icon || '🏷') + ' ' + t.name + ' (' + t.cond_text + ')'; }).join(' · ')
      }));
    } else {
      titleSec.append(h('div', { class: 'hint ok', text: '모든 칭호를 해금했습니다! 운영자 수여 칭호는 운영국의 선물입니다.' }));
    }
    colL.append(titleSec);

    // system log
    const logPanel = h('section', { class: 'sys' });
    logPanel.append(sysHead('SYSTEM LOG', '최근 기록'));
    const events = [];
    (d.quests || []).forEach(function (q) {
      events.push({ t: q.created_at, kind: 'new', text: '[등록] ' + q.title + '  ·  +' + q.xp + ' XP 예정' });
      if (q.status === 'completed' && q.completed_at) events.push({ t: q.completed_at, kind: 'done', text: '[완료] ' + q.title + '  ·  +' + q.xp_awarded + ' XP' });
      if (q.status === 'invalidated') events.push({ t: q.completed_at || q.due_at || q.created_at, kind: 'bad', text: '[무효] ' + q.title + ' — XP 회수' + (q.invalid_reason ? ' (' + q.invalid_reason + ')' : '') });
      if (q.status === 'expired') events.push({ t: q.due_at, kind: 'exp', text: '[만료] ' + q.title });
    });
    events.sort(function (a, b) { return b.t - a.t; });
    const logList = h('div', { class: 'log-list' });
    if (!events.length) logList.append(h('div', { class: 'empty', text: '아직 기록이 없습니다. 첫 퀘스트를 등록해 보세요.' }));
    events.slice(0, 10).forEach(function (ev) {
      logList.append(h('div', { class: 'log-line ' + ev.kind }, h('span', { class: 'log-time mono', text: fmtTimeStamp(ev.t) }), h('span', { class: 'log-text', text: ev.text })));
    });
    logPanel.append(logList);
    colR.append(logPanel);

    // friends
    const fr = h('section', { class: 'sys' });
    fr.append(sysHead('FRIENDS', '친구 ' + (d.friends || []).length + '명'));
    if (!d.friends || !d.friends.length) {
      fr.append(h('div', { class: 'empty', text: '아직 친구가 없습니다. 광장에서 다른 각성자에게 친구 요청을 보내고, 상대가 수락하면 친구가 됩니다.' }));
      fr.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost grow', text: '광장 가기', onclick: function () { switchTab('plaza'); } })));
    } else {
      const row = h('div', { class: 'friends-row' });
      d.friends.forEach(function (f) {
        const cell = h('button', { class: 'friend-cell', onclick: function () { openProfile(f.id); } });
        cell.append(avatarEl(f, 56));
        cell.append(h('span', { class: 'fc-name', text: f.nickname }));
        row.append(cell);
      });
      fr.append(row);
    }
    const reqIn = st.friend_requests_in || 0;
    const reqOut = st.friend_requests_out || 0;
    fr.append(h('div', { class: 'hint', text: '친구의 할 일 목록과 친구 공개 모험 일지를 볼 수 있고 1:1 채팅을 나눌 수 있습니다. 친구 ' + (d.friends || []).length + '명 · 받은 친구 요청 ' + reqIn + ' · 보낸 친구 요청 ' + reqOut }));
    if (reqIn > 0) fr.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn gold grow', text: '받은 친구 요청 ' + reqIn + '건 보기', onclick: function () { switchTab('plaza'); } })));
    colR.append(fr);

    // 차단 관리 (내가 차단한 사용자 · 차단 해제)
    const blocksList = Array.isArray(d.blocks) ? d.blocks : [];
    const bl = h('section', { class: 'sys blocked-panel', id: 'blocked-panel' });
    bl.append(sysHead('BLOCKED', '차단 ' + blocksList.length + '명'));
    if (!blocksList.length) {
      bl.append(h('div', { class: 'empty', text: '차단한 사용자가 없습니다. 1:1 채팅방 상단이나 상대 프로필에서 [차단]할 수 있습니다.' }));
    } else {
      const brow = h('div', { class: 'blocked-list' });
      blocksList.forEach(function (b) {
        const rowEl = h('div', { class: 'blocked-row', dataset: { uid: String(b.id) } });
        rowEl.append(avatarEl(b, 40));
        const bm = h('div', { class: 'blocked-mid' });
        bm.append(h('span', { class: 'blocked-name', text: b.nickname }));
        bm.append(h('span', { class: 'blocked-sub', text: '차단됨 · 메시지·친구 요청·펫 선물 차단' }));
        rowEl.append(bm);
        const ub = h('button', { class: 'btn ghost sm blocked-unblock', text: '차단 해제' });
        ub.addEventListener('click', async function () {
          ub.disabled = true;
          const done = await unblockUser(b, function () { refreshPlaza(); });
          ub.disabled = false;
          if (!done) toast('차단을 해제하지 못했습니다.', 'warn');
        });
        rowEl.append(ub);
        brow.append(rowEl);
      });
      bl.append(brow);
    }
    bl.append(h('div', { class: 'hint', text: '차단한 상대는 광장·친구 목록·채팅 목록에서 서로 보이지 않고, 메시지·친구 요청·펫 선물이 차단됩니다. 언제든 여기서 차단을 해제할 수 있습니다.' }));
    colR.append(bl);

    grid.append(colL, colR);
    root.append(grid);

    // ---------- 모험 일지 (v8: 공부 탭 → 내 정보 탭으로 이동)
    const advLogs = (d.adventure_logs && Array.isArray(d.adventure_logs)) ? d.adventure_logs : [];
    const advSec = h('section', { class: 'sec' });
    advSec.append(h('h2', { class: 'sec-title', text: '모험 일지' }));
    const advPanel = h('section', { class: 'sys' });
    advPanel.append(sysHead('ADVENTURE LOG', '오늘의 모험을 기록해요 · ' + advLogs.length + '편'));
    advPanel.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn gold big', id: 'adv-add-btn', text: '📔 오늘의 모험 일지 쓰기', onclick: function () { openAdventureSheet(null); } })));
    if (!advLogs.length) {
      advPanel.append(h('div', { class: 'empty', text: '아직 모험 일지가 없습니다. 오늘 있었던 일, 공부한 내용, 기분을 자유롭게 남겨 보세요. [친구 공개]를 켜면 친구가 내 프로필에서 볼 수 있습니다.' }));
    } else {
      const alist = h('div', { class: 'profile-quests' });
      advLogs.slice(0, 30).forEach(function (lg) { alist.append(advLogCard(lg, { readonly: false })); });
      advPanel.append(alist);
    }
    advSec.append(advPanel);
    root.append(advSec);

    // ---------- 설정 · 안내 (약관·운영자 코드·후원 안내)
    const setSec = h('section', { class: 'sys status-settings', id: 'status-settings' });
    setSec.append(sysHead('SETTINGS', '약관 · 운영자 코드'));
    setSec.append(h('div', { class: 'hint', text: '이용약관·개인정보처리방침·채팅 열람 고지·초상권 안내·펫 확률 공개표를 열고, 운영자(owner) 코드를 입력하면 운영국 탭이 열립니다.' }));
    setSec.append(h('div', { class: 'btn-row' },
      h('button', { type: 'button', class: 'btn ghost grow', id: 'status-legal-btn', text: '📜 약관 · 운영자 코드', onclick: function () { if (window.__openLegal) window.__openLegal('terms'); else { var lb = document.getElementById('legal-btn'); if (lb) lb.click(); } } }),
      h('button', { type: 'button', class: 'btn ghost grow', text: '🎨 캐릭터 꾸미기', onclick: function () { openEditor({}); } })));
    root.append(setSec);
  }

  function openTitleSheet() {
    if (!State.meData) return;
    const titles = (State.meData.titles && Array.isArray(State.meData.titles.all) && State.meData.titles.all.length)
      ? State.meData.titles.all : titlesConfig().map(function (t) { return Object.assign({ unlocked: false, equipped: false }, t); });
    const wrap = h('div', { class: 'title-sheet' });
    wrap.append(h('div', { class: 'hint', text: '조건을 달성하면 자동으로 해금되는 칭호와 운영자가 수여하는 특별 칭호가 있습니다. 대표 칭호 1개를 장착하면 상태창·프로필·광장 닉네임 위에 배지로 표시됩니다.' }));
    const list = h('div', { class: 'title-list', style: 'margin-top:10px' });
    titles.forEach(function (t) {
      const card = h('div', { class: 'title-card tier-' + (t.tier || 'common') + (t.unlocked ? '' : ' locked') + (t.equipped ? ' equipped' : '') });
      card.append(h('span', { class: 'title-card-ico', text: t.icon || '🏷' }));
      const main = h('div', { class: 'title-card-main' });
      const nm = h('div', { class: 'title-card-name' });
      nm.append(titleBadge(t));
      if (t.equipped) nm.append(h('span', { class: 'pill on', text: '장착 중' }));
      if (!t.unlocked) nm.append(h('span', { class: 'pill off', text: '미해금' }));
      if (t.source === 'owner') nm.append(h('span', { class: 'pill lock', text: '운영자 수여' }));
      main.append(nm);
      main.append(h('div', { class: 'title-card-cond', text: '조건: ' + (t.cond_text || '') + (t.unlocked ? '  ·  ✓ 획득' : '') }));
      if (t.desc) main.append(h('div', { class: 'title-card-desc', text: t.desc }));
      card.append(main);
      if (t.unlocked) {
        const btn = h('button', { class: 'btn ' + (t.equipped ? 'ghost' : 'primary') + ' sm', text: t.equipped ? '해제' : '장착' });
        btn.addEventListener('click', async function () {
          btn.disabled = true;
          const res = await api('POST', 'api/titles/equip', { title: t.equipped ? '' : t.key });
          btn.disabled = false;
          if (!res.ok) { toast(res.message || '칭호를 장착하지 못했습니다.', 'warn'); return; }
          toast(res.message || '칭호를 장착했습니다.', 'ok');
          await refreshMe();
          closeSheet(handle);
          openTitleSheet();
        });
        card.append(btn);
      }
      list.append(card);
    });
    wrap.append(list);
    const handle = openSheet('칭호함', wrap, { tag: 'TITLES' });
  }

  async function requestPromotion() {
    const res = await api('POST', 'api/promotion/request', {});
    if (!res.ok) { toast(res.message || '신청할 수 없습니다.', 'warn'); return; }
    toast(res.message || 'S급 승급 심사를 신청했습니다.', 'ok');
    await refreshMe();
  }

  function penaltyBanner(p) {
    const box = h('div', { class: 'penalty-banner' });
    const head = h('div', { class: 'pb-head' }, h('span', { class: 'pb-ico', text: '⚠' }), h('span', { class: 'pb-title', text: '시스템 경고 — 어뷰징 페널티' }));
    box.append(head);
    box.append(h('div', { class: 'pb-note', text: p.note || '날먹 / 어뷰징 의심 퀘스트로 판정되었습니다.' }));
    let meta = '최근 차감 -' + fmtNum(p.amount || 0) + ' XP';
    if (p.at) meta += '  ·  ' + fmtStamp(p.at);
    meta += '  ·  누적 페널티 ' + (p.count || 1) + '회';
    box.append(h('div', { class: 'pb-meta mono', text: meta }));
    box.append(h('div', { class: 'pb-sub', text: '[경고] 운영자의 감시망이 작동 중입니다. 운영국 판정으로 누적 XP가 차감되었고, XP가 내려가면 등급(F~S)도 강등됩니다. 이의가 있으면 운영국에 1:1 문의하세요.' }));
    box.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost sm', text: '운영국에 문의', onclick: function () { switchTab('chat'); } })));
    return box;
  }

  // ======================================================================
  // HOME (QUESTS) VIEW — v8 단순화 첫 화면
  //   1) 한 줄 인사/상태  2) + 오늘 할 일 추가하기  3) 오늘 내 할 일 목록 & 완료 체크
  // ======================================================================
  function inferHomeCategory(title) {
    const t = String(title || '');
    const rules = [
      [/운동|스트레칭|러닝|런닝|조깅|헬스|산책|줄넘기|푸쉬업|윗몸|플랭크|요가/, 'exercise'],
      [/독서|읽기|읽었|책\s*\d/, 'reading'],
      [/청소|정리|설거지|빨래|분리수거|치우기|책상/, 'chores'],
      [/그림|그리기|작곡|글쓰기|만들기|편집|디자인/, 'create'],
      [/기상|물\s*\d|물\s*마시기|명상|일기|수면|취침|자기관리|양치|씻기|샤워/, 'self']
    ];
    for (let i = 0; i < rules.length; i++) if (rules[i][0].test(t)) return rules[i][1];
    return 'study';
  }

  function renderQuests() {
    const root = document.getElementById('view-quests');
    if (!root) return;
    clear(root);
    if (State.offline) { root.append(offlineNotice()); return; }
    if (!State.meData) { root.append(loadingPanel('오늘의 할 일을 불러오는 중...')); return; }
    const d = State.meData, me = d.me, nowT = nowS();
    const todayKey = dayKey(nowT);

    // ---------- 1) 내 한 줄 인사/상태 (닉네임 · 등급 뱃지 · 보유 마석만 작고 깔끔하게)
    const hello = h('section', { class: 'home-hello', id: 'home-hello' });
    const greet = h('div', { class: 'hh-main' });
    const gline = h('div', { class: 'hh-line' });
    gline.append(gradeBadge(me.grade, gradeInfo(me.grade).title));
    gline.append(h('b', { class: 'hh-name', text: '안녕, ' + me.nickname + '님!' }));
    greet.append(gline);
    greet.append(h('div', { class: 'hh-sub', text: '오늘도 하나씩 가볍게 해 보자고요 👊' }));
    hello.append(greet);
    const manaPill = h('div', { class: 'hh-mana', title: '보유 마석' });
    manaPill.append(h('span', { class: 'hh-mana-ico', text: '💎' }));
    manaPill.append(h('b', { class: 'hh-mana-num mono', text: fmtNum(me.mana || 0) }));
    hello.append(manaPill);
    root.append(hello);

    // ---------- 2) + 오늘 할 일 추가하기
    const addCard = h('section', { class: 'sys home-add-card', id: 'home-add-card' });
    const addTitle = h('div', { class: 'home-add-title' });
    addTitle.append(h('span', { class: 'ha-plus', text: '+' }));
    addTitle.append(h('span', { text: '오늘 할 일 추가하기' }));
    addCard.append(addTitle);
    const form = h('form', { class: 'home-add-form', id: 'home-add-form', autocomplete: 'off' });
    const input = h('input', {
      type: 'text', class: 'input home-add-input', id: 'home-todo-input', maxlength: '60',
      placeholder: '예: 수학 28번 풀기', 'aria-label': '오늘 할 일 입력', autocomplete: 'off'
    });
    const addBtn = h('button', { type: 'submit', class: 'btn primary home-add-btn', id: 'home-todo-add', text: '추가' });
    form.append(input, addBtn);
    addCard.append(form);
    const addErr = h('div', { class: 'hint warn home-add-err', id: 'home-add-err', text: '' });
    addCard.append(addErr);
    const midInfo = diffInfo('mid');
    addCard.append(h('div', { class: 'home-add-hint', text: '적고 [추가]만 누르면 끝! ' + midInfo.name + ' 난이도 · 완료하면 +' + midInfo.xp + ' XP · 💎' + (midInfo.mana || 0) }));

    // 빠른 추가 — 한 번만 눌러도 바로 등록
    const routineList = ((State.cfg && Array.isArray(State.cfg.default_routines)) ? State.cfg.default_routines : FALLBACK_CONFIG.default_routines).slice(0, 4);
    if (routineList.length) {
      const quick = h('div', { class: 'home-quick' });
      quick.append(h('span', { class: 'home-quick-label', text: '빠른 추가' }));
      const chips = h('div', { class: 'home-quick-chips' });
      routineList.forEach(function (r) {
        const cat = catOf(r.category);
        const b = h('button', { type: 'button', class: 'chip home-quick-chip', dataset: { routine: r.key || r.title }, text: cat.icon + ' ' + r.title });
        b.addEventListener('click', function () { quickAddRoutine(r, b); });
        chips.append(b);
      });
      quick.append(chips);
      addCard.append(quick);
    }
    const moreBtn = h('button', { type: 'button', class: 'home-more-link', id: 'home-more-btn', text: '난이도·시간 직접 설정 →', onclick: function () { openQuestForm(); } });
    addCard.append(h('div', { class: 'home-more-row' }, moreBtn));
    let adding = false;
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (adding) return;
      const title = input.value.trim();
      addErr.textContent = '';
      if (title.length < 2) { addErr.textContent = '할 일을 2글자 이상 적어 주세요. 예) 수학 28번 풀기'; try { input.focus(); } catch (err) {} return; }
      if (title.length > 60) { addErr.textContent = '60자 이하로 적어 주세요.'; return; }
      adding = true;
      addBtn.disabled = true; addBtn.textContent = '추가 중...';
      const res = await api('POST', 'api/quests', {
        title: title, category: inferHomeCategory(title), difficulty: 'mid', limit_min: 30, goal_type: 'normal'
      });
      adding = false;
      addBtn.disabled = false; addBtn.textContent = '추가';
      if (!res.ok) { addErr.textContent = res.message || '할 일을 추가하지 못했습니다.'; return; }
      input.value = '';
      toast('[추가 완료] “' + res.quest.title + '” — ' + fmtDur(res.quest.min_wait_sec) + ' 뒤부터 완료할 수 있어요!', 'ok');
      await refreshMe();
      if (State.tutStep === 0) tutGo(1);
    });
    root.append(addCard);

    // ---------- 3) 오늘 내 할 일 목록 & 완료 체크
    const active = (d.quests || []).filter(function (q) { return q.status === 'active' && q.due_at > nowT; })
      .sort(function (a, b) { return a.due_at - b.due_at; });
    const doneToday = (d.quests || []).filter(function (q) { return q.status === 'completed' && q.completed_at && dayKey(q.completed_at) === todayKey; })
      .sort(function (a, b) { return (b.completed_at || 0) - (a.completed_at || 0); });
    const todos = h('section', { class: 'home-todos', id: 'home-todos' });
    const todosHead = h('div', { class: 'home-todos-head' });
    todosHead.append(h('h2', { class: 'home-todos-title', text: '오늘 내 할 일' }));
    todosHead.append(h('span', { class: 'home-todos-count', text: active.length ? (active.length + '개 남음') : (doneToday.length ? '모두 완료!' : '') }));
    todos.append(todosHead);
    if (!active.length) {
      const emptyBox = h('div', { class: 'home-empty' });
      if (doneToday.length) {
        emptyBox.append(h('div', { class: 'home-empty-ico', text: '🎉' }));
        emptyBox.append(h('div', { class: 'home-empty-main', text: '오늘 할 일을 모두 끝냈어요!' }));
        emptyBox.append(h('div', { class: 'home-empty-sub', text: '내일 새 할 일을 추가해 보세요.' }));
      } else {
        emptyBox.append(h('div', { class: 'home-empty-ico', text: '📝' }));
        emptyBox.append(h('div', { class: 'home-empty-main', text: '아직 오늘 할 일이 없어요' }));
        emptyBox.append(h('div', { class: 'home-empty-sub', text: '위 칸에 할 일을 적고 [추가]를 눌러 보세요.' }));
      }
      todos.append(emptyBox);
    } else {
      const list = h('div', { class: 'home-todo-list' });
      active.forEach(function (q) { list.append(homeTodoRow(q, nowT)); });
      todos.append(list);
    }
    if (doneToday.length) {
      const doneHead = h('div', { class: 'home-done-head' });
      doneHead.append(h('span', { class: 'home-done-title', text: '오늘 완료한 할 일' }));
      doneHead.append(h('span', { class: 'home-done-count mono', text: doneToday.length + '개' }));
      todos.append(doneHead);
      const dl = h('div', { class: 'home-done-list' });
      doneToday.forEach(function (q) { dl.append(homeDoneRow(q)); });
      todos.append(dl);
    }
    root.append(todos);

    // 지난 할 일 (만료·취소·무효·이전 완료) — 접어 두기
    const history = (d.quests || []).filter(function (q) {
      return !(q.status === 'active' && q.due_at > nowT) && !(q.status === 'completed' && q.completed_at && dayKey(q.completed_at) === todayKey);
    }).sort(function (a, b) { return (b.completed_at || b.due_at || b.created_at) - (a.completed_at || a.due_at || a.created_at); });
    if (history.length) {
      const histWrap = h('section', { class: 'home-hist' });
      const toggle = h('button', {
        type: 'button', class: 'home-hist-toggle', id: 'home-hist-toggle',
        'aria-expanded': State.homeShowHistory ? 'true' : 'false',
        text: (State.homeShowHistory ? '▾ ' : '▸ ') + '지난 할 일 보기 · ' + history.length + '개'
      });
      toggle.addEventListener('click', function () { State.homeShowHistory = !State.homeShowHistory; renderQuests(); });
      histWrap.append(toggle);
      if (State.homeShowHistory) {
        const hl = h('div', { class: 'home-hist-list' });
        history.slice(0, 40).forEach(function (q) {
          const stt = QUEST_STATUS[q.status] || { label: q.status, cls: 'off' };
          const row = h('div', { class: 'home-hist-row' });
          row.append(h('span', { class: 'home-hist-title' + (q.status === 'completed' ? '' : ' dim'), text: q.title }));
          row.append(h('span', { class: 'pill ' + stt.cls, text: stt.label }));
          if (q.status === 'completed') row.append(h('span', { class: 'home-hist-reward mono', text: '+' + q.xp_awarded + ' XP · 💎' + (q.mana_awarded || 0) }));
          hl.append(row);
        });
        histWrap.append(hl);
      }
      root.append(histWrap);
    }

    if (State.tutStep >= 0) tutLayout();
  }

  function homeTodoRow(q, nowT) {
    const cat = catOf(q.category);
    const dinfo = diffInfo(q.difficulty);
    const unlocked = nowT >= q.unlock_at;
    const expired = nowT >= q.due_at;
    const mana = q.mana_reward != null ? q.mana_reward : (dinfo.mana || 0);
    const row = h('article', { class: 'sys quest-card home-todo' + (unlocked && !expired ? ' is-ready' : ''), dataset: { qid: String(q.id) } });

    // 체크(완료) 버튼 — 누르면 마석 + 경험치 획득
    const check = h('button', {
      type: 'button', class: 'home-check' + (unlocked ? ' ready' : ''),
      'data-complete': String(q.id), disabled: !unlocked,
      'aria-label': unlocked ? (q.title + ' 완료하기') : (q.title + ' 인증 대기 중')
    });
    check.append(h('span', { class: 'home-check-mark', text: unlocked ? '✓' : '⏳' }));
    check.addEventListener('click', function () { if (nowS() >= q.unlock_at) openCompleteSheet(q); else toast('아직 인증할 수 없습니다. 최소 대기 시간이 지나야 합니다.', 'warn'); });
    row.append(check);

    const mid = h('div', { class: 'home-todo-mid' });
    mid.append(h('div', { class: 'home-todo-title', text: q.title }));
    const meta = h('div', { class: 'home-todo-meta' });
    meta.append(h('span', { class: 'home-todo-cat', text: cat.icon + ' ' + cat.name }));
    meta.append(h('span', { class: 'home-reward home-reward-xp', text: '+' + q.xp + ' XP' }));
    meta.append(h('span', { class: 'home-reward home-reward-mana', text: '💎 +' + mana }));
    mid.append(meta);

    const stateLine = h('div', { class: 'home-todo-state-line' });
    stateLine.append(h('span', { class: 'pill ' + (expired ? 'off' : (unlocked ? 'on' : 'lock')), text: expired ? '제한시간 초과' : (unlocked ? '완료 가능!' : '대기 중') }));
    if (!expired) {
      const stateEl = h('span', {
        class: 'home-todo-state mono' + (unlocked ? ' ok' : ' lock'),
        dataset: { until: String(unlocked ? q.due_at : q.unlock_at), qid: String(q.id), zero: '0' }
      });
      if (unlocked) { stateEl.dataset.kind = 'due'; stateEl.textContent = '남은 시간 ' + fmtCountdown(q.due_at - nowT); }
      else { stateEl.textContent = '인증 가능까지 ' + fmtCountdown(q.unlock_at - nowT); }
      stateLine.append(stateEl);
    }
    mid.append(stateLine);
    if (!expired && !unlocked) {
      const pct = Math.min(100, 100 * Math.max(0, nowT - q.created_at) / Math.max(1, q.min_wait_sec));
      mid.append(h('div', { class: 'home-todo-progress' }, h('i', { dataset: { unlockBar: '1', qid: String(q.id), start: String(q.created_at), total: String(q.min_wait_sec) }, style: 'width:' + pct + '%' })));
    }
    row.append(mid);

    const cancel = h('button', { type: 'button', class: 'home-todo-cancel', 'aria-label': q.title + ' 취소', title: '할 일 취소', text: '✕', onclick: function () { confirmCancelQuest(q); } });
    row.append(cancel);
    return row;
  }

  function homeDoneRow(q) {
    const row = h('div', { class: 'home-done-row' });
    row.append(h('span', { class: 'home-done-check', text: '✓' }));
    const mid = h('div', { class: 'home-done-mid' });
    mid.append(h('div', { class: 'home-done-name', text: q.title }));
    let sub = fmtTimeStamp(q.completed_at) + ' 완료';
    if (q.reflection) sub += ' · “' + q.reflection + '”';
    mid.append(h('div', { class: 'home-done-sub', text: sub }));
    row.append(mid);
    const rw = h('div', { class: 'home-done-reward mono' });
    rw.append(h('span', { class: 'home-reward home-reward-xp', text: '+' + (q.xp_awarded || 0) + ' XP' }));
    rw.append(h('span', { class: 'home-reward home-reward-mana', text: '💎 +' + (q.mana_awarded || 0) }));
    row.append(rw);
    return row;
  }

  async function quickAddRoutine(r, btn) {
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/quests', { title: r.title, category: r.category, difficulty: r.difficulty, limit_min: r.limit_min, goal_type: 'normal' });
    if (btn) btn.disabled = false;
    if (!res.ok) { toast(res.message || '바로 추가하지 못했습니다.', 'warn'); return; }
    toast('[추가 완료] “' + res.quest.title + '” — ' + fmtDur(res.quest.min_wait_sec) + ' 뒤부터 완료할 수 있어요!', 'ok');
    await refreshMe();
    if (State.tutStep === 0) tutGo(1);
  }

  function questCard(q, nowT) {
    const cat = catOf(q.category);
    const dinfo = diffInfo(q.difficulty);
    const unlocked = nowT >= q.unlock_at;
    const expired = nowT >= q.due_at;
    const card = h('article', { class: 'sys quest-card' + (unlocked && !expired ? ' is-ready' : '') });
    card.append(sysHead('QUEST · 난이도 ' + dinfo.name, '#' + String(q.id).padStart(3, '0')));
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'cat-chip' }, h('span', { text: cat.icon }), h('span', { text: cat.name })));
    top.append(diffChip(q.difficulty));
    if (q.goal_type === 'mock') top.append(h('span', { class: 'pill lock', text: '🏆 모의고사 목표' }));
    if (expired) top.append(h('span', { class: 'pill off', text: '제한시간 초과' }));
    else if (unlocked) top.append(h('span', { class: 'pill on', text: '인증 가능' }));
    else top.append(h('span', { class: 'pill lock', text: '대기 중' }));
    top.append(h('span', { class: 'xp-chip', text: '+' + q.xp + ' XP' }));
    top.append(h('span', { class: 'mana-chip', text: '💎' + (q.mana_reward != null ? q.mana_reward : (dinfo.mana || 0)) }));
    card.append(top);
    card.append(h('div', { class: 'q-title', text: q.title }));
    card.append(h('div', { class: 'q-meta', text: '난이도 ' + dinfo.name + '  ·  제한시간 ' + q.limit_min + '분  ·  최소 대기 ' + fmtDur(q.min_wait_sec) + '  ·  등록 ' + fmtTimeStamp(q.created_at) }));
    card.append(h('div', { class: 'q-meta', text: questAbilityHint(q) }));

    const line = h('span', { class: 'mono q-state' });
    const bar = h('div', { class: 'xpbar slim' + (unlocked ? ' green' : '') });
    const barFill = h('i', { style: 'width:0%' });
    bar.append(barFill);
    if (!expired) {
      line.dataset.qid = String(q.id);
      line.dataset.zero = '0';
      if (!unlocked) {
        line.dataset.until = String(q.unlock_at);
        line.classList.add('lock');
        line.textContent = '인증 가능까지 ' + fmtCountdown(q.unlock_at - nowT);
        barFill.dataset.unlockBar = '1';
        barFill.dataset.start = String(q.created_at);
        barFill.dataset.total = String(q.min_wait_sec);
        barFill.style.width = Math.min(100, 100 * Math.max(0, nowT - q.created_at) / Math.max(1, q.min_wait_sec)) + '%';
      } else {
        line.dataset.until = String(q.due_at);
        line.dataset.kind = 'due';
        line.classList.add('ok');
        line.textContent = '남은 시간 ' + fmtCountdown(q.due_at - nowT);
        barFill.style.width = Math.min(100, 100 * Math.max(0, nowT - q.unlock_at) / Math.max(1, q.due_at - q.unlock_at)) + '%';
      }
    } else {
      line.classList.add('bad');
      line.textContent = '만료됨';
      barFill.style.width = '0%';
    }
    card.append(h('div', { class: 'q-count' }, line));
    card.append(bar);

    const act = h('div', { class: 'btn-row' });
    if (!expired) {
      const btn = h('button', { class: 'btn primary grow' + (unlocked ? ' ready' : ''), 'data-complete': String(q.id), disabled: !unlocked, text: unlocked ? '⚔ 인증 완료' : '인증 대기 중' });
      btn.addEventListener('click', function () { openCompleteSheet(q); });
      act.append(btn);
      act.append(h('button', { class: 'btn ghost', text: '취소', onclick: function () { confirmCancelQuest(q); } }));
    }
    card.append(act);
    return card;
  }

  function questHistoryCard(q) {
    const cat = catOf(q.category);
    const dinfo = diffInfo(q.difficulty);
    const stt = QUEST_STATUS[q.status] || { label: q.status, cls: 'off' };
    const card = h('article', { class: 'sys quest-card' });
    card.append(sysHead('LOG', '#' + String(q.id).padStart(3, '0')));
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'cat-chip' }, h('span', { text: cat.icon }), h('span', { text: cat.name })));
    top.append(diffChip(q.difficulty));
    if (q.goal_type === 'mock') top.append(h('span', { class: 'pill lock', text: '🏆 모의고사 목표' }));
    top.append(h('span', { class: 'pill ' + stt.cls, text: stt.label }));
    if (q.status === 'completed') {
      top.append(h('span', { class: 'xp-chip', text: '+' + q.xp_awarded + ' XP' }));
      top.append(h('span', { class: 'mana-chip', text: '💎' + (q.mana_awarded || 0) }));
    } else if (q.status === 'invalidated') top.append(h('span', { class: 'xp-chip', style: 'color:#D8A28D;text-shadow:none', text: 'XP 회수' }));
    card.append(top);
    card.append(h('div', { class: 'q-title', text: q.title }));
    let meta = '난이도 ' + dinfo.name + '  ·  제한시간 ' + q.limit_min + '분';
    if (q.status === 'completed' && q.completed_at) meta += '  ·  완료 ' + fmtStamp(q.completed_at);
    else if (q.status === 'expired') meta += '  ·  만료 ' + fmtStamp(q.due_at);
    card.append(h('div', { class: 'q-meta', text: meta }));
    if (q.status === 'completed' && q.ability_key) card.append(h('div', { class: 'q-meta', text: questAbilityHint(q) }));
    const tl = questTimeLine(q);
    if (q.status === 'completed' && tl) card.append(h('div', { class: 'q-timeflow mono', text: '⏱ ' + tl }));
    if (q.reflection) card.append(h('div', { class: 'q-reflection', text: '“' + q.reflection + '”' }));
    if (q.status === 'invalidated' && q.invalid_reason) card.append(h('div', { class: 'q-invalid', text: '무효 사유: ' + q.invalid_reason }));
    if (q.has_proof) card.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost sm', text: '📷 인증샷 보기', onclick: function () { viewProof(q.id, q.title); } })));
    return card;
  }

  function tick() {
    if (State.banned) return;
    const nowT = nowS();
    const nodes = document.querySelectorAll('[data-until]');
    let needRerender = false;
    nodes.forEach(function (el) {
      const target = parseFloat(el.dataset.until);
      if (isNaN(target)) return;
      const rem = target - nowT;
      if (el.dataset.kind === 'due') {
        el.textContent = '남은 시간 ' + fmtCountdown(rem);
        if (rem <= 0 && el.dataset.zero !== '1') {
          el.dataset.zero = '1';
          needRerender = true;
        }
      } else if (rem > 0) {
        el.textContent = '인증 가능까지 ' + fmtCountdown(rem);
        const bar = document.querySelector('[data-unlock-bar][data-qid="' + el.dataset.qid + '"]');
        if (bar) {
          const start = parseFloat(bar.dataset.start), total = parseFloat(bar.dataset.total);
          bar.style.width = Math.min(100, Math.max(0, 100 * (nowT - start) / Math.max(1, total))) + '%';
        }
      } else if (el.dataset.zero !== '1') {
        el.dataset.zero = '1';
        el.textContent = '인증 가능!';
        el.classList.remove('lock');
        el.classList.add('ok');
        const btn = document.querySelector('[data-complete="' + el.dataset.qid + '"]');
        if (btn) {
          btn.disabled = false; btn.classList.add('ready');
          if (btn.classList.contains('home-check')) { btn.textContent = '✓'; btn.setAttribute('aria-label', '할 일 완료하기'); }
          else btn.textContent = '⚔ 인증 완료';
        }
        const card = el.closest('.quest-card');
        if (card) {
          card.classList.add('is-ready');
          const pill = card.querySelector('.pill.lock');
          if (pill) { pill.className = 'pill on'; pill.textContent = '완료 가능!'; }
          const bar = card.querySelector('.xpbar');
          if (bar) bar.classList.add('green');
        }
        toast('[ 시스템 ] 인증 시간이 열렸습니다 — 지금 완료할 수 있습니다.', 'ok');
      }
    });
    document.querySelectorAll('[data-unlock-bar]').forEach(function (bar) {
      const start = parseFloat(bar.dataset.start), total = parseFloat(bar.dataset.total);
      bar.style.width = Math.min(100, Math.max(0, 100 * (nowT - start) / Math.max(1, total))) + '%';
    });
    const totalClock = document.getElementById('study-total-clock');
    if (totalClock) {
      const base = parseFloat(totalClock.dataset.baseSec || '0');
      const acc = parseFloat(totalClock.dataset.timerAcc || '0');
      const running = totalClock.dataset.timerRunning === '1';
      const st = parseFloat(totalClock.dataset.timerStart || '0');
      const el = base + Math.max(0, acc + (running ? Math.max(0, nowT - st) : 0));
      totalClock.textContent = fmtHMS(el);
    }
    const subjClocks = document.querySelectorAll('.sv-clock');
    subjClocks.forEach(function (el) {
      const base = parseFloat(el.dataset.baseSec || '0');
      if (el.dataset.active === '1') {
        const acc = parseFloat(el.dataset.timerAcc || '0');
        const running = el.dataset.timerRunning === '1';
        const st = parseFloat(el.dataset.timerStart || '0');
        el.textContent = fmtHMS(base + Math.max(0, acc + (running ? Math.max(0, nowT - st) : 0)));
      } else {
        el.textContent = fmtHMS(base);
      }
    });
    if (needRerender && State.tab === 'quests' && State.meData) {
      refreshMe().catch(function () {});
    }
  }

  // ------------- quest form sheet
  function openQuestForm() {
    const lim = cfgLimits();
    const cats = State.cfg.categories || FALLBACK_CONFIG.categories;
    const diffs = State.cfg.difficulties || FALLBACK_CONFIG.difficulties;
    const form = { cat: cats[0].key, diff: 'mid', limit: 10, custom: '', goalType: 'normal' };
    const wrap = h('div', { class: 'qform' });

    // ---- favorite routine presets (one-tap register)
    const routineBox = h('div', { class: 'routine-box' });
    wrap.append(routineBox);

    function defaultRoutines() {
      const list = State.cfg && Array.isArray(State.cfg.default_routines) ? State.cfg.default_routines : FALLBACK_CONFIG.default_routines;
      return list || [];
    }
    function myRoutines() {
      return (State.meData && Array.isArray(State.meData.routines)) ? State.meData.routines : [];
    }
    function routineLabel(r) {
      const cat = catOf(r.category);
      const d = diffInfo(r.difficulty);
      return cat.icon + ' ' + r.title + ' · ' + d.name + ' · ' + r.limit_min + '분';
    }
    async function registerRoutine(r) {
      errLine.textContent = '';
      const res = await api('POST', 'api/quests', {
        title: r.title, category: r.category, difficulty: r.difficulty, limit_min: r.limit_min
      });
      if (!res.ok) {
        errLine.textContent = res.message || '루틴을 퀘스트로 등록하지 못했습니다.';
        toast(res.message || '루틴을 퀘스트로 등록하지 못했습니다.', 'warn');
        return;
      }
      closeSheet(handle);
      toast('[퀘스트 발령] “' + res.quest.title + '” 루틴으로 즉시 퀘스트가 발령되었습니다. ' + fmtDur(res.quest.min_wait_sec) + ' 뒤 인증 게이트가 열립니다.', 'ok');
      await refreshMe();
    }
    async function saveFavorite() {
      const title = titleInput.value.trim();
      if (title.length < 2) { errLine.textContent = '루틴 이름(퀘스트 제목)을 2자 이상 입력한 뒤 저장해 주세요.'; titleInput.focus(); return; }
      const res = await api('POST', 'api/routines', { title: title, category: form.cat, difficulty: form.diff, limit_min: form.limit });
      if (!res.ok) { errLine.textContent = res.message || '즐겨찾기에 저장하지 못했습니다.'; toast(res.message || '즐겨찾기에 저장하지 못했습니다.', 'warn'); return; }
      if (State.meData) State.meData.routines = res.routines || [];
      errLine.textContent = '';
      renderRoutines();
      toast('[ 시스템 ] ★ 즐겨찾기 루틴에 저장했습니다.', 'ok');
    }
    async function deleteFavorite(r) {
      const res = await api('POST', 'api/routines/' + r.id + '/delete', {});
      if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return; }
      if (State.meData) State.meData.routines = res.routines || [];
      renderRoutines();
      toast('즐겨찾기 루틴을 삭제했습니다.', 'ok');
    }
    function renderRoutines() {
      clear(routineBox);
      const head = h('div', { class: 'routine-head' });
      head.append(h('span', { class: 'field-label', text: '★ 즐겨찾기 루틴 — 탭하면 바로 등록' }));
      routineBox.append(head);
      const grid = h('div', { class: 'routine-chips' });
      defaultRoutines().forEach(function (r) {
        const b = h('button', { type: 'button', class: 'chip routine-chip routine-default', title: '바로 퀘스트로 등록', text: routineLabel(r) });
        b.dataset.routine = 'default:' + (r.key || r.title);
        b.addEventListener('click', function () { registerRoutine(r); });
        grid.append(b);
      });
      const mine = myRoutines();
      mine.forEach(function (r) {
        const wrapC = h('span', { class: 'routine-fav' });
        const b = h('button', { type: 'button', class: 'chip routine-chip routine-mine', title: '바로 퀘스트로 등록', text: '★ ' + routineLabel(r) });
        b.dataset.routine = 'mine:' + r.id;
        b.addEventListener('click', function () { registerRoutine(r); });
        const del = h('button', { type: 'button', class: 'routine-del', 'aria-label': r.title + ' 즐겨찾기 삭제', title: '즐겨찾기 삭제', text: '✕' });
        del.dataset.routineDel = String(r.id);
        del.addEventListener('click', function (e) { e.stopPropagation(); deleteFavorite(r); });
        wrapC.append(b, del);
        grid.append(wrapC);
      });
      if (!mine.length) grid.append(h('div', { class: 'routine-empty', text: '아직 내 즐겨찾기가 없습니다. 아래에서 제목·카테고리·난이도를 고르고 [★ 즐겨찾기 저장]을 누르면 여기에 추가됩니다.' }));
      routineBox.append(grid);
      const saveLine = h('div', { class: 'btn-row routine-save-row' });
      const saveBtn = h('button', { type: 'button', class: 'btn ghost sm', text: '★ 현재 내용 즐겨찾기 저장' });
      saveBtn.addEventListener('click', saveFavorite);
      saveLine.append(saveBtn);
      routineBox.append(saveLine);
    }
    renderRoutines();

    wrap.append(h('label', { class: 'field-label', text: '퀘스트 제목 (2~60자)' }));
    const titleInput = h('input', { class: 'input', type: 'text', maxlength: '60', placeholder: '예: 수학 28번 예시문항 풀기', autocomplete: 'off' });
    wrap.append(titleInput);

    wrap.append(h('label', { class: 'field-label', text: '카테고리' }));
    const catChips = h('div', { class: 'chips' });
    cats.forEach(function (c) {
      const b = h('button', { type: 'button', class: 'chip' + (form.cat === c.key ? ' on' : ''), text: c.icon + ' ' + c.name });
      b.addEventListener('click', function () {
        form.cat = c.key;
        catChips.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        updatePreview();
      });
      catChips.append(b);
    });
    wrap.append(catChips);

    wrap.append(h('label', { class: 'field-label', text: '퀘스트 유형 — 모의고사 목표는 성취 능력치를 올립니다' }));
    const goalChips = h('div', { class: 'chips' });
    [['normal', '⚔ 일반 퀘스트'], ['mock', '🏆 모의고사 목표 달성']].forEach(function (pair) {
      const b = h('button', { type: 'button', class: 'chip' + (form.goalType === pair[0] ? ' on' : ''), text: pair[1], dataset: { goalType: pair[0] } });
      b.addEventListener('click', function () {
        form.goalType = pair[0];
        goalChips.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        updatePreview();
      });
      goalChips.append(b);
    });
    wrap.append(goalChips);

    wrap.append(h('label', { class: 'field-label', text: '난이도 — 어려울수록 XP와 최소 대기가 커집니다' }));
    const diffChips = h('div', { class: 'chips' });
    diffs.forEach(function (d) {
      const b = h('button', { type: 'button', class: 'chip diff-opt d-' + d.key + (form.diff === d.key ? ' on' : ''), text: d.name + ' · +' + d.xp + ' XP · ' + fmtDur(d.min_wait) });
      b.dataset.diff = d.key;
      b.addEventListener('click', function () {
        form.diff = d.key;
        diffChips.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        updatePreview();
      });
      diffChips.append(b);
    });
    wrap.append(diffChips);
    const diffDesc = h('div', { class: 'hint' });
    wrap.append(diffDesc);

    wrap.append(h('label', { class: 'field-label', text: '제한시간 (분)' }));
    const limitChips = h('div', { class: 'chips' });
    const presets = [5, 10, 15, 30, 60, 120];
    const customInput = h('input', { class: 'input', type: 'number', inputmode: 'numeric', min: String(lim.min), max: String(lim.max), placeholder: '직접 입력 (' + lim.min + '~' + lim.max + '분)', style: 'margin-top:8px' });
    function syncLimitChips() {
      limitChips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', parseInt(x.dataset.lim, 10) === form.limit && !form.custom); });
    }
    presets.forEach(function (m) {
      const b = h('button', { type: 'button', class: 'chip' + (form.limit === m && !form.custom ? ' on' : ''), text: m + '분' });
      b.dataset.lim = String(m);
      b.addEventListener('click', function () {
        form.limit = m; form.custom = ''; customInput.value = '';
        syncLimitChips(); updatePreview();
      });
      limitChips.append(b);
    });
    customInput.addEventListener('input', function () {
      const v = parseInt(customInput.value, 10);
      if (!isNaN(v) && v >= lim.min && v <= lim.max) { form.limit = v; form.custom = String(v); }
      else { form.custom = ''; }
      syncLimitChips(); updatePreview();
    });
    wrap.append(limitChips, customInput);

    const prevMain = h('div', { class: 'preview-main' });
    const prevSub = h('div', { class: 'preview-sub' });
    const prevBox = h('div', { class: 'preview-box' }, prevMain, prevSub);
    wrap.append(prevBox);

    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: '⚔ 퀘스트 수락' });
    wrap.append(h('div', { class: 'btn-row' }, submit));

    function updatePreview() {
      const L = form.limit;
      const d = diffInfo(form.diff);
      const mw = calcMinWait(L, form.diff);
      const need = minLimitFor(form.diff);
      const tooShort = L * 60 < mw + 30;
      prevMain.textContent = '난이도 ' + d.name + '  ·  +' + d.xp + ' XP  ·  💎' + (d.mana || 0) + ' 마석  ·  최소 대기 ' + fmtDur(mw) + ' 후 인증 가능';
      const studyCfg = (State.cfg && State.cfg.study) || FALLBACK_CONFIG.study;
      let abTxt;
      if (form.goalType === 'mock') abTxt = '🏆 모의고사 목표 완료 → 성취 +' + ((studyCfg.mock_ability_xp || {})[form.diff] || 40) + ' XP';
      else if (form.cat === 'exercise') abTxt = '❤ 운동 퀘스트 완료 → 생명력 +' + ((studyCfg.quest_ability_xp || {})[form.diff] || 20) + ' XP';
      else abTxt = '🔥 퀘스트 완료 → 의지 +' + ((studyCfg.quest_ability_xp || {})[form.diff] || 20) + ' XP';
      prevSub.textContent = abTxt + '  ·  제한시간 ' + L + '분(최소 ' + need + '분) · 하루 XP 상한 ' + cfgDailyCap() + '.';
      prevSub.classList.toggle('warn', tooShort);
      if (tooShort) prevSub.textContent = '⚠ 제한시간이 너무 짧습니다 — ' + d.name + ' 난이도는 ' + need + '분 이상으로 설정하세요.';
      diffDesc.textContent = d.name + ' 난이도: ' + (d.desc || '') + ' — 완료 시 +' + d.xp + ' XP · 💎' + (d.mana || 0) + ' 마석, 최소 대기 ' + fmtDur(d.min_wait) + '.';
      submit.disabled = tooShort;
    }
    updatePreview();

    const handle = openSheet('퀘스트 발령 — 생존 서약', wrap, { tag: 'QUEST ACCEPT' });
    submit.addEventListener('click', async function () {
      const title = titleInput.value.trim();
      if (title.length < 2) { errLine.textContent = '퀘스트 제목은 2~60자로 입력해 주세요.'; titleInput.focus(); return; }
      if (title.length > 60) { errLine.textContent = '퀘스트 제목은 60자 이하로 입력해 주세요.'; return; }
      if (form.limit < lim.min || form.limit > lim.max) { errLine.textContent = '제한시간은 ' + lim.min + '~' + lim.max + '분 사이로 설정해 주세요.'; return; }
      const mw = calcMinWait(form.limit, form.diff);
      if (form.limit * 60 < mw + 30) { errLine.textContent = diffInfo(form.diff).name + ' 난이도는 제한시간을 ' + minLimitFor(form.diff) + '분 이상으로 설정해야 합니다.'; return; }
      submit.disabled = true; submit.textContent = '등록 중...';
      const res = await api('POST', 'api/quests', { title: title, category: form.cat, difficulty: form.diff, limit_min: form.limit, goal_type: form.goalType });
      submit.disabled = false; submit.textContent = '⚔ 퀘스트 수락';
      if (!res.ok) { errLine.textContent = res.message || '퀘스트를 등록하지 못했습니다.'; toast(res.message || '퀘스트를 등록하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast('[퀘스트 발령] 【' + res.quest.title + '】 과제가 부여되었습니다. ' + fmtDur(res.quest.min_wait_sec) + ' 뒤부터 인증할 수 있어요.', 'ok');
      await refreshMe();
    });
    setTimeout(function () { try { titleInput.focus(); } catch (e) {} }, 120);
  }

  function confirmCancelQuest(q) {
    openConfirm({
      title: '퀘스트 취소',
      body: '“' + q.title + '” 퀘스트를 취소할까요? 취소한 퀘스트는 기록에 남지 않습니다.',
      confirmLabel: '취소하기', danger: true, focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/quests/' + q.id + '/cancel', {});
        if (!res.ok) { toast(res.message || '취소하지 못했습니다.', 'warn'); return false; }
        toast('퀘스트를 취소했습니다.', 'ok');
        await refreshMe();
        return true;
      }
    });
  }

  function openCompleteSheet(q) {
    if (nowS() < q.unlock_at) { toast('아직 인증할 수 없습니다. 최소 대기 시간이 지나야 합니다.', 'warn'); return; }
    if (nowS() >= q.due_at) { toast('제한시간이 지나 만료된 퀘스트입니다.', 'warn'); return; }
    const cat = catOf(q.category);
    const wrap = h('div');

    const qinfo = h('div', { class: 'sys complete-quest' });
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'cat-chip' }, h('span', { text: cat.icon }), h('span', { text: cat.name })));
    top.append(h('span', { class: 'pill on', text: '인증 가능' }));
    top.append(h('span', { class: 'xp-chip', text: '+' + q.xp + ' XP' }));
    qinfo.append(top);
    qinfo.append(h('div', { class: 'q-title', text: q.title }));
    let cmeta = '제한시간 ' + q.limit_min + '분 · 남은 시간 ' + fmtCountdown(q.due_at - nowS()) + ' · 일일 상한이 남아야 XP가 지급됩니다.';
    const meNow = State.meData ? State.meData.me : null;
    if (meNow && meNow.pet) {
      const pg = petGradeInfo(meNow.pet.grade);
      cmeta += '  🐾 [' + pg.name + '] ' + meNow.pet.name + ' ' + petMultText(meNow.pet.xp_mult) + ' 배율 → 예상 +' + calcPetXp(q.xp, meNow.pet.xp_mult) + ' XP';
    }
    qinfo.append(h('div', { class: 'q-meta', text: cmeta }));
    qinfo.append(h('div', { class: 'q-meta', text: '완료 보상: +' + q.xp + ' XP (기본) · 💎' + (q.mana_reward != null ? q.mana_reward : (diffInfo(q.difficulty).mana || 0)) + ' 마석' }));
    wrap.append(qinfo);

    // v8: 완료하면 돌려받는 마석·경험치를 맨 위에 크게 표시
    const rewardBox = h('div', { class: 'complete-reward', id: 'complete-reward' });
    rewardBox.append(h('span', { class: 'cr-ico', text: '🎁' }));
    rewardBox.append(h('span', { text: '완료하면 💎' + (q.mana_reward != null ? q.mana_reward : (diffInfo(q.difficulty).mana || 0)) + ' 마석 + 경험치 ' + q.xp + ' XP 획득!' }));
    wrap.append(rewardBox);

    wrap.append(h('label', { class: 'field-label', text: '한 줄 인증 · 소감 (필수)' }));
    const ta = h('textarea', { class: 'textarea', id: 'complete-reflection', maxlength: '120', rows: '3', placeholder: '예: 28번 예시문항 끝까지 풀었고 틀린 2개 오답노트 정리함' });
    const counter = h('div', { class: 'hint right mono', text: '0 / 120' });
    ta.addEventListener('input', function () { counter.textContent = ta.value.length + ' / 120'; });
    wrap.append(ta, counter);

    wrap.append(h('label', { class: 'field-label', text: '인증샷 (선택 · 160px 이하로 자동 압축)' }));
    let proofData = null;
    const fileInput = h('input', { type: 'file', accept: 'image/*', class: 'file-hidden' });
    const photoBtn = h('button', { type: 'button', class: 'btn ghost', text: '📷 인증샷 첨부' });
    photoBtn.addEventListener('click', function () { fileInput.click(); });
    const previewWrap = h('div', { class: 'photo-preview' });
    fileInput.addEventListener('change', async function () {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        proofData = await resizeImageFile(f, 160, 42000);
        clear(previewWrap);
        const img = document.createElement('img');
        img.src = proofData; img.alt = '인증샷 미리보기';
        const del = h('button', { type: 'button', class: 'btn ghost sm', text: '삭제' });
        del.addEventListener('click', function () { proofData = null; clear(previewWrap); fileInput.value = ''; });
        previewWrap.append(img, del);
      } catch (e) {
        toast('이미지를 불러올 수 없습니다. 다른 사진을 시도해 주세요.', 'warn');
      }
    });
    wrap.append(photoBtn, fileInput, previewWrap);

    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: '⚔ 인증 완료' });
    wrap.append(h('div', { class: 'btn-row' }, submit));

    const handle = openSheet(q.title, wrap, { tag: 'QUEST CLEAR 인증' });
    submit.addEventListener('click', async function () {
      const reflection = ta.value.trim();
      if (!reflection) { errLine.textContent = '한 줄 인증/소감을 적어 주세요.'; ta.focus(); return; }
      if (reflection.length > 120) { errLine.textContent = '인증/소감은 120자 이하로 적어 주세요.'; return; }
      submit.disabled = true; submit.textContent = '인증 처리 중...';
      const res = await api('POST', 'api/quests/' + q.id + '/complete', { reflection: reflection, proof: proofData || undefined });
      submit.disabled = false; submit.textContent = '⚔ 인증 완료';
      if (!res.ok) {
        errLine.textContent = res.message || '인증에 실패했습니다.';
        toast(res.message || '인증에 실패했습니다.', 'warn');
        if (res.error === 'expired' || res.error === 'not_active') { closeSheet(handle); await refreshMe(); }
        return;
      }
      closeSheet(handle);
      playQuestClear(res, q);
      await refreshMe();
    });
  }

  async function viewProof(qid, title) {
    const res = await api('GET', 'api/quests/' + qid + '/proof');
    if (!res.ok) { toast(res.message || '인증샷을 불러올 수 없습니다.', 'warn'); return; }
    const wrap = h('div');
    if (res.photo) {
      const img = document.createElement('img');
      img.src = res.photo; img.alt = '인증샷'; img.className = 'proof-full';
      wrap.append(img);
    } else wrap.append(h('div', { class: 'empty', text: '인증샷이 없습니다.' }));
    openSheet(title || '인증샷', wrap, { tag: 'PROOF' });
  }

  // ======================================================================
  // Quest clear FX
  // ======================================================================
  function animateNumber(el, from, to, dur, fmt) {
    const start = (window.performance && performance.now) ? performance.now() : Date.now();
    function step(t) {
      const nowP = (window.performance && performance.now) ? performance.now() : Date.now();
      const p = Math.min(1, (nowP - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (fmt || String)(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function playQuestClear(res, quest) {
    const root = document.getElementById('fx-root');
    if (!root) return;
    const fx = h('div', { class: 'fx-clear' });
    fx.append(h('div', { class: 'fx-flash' }));
    fx.append(h('div', { class: 'fx-shock' }));
    fx.append(h('div', { class: 'fx-slash s1' }), h('div', { class: 'fx-slash s2' }), h('div', { class: 'fx-slash s3' }));
    const box = h('div', { class: 'fx-box' });
    box.append(h('div', { class: 'fx-sub mono', text: '[격파 성공!]' }));
    box.append(h('div', { class: 'fx-title', text: '격파 성공!' }));
    box.append(h('div', { class: 'fx-quest', text: quest ? quest.title : '' }));
    const xpLine = h('div', { class: 'fx-xp mono' });
    const xpNum = h('span', { class: 'fx-xp-num', text: '+0' });
    xpLine.append(xpNum, h('span', { text: ' XP' }));
    box.append(xpLine);
    if (res.pet && res.pet_mult && res.pet_mult !== 1) {
      const pg = petGradeInfo(res.pet.grade);
      const pnote = h('div', { class: 'fx-pet-note pg-' + res.pet.grade });
      pnote.append(petMiniEl(res.pet, 24), h('span', { text: '[' + pg.name + '] ' + res.pet.name + ' ' + petMultText(res.pet_mult) + ' 배율 — 기본 ' + res.quest_xp + ' → ' + (res.effective_xp || res.quest_xp) + ' XP' }));
      box.append(pnote);
    }
    if (res.mana_awarded) box.append(h('div', { class: 'fx-mana mono', text: '💎 +' + res.mana_awarded + ' 마석' }));
    if (res.ability_gain && res.ability_gain.name) {
      const ag = res.ability_gain;
      const perk = h('div', { class: 'fx-perk' + (ag.key === 'vitality' ? ' vitality' : '') });
      perk.append(h('span', { text: (ag.icon || '✦') + ' ' + ag.name + ' +' + ag.delta + ' XP' }));
      if (ag.level_up) perk.append(h('span', { text: ' · ' + ag.level_text + ' 달성!' }));
      box.append(perk);
    }
    if (res.pet_xp_event && res.pet_xp_event.pet_xp_gain) {
      const pe = res.pet_xp_event;
      box.append(h('div', { class: 'fx-pet-xp', text: '🐾 장착 펫 +' + pe.pet_xp_gain + ' XP' + (pe.level_up ? '  ·  Lv.' + pe.pet_level_after + ' 달성!' : '') }));
    }
    if (res.capped) box.append(h('div', { class: 'fx-note', text: '일일 XP 상한 도달 — 남은 상한만큼만 지급되었습니다. (' + res.awarded + ' / ' + (res.effective_xp || res.quest_xp) + ' XP)' }));
    if (res.streak > 1) box.append(h('div', { class: 'fx-note', text: '🔥 연속 달성 ' + res.streak + '일' }));
    if (res.grade_after && res.grade_after !== res.grade_before) {
      const gu = h('div', { class: 'fx-gradeup' });
      gu.append(h('span', { class: 'fx-gu-label', text: '등급 상승!' }));
      gu.append(h('b', { class: 'fx-gu-from', text: res.grade_before }));
      gu.append(h('span', { class: 'fx-gu-arrow', text: '→' }));
      gu.append(h('b', { class: 'fx-gu-to', text: res.grade_after }));
      box.append(gu);
    }
    fx.append(box);
    root.append(fx);
    requestAnimationFrame(function () { fx.classList.add('run'); });
    document.body.classList.add('shake');
    setTimeout(function () { document.body.classList.remove('shake'); }, 520);
    animateNumber(xpNum, 0, res.awarded || 0, 650, function (v) { return '+' + v; });
    const dismiss = function () { if (fx.parentNode) fx.remove(); };
    fx.addEventListener('click', dismiss);
    setTimeout(dismiss, 2900);
  }

  // ======================================================================
  // STUDY VIEW (v3) — 과목·스톱워치·통계·오답 노트·모험 일지
  // ======================================================================
  function studyCfg() { return (State.cfg && State.cfg.study) || FALLBACK_CONFIG.study; }
  function adventureMoods() { return (State.cfg && State.cfg.adventure_moods) || FALLBACK_CONFIG.adventure_moods; }
  function moodInfo(key) {
    const list = adventureMoods();
    for (let i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[1] || { key: 'good', name: '좋음', emoji: '😊' };
  }
  function summarizeEvents(events, msg) {
    let text = msg || '';
    (events || []).forEach(function (e) {
      if (!e) return;
      if (e.type === 'ability' && e.ability) {
        text += '  ' + (e.ability.icon || '✦') + ' ' + e.ability.name + ' +' + e.ability.delta + ' XP' + (e.ability.level_up ? ' (' + e.ability.level_text + ' 달성!)' : '');
      } else if (e.type === 'goal_achieved') {
        text += '  🎉 ' + e.subject_name + ' 목표 달성! 🏆 성취 +' + e.xp + ' XP';
      } else if (e.type === 'goal_revoked') {
        text += '  (' + e.subject_name + ' 목표 달성 취소)';
      } else if (e.type === 'pet_xp' && e.pet) {
        text += '  🐾 펫 +' + e.pet.pet_xp_gain + ' XP' + (e.pet.level_up ? ' (Lv.' + e.pet.pet_level_after + ' 달성!)' : '');
      } else if (e.type === 'bonus') {
        text += '  ⚡ +' + e.xp + ' XP · 💎 +' + e.mana;
      }
    });
    return text;
  }

  async function loadStudy(date) {
    if (State.studyLoading) return null;
    State.studyLoading = true;
    const d = date || State.studyDate || null;
    const res = await api('GET', 'api/study/overview' + (d ? ('?date=' + encodeURIComponent(d)) : ''));
    State.studyLoading = false;
    if (res.ok) {
      State.study = res;
      State.studyDate = res.date;
      if (res.now) State.offset = res.now - Date.now() / 1000;
      if (State.tab === 'study') renderStudy();
      refreshMe().catch(function () {});
    } else if (res.error === 'network') {
      State.offline = true; renderAll();
    } else {
      toast(res.message || '학습 데이터를 불러오지 못했습니다.', 'warn');
    }
    return res;
  }

  // ======================================================================
  // STUDY VIEW (v9) — 열품타 스타일 빠른 타이머 · 타임라인 · 통계
  // ======================================================================
  const STUDY_PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>';
  const STUDY_PAUSE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.4" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.4" y="5" width="4.2" height="14" rx="1.3"/></svg>';
  const STUDY_QUICK_SUBJECTS = ['국어', '수학', '영어', '한국사', '사탐', '과탐', '논술'];

  function studyColorList() {
    return studyCfg().subject_colors || FALLBACK_CONFIG.study.subject_colors;
  }
  function nextSubjectColor(subs) {
    const colors = studyColorList();
    const used = {};
    (subs || []).forEach(function (s) { used[String(s.color || '').toLowerCase()] = true; });
    for (let i = 0; i < colors.length; i++) if (!used[colors[i].toLowerCase()]) return colors[i];
    return colors[(subs ? subs.length : 0) % colors.length];
  }
  function liveTimerElapsed(timer) {
    if (!timer) return 0;
    const acc = Math.max(0, Number(timer.accumulated_sec || 0));
    return Math.max(0, acc + (timer.running ? Math.max(0, nowS() - timer.started_at) : 0));
  }
  function daySessionsSorted(d) {
    return (d.day_sessions || []).slice().sort(function (a, b) {
      return (a.started_at - b.started_at) || (a.id - b.id);
    });
  }

  function renderStudy() {
    const root = document.getElementById('view-study');
    if (!root) return;
    clear(root);
    if (State.offline) { root.append(offlineNotice()); return; }
    if (!State.meData) { root.append(loadingPanel('학습 데이터를 불러오는 중...')); return; }
    const d = State.study;
    if (!d) {
      root.append(loadingPanel('학습 데이터를 불러오는 중...'));
      if (!State.studyLoading) loadStudy(State.studyDate || null);
      return;
    }
    const timer = d.timer;
    const subs = d.subjects || [];
    if (!State.studyPick || !subs.some(function (s) { return s.id === State.studyPick; })) {
      State.studyPick = timer ? timer.subject_id : (subs[0] ? subs[0].id : null);
    }
    // 1) 상단 대형 총 공부시간 타이머 카드 (기존 테스트 구조 유지: 첫 자식 .timer-card)
    root.append(buildStudyHero(d, timer, subs));
    // 2) 서브탭(타이머 / 타임라인 / 통계) + 본문
    const body = h('div', { class: 'study-body', id: 'study-body' });
    const tabs = h('div', { class: 'study-view-tabs', id: 'study-view-tabs', role: 'tablist' });
    [['timer', '타이머', '⏱'], ['timeline', '타임라인', '📅'], ['stats', '통계', '📊']].forEach(function (it) {
      const b = h('button', {
        type: 'button', class: 'study-view-tab' + ((State.studyView || 'timer') === it[0] ? ' on' : ''),
        dataset: { studyView: it[0] }, role: 'tab', text: it[2] + ' ' + it[1]
      });
      b.addEventListener('click', function () {
        if ((State.studyView || 'timer') === it[0]) return;
        State.studyView = it[0];
        renderStudy();
        loadStudy(State.studyDate);
      });
      tabs.append(b);
    });
    body.append(tabs);
    if (State.studyView === 'timeline') body.append(buildStudyTimeline(d, subs));
    else if (State.studyView === 'stats') body.append(buildStudyStats(d, subs));
    else body.append(buildStudyTimerView(d, subs, timer));
    root.append(body);
  }

  function buildStudyHero(d, timer, subs) {
    const sec = h('section', { class: 'timer-card study-hero' + (timer && timer.running ? ' is-running' : ''), id: 'study-hero' });
    const dateRow = h('div', { class: 'sh-date-row' });
    dateRow.append(h('span', { class: 'sh-date', id: 'study-hero-date', text: studyDateTitle(d.today) }));
    dateRow.append(h('span', { class: 'sh-today-label', text: '오늘 총 공부시간' }));
    sec.append(dateRow);
    const baseToday = d.stats && typeof d.stats.today_sec === 'number' ? d.stats.today_sec : d.day.total_sec;
    const elapsed = liveTimerElapsed(timer);
    const clock = h('div', { class: 'study-total-clock', id: 'study-total-clock', text: fmtHMS(baseToday + elapsed) });
    clock.dataset.baseSec = String(baseToday);
    clock.dataset.timerAcc = String(timer ? (timer.accumulated_sec || 0) : 0);
    clock.dataset.timerStart = String(timer ? timer.started_at : 0);
    clock.dataset.timerRunning = timer && timer.running ? '1' : '0';
    sec.append(clock);
    const nowLine = h('div', { class: 'sh-now-line', id: 'study-now-line' });
    if (timer) {
      const dot = h('span', { class: 'sh-now-dot' + (timer.running ? ' on' : '') });
      const colorDot = h('span', { class: 'sh-now-color' });
      colorDot.style.background = timer.subject_color || '#F59E0B';
      nowLine.append(dot, colorDot);
      nowLine.append(h('span', { class: 'sh-now-text', text: (timer.running ? '공부 중' : '일시정지') + ' · ' + timer.subject_name }));
    } else if (subs.length) {
      nowLine.append(h('span', { class: 'sh-now-dot' }));
      nowLine.append(h('span', { class: 'sh-now-text', text: '▶ 버튼을 누르면 바로 기록이 시작돼요' }));
    } else {
      nowLine.append(h('span', { class: 'sh-now-text', text: '과목을 추가하고 ▶ 버튼으로 시작해 보세요' }));
    }
    sec.append(nowLine);
    if (timer) {
      const ctrl = h('div', { class: 'timer-controls sh-active-actions' });
      if (timer.running) {
        const pauseBtn = h('button', { class: 'btn ghost sm', id: 'timer-pause-btn', text: '⏸ 일시정지' });
        pauseBtn.addEventListener('click', function () { quickTimerPause(pauseBtn); });
        ctrl.append(pauseBtn);
      } else {
        const resumeBtn = h('button', { class: 'btn primary sm', id: 'timer-resume-btn', text: '▶ 이어서' });
        resumeBtn.addEventListener('click', function () { quickTimerResume(resumeBtn); });
        ctrl.append(resumeBtn);
      }
      const finishBtn = h('button', { class: 'btn gold sm', id: 'timer-finish-btn', text: '⏹ 저장' });
      finishBtn.addEventListener('click', function () { finishStopwatch(); });
      const cancelBtn = h('button', { class: 'btn ghost sm', id: 'timer-cancel-btn', text: '취소' });
      cancelBtn.addEventListener('click', function () { confirmCancelTimer(); });
      ctrl.append(finishBtn, cancelBtn);
      sec.append(ctrl);
    }
    return sec;
  }

  function buildStudyTimerView(d, subs, timer) {
    const sec = h('section', { class: 'sys study-panel study-timer-view', id: 'study-timer-view' });
    sec.append(sysHead('SUBJECTS', '과목 ' + subs.length + '개 · ▶ 한 번으로 바로 시작'));
    if (!subs.length) {
      sec.append(h('div', { class: 'empty', text: '등록된 과목이 없습니다. 아래 [＋ 과목 추가]로 바로 시작해 보세요.' }));
    } else {
      const list = h('div', { class: 'subject-list', id: 'subject-list' });
      subs.forEach(function (s) { list.append(buildSubjectRow(s, timer)); });
      sec.append(list);
    }
    const addRow = h('div', { class: 'btn-row', style: 'margin-top:10px' });
    addRow.append(h('button', { class: 'btn ghost subj-add-btn', id: 'subject-add-btn', text: '＋ 과목 추가', onclick: function () { openSubjectSheet(null); } }));
    sec.append(addRow);
    sec.append(h('div', { class: 'hint', style: 'margin-top:8px', text: '▶ 를 누르면 즉시 시작 · 다른 과목 ▶ 를 누르면 이전 과목은 자동 저장되고 바로 전환돼요. ⋮ 에서 이름·색상을 바꾸거나 삭제할 수 있어요.' }));
    return sec;
  }

  function buildSubjectRow(s, timer) {
    const isActive = !!(timer && timer.subject_id === s.id);
    const isRunning = !!(isActive && timer.running);
    const row = h('div', { class: 'sv-row' + (isActive ? ' active' : ''), dataset: { subjectRow: String(s.id) } });
    const btn = h('button', {
      type: 'button', class: 'sv-play' + (isActive && timer && !timer.running ? ' paused' : ''),
      dataset: { subjectPlay: String(s.id) },
      'aria-label': isRunning ? s.name + ' 타이머 일시정지' : s.name + ' 타이머 시작',
      html: isRunning ? STUDY_PAUSE_SVG : STUDY_PLAY_SVG
    });
    btn.style.background = s.color || '#F59E0B';
    btn.addEventListener('click', function () {
      if (isRunning) quickTimerPause(btn);
      else if (isActive && timer && !timer.running) quickTimerResume(btn);
      else quickTimerStart(s);
    });
    row.append(btn);
    row.append(h('span', { class: 'sv-name', text: s.name }));
    const baseSec = (typeof s.today_sec === 'number') ? s.today_sec : (s.day_sec || 0);
    const clock = h('span', { class: 'sv-time sv-clock', text: fmtHMS(baseSec + (isActive ? liveTimerElapsed(timer) : 0)) });
    clock.dataset.baseSec = String(baseSec);
    clock.dataset.active = isActive ? '1' : '0';
    if (isActive && timer) {
      clock.dataset.timerAcc = String(timer.accumulated_sec || 0);
      clock.dataset.timerStart = String(timer.started_at);
      clock.dataset.timerRunning = timer.running ? '1' : '0';
    }
    row.append(clock);
    const more = h('button', { type: 'button', class: 'sv-more', text: '⋮', dataset: { subjectMenu: String(s.id) }, 'aria-label': s.name + ' 과목 메뉴' });
    more.addEventListener('click', function () { openSubjectMenu(s); });
    row.append(more);
    return row;
  }

  function buildStudyTimeline(d, subs) {
    const wrap = h('div', { class: 'study-panel study-tl', id: 'study-timeline' });
    const anchor = d.date;
    const head = h('div', { class: 'tl-head' });
    const monthNav = h('div', { class: 'tl-month-nav' });
    const prevW = h('button', { type: 'button', class: 'tl-nav-btn', text: '‹', 'aria-label': '이전 주', dataset: { tlPrevWeek: '1' } });
    prevW.addEventListener('click', function () { loadStudy(addDaysISO(anchor, -7)); });
    const nextTarget = addDaysISO(anchor, 7);
    const nextW = h('button', { type: 'button', class: 'tl-nav-btn', text: '›', 'aria-label': '다음 주', dataset: { tlNextWeek: '1' }, disabled: nextTarget > d.today });
    nextW.addEventListener('click', function () { if (nextTarget <= d.today) loadStudy(nextTarget); });
    monthNav.append(prevW, h('span', { class: 'tl-month', id: 'tl-month-label', text: anchor.slice(0, 4) + '년 ' + parseInt(anchor.slice(5, 7), 10) + '월' }), nextW);
    const todayBtn = h('button', { type: 'button', class: 'btn ghost sm tl-today-btn', text: '오늘', disabled: anchor === d.today, dataset: { tlToday: '1' } });
    todayBtn.addEventListener('click', function () { loadStudy(d.today); });
    head.append(monthNav, todayBtn);
    wrap.append(head);
    // 주간 날짜 바 (월~일)
    const week = h('div', { class: 'tl-week', id: 'tl-week' });
    weekDaysISO(anchor).forEach(function (iso) {
      const future = iso > d.today;
      const dt = parseIsoUTC(iso);
      const b = h('button', {
        type: 'button',
        class: 'tl-day' + (iso === anchor ? ' on' : '') + (iso === d.today ? ' today' : '') + (future ? ' future' : ''),
        dataset: { tlDate: iso }, disabled: future
      });
      b.append(h('span', { class: 'dow', text: DOW_KO[dt.getUTCDay()] }));
      b.append(h('span', { class: 'dnum', text: String(dt.getUTCDate()) }));
      b.addEventListener('click', function () { if (iso !== State.study.date) loadStudy(iso); });
      week.append(b);
    });
    wrap.append(week);

    const sessions = daySessionsSorted(d);
    const list = h('div', { class: 'tl-list', id: 'tl-list' });
    if (!sessions.length) {
      const empty = h('div', { class: 'tl-empty' });
      empty.append(h('div', { class: 'tl-empty-ico', text: '📝' }));
      empty.append(h('div', { text: anchor === d.today ? '오늘 아직 기록된 공부가 없어요. 위의 ▶ 버튼으로 바로 시작하거나, 기록을 추가해 보세요.' : anchor + '에는 기록된 공부가 없어요.' }));
      list.append(empty);
    } else {
      list.append(h('div', { class: 'tl-blank-top', 'aria-hidden': 'true' }));
    }
    const nowTs = nowS();
    let prevEnd = null;
    sessions.forEach(function (s) {
      if (prevEnd !== null && (s.started_at - prevEnd) >= 60) {
        list.append(buildGapRow(prevEnd, s.started_at, false, subs));
      }
      list.append(buildTimelineSession(s));
      prevEnd = s.ended_at;
    });
    if (anchor === d.today && prevEnd !== null && (nowTs - prevEnd) >= 60) {
      list.append(buildGapRow(prevEnd, nowTs, true, subs));
    }
    wrap.append(list);
    const addRow = h('div', { class: 'btn-row', style: 'margin-top:10px' });
    const addBtn = h('button', { type: 'button', class: 'btn primary grow', id: 'session-add-btn', text: '＋ 공부 기록 추가', dataset: { sessionAdd: '1' } });
    addBtn.addEventListener('click', function () { openSessionSheet(null, null); });
    addRow.append(addBtn);
    wrap.append(addRow);
    wrap.append(h('div', { class: 'hint', text: '세션 사이의 + 빈 시간을 누르면 그 구간에 바로 기록을 추가할 수 있어요. 각 기록의 ⋮ 메뉴에서 과목·시작/종료 시각 변경이나 삭제가 됩니다.' }));
    return wrap;
  }

  function buildGapRow(startTs, endTs, openEnded, subs) {
    const sec = Math.max(0, Math.round(endTs - startTs));
    const row = h('div', { class: 'tl-item tl-item-gap' });
    row.append(h('div', { class: 'tl-timecol', text: hmKoLabel(startTs) }));
    const body = h('div', { class: 'tl-body' });
    const btn = h('button', { type: 'button', class: 'tl-gap', dataset: { tlGapStart: String(Math.floor(startTs)), tlGapEnd: String(Math.floor(endTs)) } });
    btn.append(h('span', { class: 'tl-gap-plus', text: '+' }));
    btn.append(h('span', { class: 'tl-gap-text', text: fmtDurKo(sec) + (openEnded ? ' (지금까지)' : '') }));
    btn.append(h('span', { class: 'tl-gap-sub', text: '눌러서 추가' }));
    btn.addEventListener('click', function () {
      openSessionSheet(null, { started_at: startTs, ended_at: endTs });
    });
    body.append(btn);
    row.append(body);
    return row;
  }

  function buildTimelineSession(s) {
    const row = h('div', { class: 'tl-item', dataset: { sessionId: String(s.id) } });
    row.append(h('div', { class: 'tl-timecol', text: hmKoLabel(s.started_at) }));
    const body = h('div', { class: 'tl-body' });
    const card = h('div', { class: 'tl-card' });
    const bar = h('span', { class: 'tl-bar' });
    bar.style.background = s.subject_color || '#F59E0B';
    card.append(bar);
    const main = h('div', { class: 'tl-main' });
    main.append(h('div', { class: 'tl-subject', text: s.subject_name }));
    main.append(h('div', { class: 'tl-dur', text: fmtDurKo(s.duration_sec) + (s.source === 'stopwatch' ? ' · ⏱ 스톱워치' : ' · ✍ 직접 입력') }));
    if (s.note) main.append(h('div', { class: 'tl-note', text: s.note }));
    card.append(main);
    const more = h('button', { type: 'button', class: 'tl-more', text: '⋮', dataset: { sessionMenu: String(s.id) }, 'aria-label': s.subject_name + ' ' + fmtDurKo(s.duration_sec) + ' 기록 메뉴' });
    more.addEventListener('click', function () { openSessionMenu(s); });
    card.append(more);
    body.append(card);
    row.append(body);
    return row;
  }

  function buildStudyStats(d, subs) {
    const wrap = h('div', { class: 'study-panel study-stats', id: 'study-stats' });
    const range = State.studyRange || 'day';
    const sum = h('section', { class: 'sys' });
    sum.append(sysHead('STUDY SUMMARY', '일 · 주 · 월 학습량 · ' + d.date));
    const sumGrid = h('div', { class: 'study-summary' });
    sumGrid.append(statCell('오늘', fmtDurShort(d.day.total_sec), '⏱', d.date));
    sumGrid.append(statCell('이번 주', fmtDurShort(d.week.total_sec), '📅', d.week.start.slice(5) + ' ~ ' + d.week.end.slice(5)));
    sumGrid.append(statCell('이번 달', fmtDurShort(d.month.total_sec), '🗓', d.month.key + ' · ' + d.day_sessions.length + '세션'));
    sum.append(sumGrid);
    const dateNav = h('div', { class: 'date-nav' });
    const dateInput = h('input', { class: 'input', type: 'date', id: 'study-date-input', value: d.date, max: d.today });
    dateInput.addEventListener('change', function () { if (dateInput.value) loadStudy(dateInput.value); });
    const todayBtn = h('button', { class: 'btn ghost sm', text: '오늘', disabled: d.date === d.today });
    todayBtn.addEventListener('click', function () { loadStudy(d.today); });
    dateNav.append(dateInput, todayBtn);
    sum.append(dateNav);
    wrap.append(sum);

    // 일/주/월 집계
    const agg = h('section', { class: 'sys' });
    agg.append(sysHead('TIMELINE STATS', '일 / 주 / 월 전환'));
    const rangeBar = h('div', { class: 'st-range', id: 'study-range-tabs', role: 'tablist' });
    [['day', '일'], ['week', '주'], ['month', '월']].forEach(function (it) {
      const b = h('button', { type: 'button', class: 'st-range-btn' + (range === it[0] ? ' on' : ''), dataset: { studyRange: it[0] }, role: 'tab', text: it[1] });
      b.addEventListener('click', function () {
        if ((State.studyRange || 'day') === it[0]) return;
        State.studyRange = it[0];
        renderStudy();
      });
      rangeBar.append(b);
    });
    agg.append(rangeBar);
    let totalSec, rangeLabel, subSecOf;
    if (range === 'week') {
      totalSec = d.week.total_sec;
      rangeLabel = d.week.start + ' ~ ' + d.week.end + ' 주간';
      subSecOf = function (s) { return s.week_sec || 0; };
    } else if (range === 'month') {
      totalSec = d.month.total_sec;
      rangeLabel = d.month.key + ' 월간';
      subSecOf = function (s) { return s.month_sec || 0; };
    } else {
      totalSec = d.day.total_sec;
      rangeLabel = d.date + ' 일간';
      subSecOf = function (s) { return s.day_sec || 0; };
    }
    const totalBox = h('div', { class: 'st-total' });
    totalBox.append(h('div', { class: 'st-total-time', id: 'study-stats-total', text: fmtHMS(totalSec) }));
    totalBox.append(h('div', { class: 'st-total-sub', text: rangeLabel + ' · ' + fmtDurKo(totalSec) }));
    agg.append(totalBox);
    if (!subs.length) {
      agg.append(h('div', { class: 'empty', text: '표시할 과목이 없습니다.' }));
    } else {
      const subList = h('div', { class: 'st-sub', id: 'study-stats-subjects' });
      const rows = subs.map(function (s) { return { s: s, sec: Math.max(0, Number(subSecOf(s) || 0)) }; });
      rows.sort(function (a, b) { return b.sec - a.sec || a.s.id - b.s.id; });
      rows.forEach(function (r2) {
        const pct = totalSec > 0 ? Math.round(r2.sec * 1000 / totalSec) / 10 : 0;
        const row = h('div', { class: 'st-sub-row', dataset: { statsSubject: String(r2.s.id) } });
        const head = h('div', { class: 'st-sub-head' });
        const dot = h('span', { class: 'st-sub-dot' });
        dot.style.background = r2.s.color || '#F59E0B';
        head.append(dot);
        head.append(h('span', { class: 'st-sub-name', text: r2.s.name }));
        head.append(h('span', { class: 'st-sub-time', text: fmtHMS(r2.sec) }));
        head.append(h('span', { class: 'st-sub-pct', text: pct + '%' }));
        row.append(head);
        const bar = h('div', { class: 'st-bar' });
        const fill = h('i');
        fill.style.background = r2.s.color || '#F59E0B';
        fill.style.width = (r2.sec > 0 ? Math.max(3, Math.min(100, pct)) : 0) + '%';
        bar.append(fill); row.append(bar);
        subList.append(row);
      });
      agg.append(subList);
    }
    wrap.append(agg);

    // 주간 막대 + 월간 히트맵 (기존 기능 유지)
    const chartSec = h('section', { class: 'sys' });
    chartSec.append(sysHead('WEEKLY · MONTHLY', d.week.start.slice(5) + ' ~ ' + d.week.end.slice(5) + ' · 이번 주 ' + fmtDurKo(d.week.total_sec)));
    const bars = h('div', { class: 'chart-bars' });
    let maxSec = 600;
    d.week_series.forEach(function (x) { if (x.sec > maxSec) maxSec = x.sec; });
    d.week_series.forEach(function (x) {
      const col = h('button', { type: 'button', class: 'chart-col' + (x.date === d.date ? ' anchor' : '') + (x.is_today ? ' today' : ''), style: 'background:none;border:0;padding:0;cursor:pointer', dataset: { chartDate: x.date }, title: x.date + ' · ' + fmtDurKo(x.sec) });
      col.append(h('span', { class: 'cb-min', text: x.min > 0 ? (x.min + '분') : '' }));
      col.append(h('div', { class: 'chart-bar', style: 'height:' + (x.sec > 0 ? Math.max(8, Math.round(x.sec * 76 / maxSec)) : 3) + 'px' }));
      col.append(h('span', { class: 'cb-day', text: x.weekday }));
      col.addEventListener('click', function () { loadStudy(x.date); });
      bars.append(col);
    });
    chartSec.append(bars);
    chartSec.append(h('div', { class: 'field-label', text: d.month.key + ' 월간 기록 — 날짜를 누르면 그 날로 이동' }));
    const heat = h('div', { class: 'heat-grid' });
    d.daily_series.forEach(function (x) {
      let cls = 'heat-cell';
      if (x.min >= 180) cls += ' h4'; else if (x.min >= 120) cls += ' h3'; else if (x.min >= 60) cls += ' h2'; else if (x.min > 0) cls += ' h1';
      if (x.is_today) cls += ' today';
      if (x.is_anchor) cls += ' anchor';
      if (x.is_future) cls += ' future';
      const cell = h('button', { type: 'button', class: cls, text: String(x.day), title: x.date + ' · ' + fmtDurKo(x.sec) });
      cell.addEventListener('click', function () { loadStudy(x.date); });
      heat.append(cell);
    });
    chartSec.append(heat);
    chartSec.append(h('div', { class: 'hint', text: '색이 진할수록 그 날 공부한 시간이 많습니다. (1분~ / 1시간~ / 2시간~ / 3시간~)' }));
    wrap.append(chartSec);

    // 오답 노트 (기존 기능 유지)
    wrap.append(buildWrongNotesSection(d));
    return wrap;
  }

  function buildWrongNotesSection(d) {
    const notesSec = h('section', { class: 'sys', id: 'study-wrong-notes' });
    const allNotes = d.wrong_notes || [];
    const openN = allNotes.filter(function (n) { return !n.reviewed; }).length;
    notesSec.append(sysHead('WRONG NOTES', '오답 · 복습 노트 ' + allNotes.length + '개 · 복습 전 ' + openN));
    const nfRow = h('div', { class: 'filter-row' });
    [['all', '전체'], ['open', '복습 전'], ['done', '복습 완료']].forEach(function (pair) {
      nfRow.append(h('button', { class: 'chip' + (State.noteFilter === pair[0] ? ' on' : ''), text: pair[1], onclick: function () { State.noteFilter = pair[0]; renderStudy(); } }));
    });
    notesSec.append(nfRow);
    notesSec.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn primary grow', id: 'note-add-btn', text: '＋ 오답 기록', onclick: function () { openNoteSheet(null); } })));
    const fNotes = allNotes.filter(function (n) { return State.noteFilter === 'all' || (State.noteFilter === 'done' ? n.reviewed : !n.reviewed); });
    if (!fNotes.length) {
      notesSec.append(h('div', { class: 'empty', text: allNotes.length ? '조건에 맞는 오답 노트가 없습니다.' : '아직 오답 노트가 없습니다. 틀린 문제의 이유와 핵심 포인트를 기록해 보세요. 통찰 XP를 얻습니다.' }));
    } else {
      const nlist = h('div', { class: 'profile-quests' });
      fNotes.forEach(function (n) { nlist.append(noteCard(n)); });
      notesSec.append(nlist);
    }
    return notesSec;
  }

  function openSubjectMenu(s) {
    const wrap = h('div', { class: 'qform' });
    wrap.append(h('div', { class: 'hint', text: '“' + s.name + '” 과목의 이름·색상을 바꾸거나 삭제할 수 있어요.' }));
    let handle = null;
    const edit = h('button', { class: 'btn primary big', text: '✏️ 이름 · 색상 변경', dataset: { subjectEdit: String(s.id) } });
    edit.addEventListener('click', function () { closeSheet(handle); openSubjectSheet(s); });
    const del = h('button', { class: 'btn danger big', text: '🗑 과목 삭제', dataset: { subjectDel: String(s.id) }, style: 'margin-top:8px' });
    del.addEventListener('click', function () { closeSheet(handle); confirmDeleteSubject(s); });
    wrap.append(edit, del);
    handle = openSheet('과목 관리', wrap, { tag: 'SUBJECT' });
  }

  function openSessionMenu(s) {
    const wrap = h('div', { class: 'qform' });
    const info = h('div', { class: 'hint' });
    const dot = h('span', { class: 'subj-dot' });
    dot.style.background = s.subject_color || '#F59E0B'; dot.style.color = s.subject_color || '#F59E0B';
    info.append(dot);
    info.append(document.createTextNode(' ' + s.subject_name + ' · ' + fmtDurKo(s.duration_sec) + ' (' + hmKoLabel(s.started_at) + ' ~ ' + hmKoLabel(s.ended_at) + ')'));
    wrap.append(info);
    let handle = null;
    const edit = h('button', { class: 'btn primary big', text: '✏️ 과목 · 시작/종료 시각 수정', dataset: { sessionEdit: String(s.id) } });
    edit.addEventListener('click', function () { closeSheet(handle); openSessionSheet(s, null); });
    const del = h('button', { class: 'btn danger big', text: '🗑 기록 삭제', dataset: { sessionDel: String(s.id) }, style: 'margin-top:8px' });
    del.addEventListener('click', function () { closeSheet(handle); confirmDeleteSession(s); });
    wrap.append(edit, del);
    handle = openSheet('공부 기록 관리', wrap, { tag: 'STUDY SESSION' });
  }

  async function quickTimerStart(s) {
    const res = await api('POST', 'api/study/timer/start', { subject_id: s.id, auto_switch: true, note: '' });
    if (!res.ok) { toast(res.message || '타이머를 시작하지 못했습니다.', 'warn'); await loadStudy(State.studyDate); return; }
    let msg = '▶ ' + s.name + ' 공부 시작!';
    if (res.session) {
      msg = summarizeEvents(res.events, '⏱ ' + res.session.subject_name + ' ' + fmtDurKo(res.session.duration_sec) + ' 자동 저장 · ' + s.name + ' 시작!');
    } else if (res.discarded_sec) {
      msg = '이전 과목 ' + fmtDurKo(res.discarded_sec) + '은 1분 미만이라 저장하지 않고 ' + s.name + ' 시작!';
    }
    toast(msg, 'ok');
    if (res.now) State.offset = res.now - Date.now() / 1000;
    await loadStudy(State.studyDate);
    refreshMe().catch(function () {});
  }

  async function quickTimerPause(btn) {
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/study/timer/pause', {});
    if (btn) btn.disabled = false;
    if (!res.ok) toast(res.message || '일시정지하지 못했습니다.', 'warn');
    await loadStudy(State.studyDate);
  }

  async function quickTimerResume(btn) {
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/study/timer/resume', {});
    if (btn) btn.disabled = false;
    if (!res.ok) toast(res.message || '이어서 시작하지 못했습니다.', 'warn');
    await loadStudy(State.studyDate);
  }

  function noteCard(n) {
    const card = h('div', { class: 'note-card' + (n.reviewed ? ' done' : '') });
    const top = h('div', { class: 'q-top' });
    const dot = h('span', { style: 'color:' + (n.subject_color || '#C5A15A'), text: '●' });
    top.append(h('span', { class: 'cat-chip' }, dot, h('span', { text: n.subject_name })));
    top.append(h('span', { class: 'pill ' + (n.reviewed ? 'done' : 'lock'), text: n.reviewed ? '✔ 복습 완료' : '○ 복습 전' }));
    const stack = h('div', { class: 'note-card-body' });
    stack.append(top);
    stack.append(h('div', { class: 'q-title', text: n.title }));
    if (n.memo) stack.append(h('div', { class: 'q-reflection', text: n.memo }));
    card.append(stack);
    const btns = h('div', { class: 'btn-row' });
    const rv = h('button', { class: 'btn ' + (n.reviewed ? 'ghost' : 'primary') + ' sm', text: n.reviewed ? '복습 완료 해제' : '✔ 복습 완료 체크', dataset: { noteReview: String(n.id) } });
    rv.addEventListener('click', function () { toggleNoteReviewed(n, rv); });
    const eb = h('button', { class: 'btn ghost sm', text: '수정', dataset: { noteEdit: String(n.id) } });
    eb.addEventListener('click', function () { openNoteSheet(n); });
    const db = h('button', { class: 'btn danger sm', text: '삭제', dataset: { noteDel: String(n.id) } });
    db.addEventListener('click', function () { confirmDeleteNote(n); });
    btns.append(rv, eb, db);
    card.append(btns);
    return card;
  }

  function advLogCard(lg, opts) {
    opts = opts || {};
    const card = h('div', { class: 'adv-card' });
    const head = h('div', { class: 'adv-head' });
    head.append(h('span', { class: 'adv-mood', text: lg.mood_emoji || '😊' }));
    head.append(h('span', { class: 'adv-title', text: lg.title }));
    head.append(h('span', { class: 'pill ' + (lg.shared ? 'on' : 'off'), text: lg.shared ? '👥 친구 공개' : '🔒 나만 보기' }));
    head.append(h('span', { class: 'adv-date mono', text: lg.log_date }));
    card.append(head);
    if (lg.body) card.append(h('div', { class: 'adv-body', text: lg.body }));
    if (!opts.readonly) {
      const btns = h('div', { class: 'btn-row' });
      const eb = h('button', { class: 'btn ghost sm', text: '수정', dataset: { advEdit: String(lg.id) } });
      eb.addEventListener('click', function () { openAdventureSheet(lg); });
      const db = h('button', { class: 'btn danger sm', text: '삭제', dataset: { advDel: String(lg.id) } });
      db.addEventListener('click', function () { confirmDeleteAdventure(lg); });
      btns.append(eb, db);
      card.append(btns);
    }
    return card;
  }

  async function finishStopwatch() {
    const res = await api('POST', 'api/study/timer/finish', {});
    if (!res.ok) { toast(res.message || '세션을 저장하지 못했습니다.', 'warn'); await loadStudy(State.studyDate); return; }
    const s = res.session || {};
    toast(summarizeEvents(res.events, '⏱ ' + s.subject_name + ' ' + fmtDurKo(s.duration_sec) + ' 저장!'), 'ok');
    await loadStudy(State.studyDate);
    refreshMe().catch(function () {});
  }

  function confirmCancelTimer() {
    openConfirm({
      title: '스톱워치 취소', body: '진행 중인 타이머를 취소할까요? 이번 학습 시간은 기록으로 저장되지 않습니다.',
      confirmLabel: '타이머 취소', danger: true, focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/study/timer/cancel', {});
        if (!res.ok) { toast(res.message || '취소하지 못했습니다.', 'warn'); return false; }
        toast('타이머를 취소했습니다.', 'ok');
        await loadStudy(State.studyDate);
        return true;
      }
    });
  }

  function subjectSelectChips(initialId) {
    const subs = (State.study && State.study.subjects) || [];
    const state = { id: initialId || (subs[0] ? subs[0].id : null) };
    const wrap = h('div', { class: 'chips' });
    subs.forEach(function (s) {
      const b = h('button', { type: 'button', class: 'chip subj-pick' + (state.id === s.id ? ' on' : ''), dataset: { subjPick: String(s.id) }, text: s.name });
      b.addEventListener('click', function () {
        state.id = s.id;
        wrap.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      });
      wrap.append(b);
    });
    return { el: wrap, get: function () { return state.id; }, set: function (id) { state.id = id; }, subs: subs };
  }

  function openSubjectSheet(sub) {
    const editing = !!sub;
    const colors = studyColorList();
    let pickedColor = sub ? sub.color : nextSubjectColor(State.study && State.study.subjects);
    const swatches = colors.slice();
    if (sub && sub.color && colors.map(function (c) { return c.toLowerCase(); }).indexOf(String(sub.color).toLowerCase()) < 0) swatches.unshift(sub.color);
    const wrap = h('div', { class: 'qform', id: 'subject-form' });
    if (!editing) wrap.append(h('div', { class: 'hint', text: '과목 이름만 정하면 끝! 빠른 추천 칩을 눌러 바로 추가해 보세요.' }));
    wrap.append(h('label', { class: 'field-label', text: '과목 이름 (1~20자)' }));
    const nameIn = h('input', { class: 'input', type: 'text', id: 'subject-name-input', maxlength: '20', value: sub ? sub.name : '', placeholder: '예: 수학', autocomplete: 'off' });
    wrap.append(nameIn);
    wrap.append(h('label', { class: 'field-label', style: 'margin-top:12px', text: '빠른 추천' }));
    const quick = h('div', { class: 'chips', id: 'subject-quick-chips' });
    STUDY_QUICK_SUBJECTS.forEach(function (nm) {
      const b = h('button', { type: 'button', class: 'chip' + (sub && sub.name === nm ? ' on' : ''), text: nm, dataset: { quickSubject: nm } });
      b.addEventListener('click', function () {
        nameIn.value = nm;
        quick.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        errLine.textContent = '';
      });
      quick.append(b);
    });
    wrap.append(quick);
    wrap.append(h('label', { class: 'field-label', style: 'margin-top:14px', text: '과목 색상' }));
    const colorWrap = h('div', { class: 'subj-palette', id: 'subject-color-palette' });
    swatches.forEach(function (c) {
      const b = h('button', {
        type: 'button', class: 'subj-color' + (String(pickedColor || '').toLowerCase() === c.toLowerCase() ? ' on' : ''),
        style: { background: c }, dataset: { color: c }, 'aria-label': '색상 ' + c
      });
      b.addEventListener('click', function () {
        pickedColor = c;
        colorWrap.querySelectorAll('.subj-color').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      });
      colorWrap.append(b);
    });
    wrap.append(colorWrap);
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: editing ? '과목 저장' : '과목 추가' });
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet(editing ? '과목 수정' : '과목 추가', wrap, { tag: 'SUBJECT' });
    submit.addEventListener('click', async function () {
      const name = nameIn.value.trim();
      if (name.length < 1 || name.length > 20) { errLine.textContent = '과목 이름은 1~20자로 입력해 주세요.'; return; }
      submit.disabled = true;
      const payload = { name: name, color: pickedColor };
      const res = editing
        ? await api('POST', 'api/study/subjects/' + sub.id + '/update', payload)
        : await api('POST', 'api/study/subjects', payload);
      submit.disabled = false;
      if (!res.ok) { errLine.textContent = res.message || '저장하지 못했습니다.'; toast(res.message || '저장하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast(res.message || '저장했습니다.', 'ok');
      await loadStudy(State.studyDate);
      refreshMe().catch(function () {});
    });
    setTimeout(function () { try { if (!editing) nameIn.focus(); } catch (e) {} }, 80);
  }

  function confirmDeleteSubject(s) {
    openConfirm({
      title: '과목 삭제', danger: true, focusConfirm: true, confirmLabel: '과목 삭제', focusInput: false,
      body: '“' + s.name + '” 과목을 삭제할까요? 이 과목의 학습 세션·오답 노트·목표 달성 기록도 함께 삭제되고, 그동안 얻은 지혜·통찰·성취 XP와 펫 경험치도 회수됩니다.',
      onConfirm: async function () {
        const res = await api('POST', 'api/study/subjects/' + s.id + '/delete', {});
        if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return false; }
        toast((res.message || '과목을 삭제했습니다.') + ' (세션 ' + res.deleted_sessions + '개 · 오답 ' + res.deleted_notes + '개 정리)', 'ok');
        await loadStudy(State.studyDate);
        refreshMe().catch(function () {});
        return true;
      }
    });
  }

  function openSessionSheet(session, gap) {
    if (!State.study) return;
    const editing = !!session;
    const subs = State.study.subjects || [];
    if (!subs.length) { toast('과목을 추가해 주세요.', 'warn'); openSubjectSheet(null); return; }
    const today = State.study.today;
    const initialDate = session ? session.study_date : (State.study.date || today);
    function secToInput(sec) {
      sec = Math.max(0, Math.floor(sec));
      return String(Math.floor(sec / 3600)).padStart(2, '0') + ':' + String(Math.floor((sec % 3600) / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
    }
    let startVal, endVal;
    if (session) {
      startVal = timeInputValue(session.started_at);
      endVal = timeInputValue(session.ended_at);
    } else if (gap) {
      startVal = timeInputValue(gap.started_at);
      endVal = timeInputValue(gap.ended_at);
    } else if (initialDate === today) {
      const p = kstHMS(nowS());
      const nowSec = p.h * 3600 + p.m * 60 + p.s;
      endVal = secToInput(nowSec);
      startVal = secToInput(Math.max(0, nowSec - 1800));
    } else {
      startVal = '09:00:00';
      endVal = '09:30:00';
    }
    const wrap = h('div', { class: 'qform', id: 'session-form' });
    wrap.append(h('label', { class: 'field-label', text: '과목' }));
    const sel = subjectSelectChips(session ? session.subject_id : (State.studyPick || subs[0].id));
    wrap.append(sel.el);
    wrap.append(h('label', { class: 'field-label', style: 'margin-top:12px', text: '날짜 (Asia/Seoul)' }));
    const dateIn = h('input', { class: 'input', type: 'date', id: 'session-date-input', value: initialDate, max: today });
    wrap.append(dateIn);
    const timeRow = h('div', { class: 'time-row' });
    const startCol = h('div', { class: 'time-col' });
    startCol.append(h('label', { class: 'field-label', text: '시작 시각' }));
    const startIn = h('input', { class: 'input', type: 'time', id: 'session-start-input', step: '1', value: startVal });
    startCol.append(startIn);
    const endCol = h('div', { class: 'time-col' });
    endCol.append(h('label', { class: 'field-label', text: '종료 시각' }));
    const endIn = h('input', { class: 'input', type: 'time', id: 'session-end-input', step: '1', value: endVal });
    endCol.append(endIn);
    timeRow.append(startCol, endCol);
    wrap.append(timeRow);
    const preview = h('div', { class: 'hint ok', id: 'session-dur-preview', text: '' });
    wrap.append(preview);
    function updatePreview() {
      const sSec = parseTimeInput(startIn.value), eSec = parseTimeInput(endIn.value);
      if (sSec === null || eSec === null) { preview.textContent = '시작·종료 시각을 입력해 주세요.'; return; }
      if (eSec <= sSec) { preview.textContent = '종료 시각은 시작 시각보다 뒤여야 해요.'; return; }
      const sec = eSec - sSec;
      preview.textContent = '총 ' + fmtDurKo(sec) + ' (' + Math.round(sec / 60) + '분)';
    }
    startIn.addEventListener('input', updatePreview); startIn.addEventListener('change', updatePreview);
    endIn.addEventListener('input', updatePreview); endIn.addEventListener('change', updatePreview);
    updatePreview();
    wrap.append(h('label', { class: 'field-label', style: 'margin-top:12px', text: '메모 (선택)' }));
    const noteIn = h('input', { class: 'input', type: 'text', id: 'session-note-input', maxlength: '120', value: session ? (session.note || '') : '', placeholder: '예: 미적분 28번 예시문항' });
    wrap.append(noteIn);
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: editing ? '기록 저장' : '기록 추가' });
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet(editing ? '공부 기록 수정' : '공부 기록 추가', wrap, { tag: 'STUDY RECORD' });
    submit.addEventListener('click', async function () {
      if (!sel.get()) { errLine.textContent = '과목을 선택해 주세요.'; return; }
      if (!dateIn.value) { errLine.textContent = '날짜를 선택해 주세요.'; return; }
      const sSec = parseTimeInput(startIn.value), eSec = parseTimeInput(endIn.value);
      const maxMin = studyCfg().max_manual_min || 720;
      if (sSec === null || eSec === null) { errLine.textContent = '시작·종료 시각을 모두 입력해 주세요.'; return; }
      if (eSec <= sSec) { errLine.textContent = '종료 시각은 시작 시각보다 뒤여야 합니다.'; return; }
      const dur = eSec - sSec;
      if (dur < 60) { errLine.textContent = '학습 시간은 최소 1분 이상이어야 합니다.'; return; }
      if (dur > maxMin * 60) { errLine.textContent = '한 세션은 최대 ' + maxMin + '분까지 기록할 수 있습니다.'; return; }
      submit.disabled = true;
      const payload = {
        subject_id: sel.get(), date: dateIn.value, note: noteIn.value.trim(),
        start_time: startIn.value, end_time: endIn.value
      };
      const res = editing
        ? await api('POST', 'api/study/sessions/' + session.id + '/update', payload)
        : await api('POST', 'api/study/sessions', payload);
      submit.disabled = false;
      if (!res.ok) { errLine.textContent = res.message || '저장하지 못했습니다.'; toast(res.message || '저장하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast(summarizeEvents(res.events, res.message || '공부 기록을 저장했습니다.'), 'ok');
      await loadStudy(dateIn.value);
      refreshMe().catch(function () {});
    });
  }

  function confirmDeleteSession(s) {
    openConfirm({
      title: '학습 세션 삭제', danger: true, confirmLabel: '세션 삭제', focusInput: false,
      body: '“' + s.subject_name + ' ' + fmtDurKo(s.duration_sec) + '” 학습 세션을 삭제할까요? 지급된 지혜 +' + (s.wisdom_xp || 0) + ' XP와 보너스 보상도 함께 회수됩니다.',
      onConfirm: async function () {
        const res = await api('POST', 'api/study/sessions/' + s.id + '/delete', {});
        if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return false; }
        toast(summarizeEvents(res.events, '학습 세션을 삭제했습니다.'), 'ok');
        await loadStudy(State.studyDate);
        refreshMe().catch(function () {});
        return true;
      }
    });
  }

  function openNoteSheet(note) {
    if (!State.study) return;
    const editing = !!note;
    const subs = State.study.subjects || [];
    if (!subs.length) { toast('과목을 추가해 주세요.', 'warn'); openSubjectSheet(null); return; }
    const wrap = h('div', { class: 'qform' });
    wrap.append(h('label', { class: 'field-label', text: '과목' }));
    const sel = subjectSelectChips(note ? note.subject_id : State.studyPick);
    wrap.append(sel.el);
    wrap.append(h('label', { class: 'field-label', text: '단원 / 제목 (1~80자)' }));
    const titleIn = h('input', { class: 'input', type: 'text', maxlength: '80', value: note ? note.title : '', placeholder: '예: 미분계수 정의' });
    wrap.append(titleIn);
    wrap.append(h('label', { class: 'field-label', text: '메모 — 틀린 이유 / 핵심 포인트' }));
    const memoIn = h('textarea', { class: 'textarea', maxlength: '500', rows: '4', placeholder: '예: h→0 극한에서 부호를 바꾸지 않아 틀렸다. 분모와 분자를 나눠 쓰기.' });
    memoIn.value = note ? (note.memo || '') : '';
    wrap.append(memoIn);
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: editing ? '오답 노트 저장' : '오답 노트 기록' });
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet(editing ? '오답 노트 수정' : '오답 · 복습 노트 기록', wrap, { tag: 'WRONG NOTE' });
    submit.addEventListener('click', async function () {
      if (!sel.get()) { errLine.textContent = '과목을 선택해 주세요.'; return; }
      const title = titleIn.value.trim();
      if (title.length < 1) { errLine.textContent = '단원/제목을 입력해 주세요.'; return; }
      submit.disabled = true;
      const payload = { subject_id: sel.get(), title: title, memo: memoIn.value.trim() };
      const res = editing
        ? await api('POST', 'api/study/wrong-notes/' + note.id + '/update', payload)
        : await api('POST', 'api/study/wrong-notes', payload);
      submit.disabled = false;
      if (!res.ok) { errLine.textContent = res.message || '저장하지 못했습니다.'; toast(res.message || '저장하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast(summarizeEvents(res.events, res.message || '저장했습니다.'), 'ok');
      await loadStudy(State.studyDate);
      refreshMe().catch(function () {});
    });
  }

  async function toggleNoteReviewed(note, btn) {
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/study/wrong-notes/' + note.id + '/review', { reviewed: !note.reviewed });
    if (btn) btn.disabled = false;
    if (!res.ok) { toast(res.message || '처리하지 못했습니다.', 'warn'); return; }
    toast(summarizeEvents(res.events, res.message || '복습 상태를 바꿨습니다.'), 'ok');
    await loadStudy(State.studyDate);
    refreshMe().catch(function () {});
  }

  function confirmDeleteNote(note) {
    openConfirm({
      title: '오답 노트 삭제', danger: true, confirmLabel: '노트 삭제', focusInput: false,
      body: '“' + note.title + '” 오답 노트를 삭제할까요? 지급된 통찰 XP도 함께 회수됩니다.',
      onConfirm: async function () {
        const res = await api('POST', 'api/study/wrong-notes/' + note.id + '/delete', {});
        if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return false; }
        toast('오답 노트를 삭제했습니다.', 'ok');
        await loadStudy(State.studyDate);
        refreshMe().catch(function () {});
        return true;
      }
    });
  }

  function openAdventureSheet(log) {
    const editing = !!log;
    const todayKey = (State.study && State.study.today) || dayKey(nowS());
    const st = { date: log ? log.log_date : todayKey, mood: log ? log.mood : 'good', shared: log ? !!log.shared : false };
    const wrap = h('div', { class: 'qform' });
    wrap.append(h('div', { class: 'hint', text: '오늘의 모험을 제목·기분·본문으로 남겨 보세요. [친구 공개]를 켜면 친구와 운영자가 내 프로필에서 이 일지를 볼 수 있습니다.' }));
    wrap.append(h('label', { class: 'field-label', text: '날짜' }));
    const dateIn = h('input', { class: 'input', type: 'date', value: st.date, max: todayKey });
    dateIn.addEventListener('change', function () { if (dateIn.value) st.date = dateIn.value; });
    wrap.append(dateIn);
    wrap.append(h('label', { class: 'field-label', text: '오늘의 기분' }));
    const moodWrap = h('div', { class: 'chips' });
    adventureMoods().forEach(function (m) {
      const b = h('button', { type: 'button', class: 'chip mood-chip' + (st.mood === m.key ? ' on' : ''), dataset: { mood: m.key }, text: m.emoji + ' ' + m.name });
      b.addEventListener('click', function () {
        st.mood = m.key;
        moodWrap.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      });
      moodWrap.append(b);
    });
    wrap.append(moodWrap);
    wrap.append(h('label', { class: 'field-label', text: '제목 (1~60자)' }));
    const titleIn = h('input', { class: 'input', type: 'text', maxlength: '60', value: log ? log.title : '', placeholder: '예: 수학 28번과의 전쟁' });
    wrap.append(titleIn);
    wrap.append(h('label', { class: 'field-label', text: '본문 (최대 2000자)' }));
    const bodyIn = h('textarea', { class: 'textarea', maxlength: '2000', rows: '6', placeholder: '오늘 있었던 일, 공부한 내용, 느낀 점을 자유롭게 적어 주세요.' });
    bodyIn.value = log ? (log.body || '') : '';
    wrap.append(bodyIn);
    const shareBtn = h('button', { type: 'button', class: 'share-toggle' + (st.shared ? ' on' : ''), id: 'adv-share-toggle', text: st.shared ? '👥 친구 공개 ON' : '🔒 나만 보기' });
    shareBtn.addEventListener('click', function () {
      st.shared = !st.shared;
      shareBtn.classList.toggle('on', st.shared);
      shareBtn.textContent = st.shared ? '👥 친구 공개 ON' : '🔒 나만 보기';
    });
    wrap.append(h('div', { style: 'margin-top:12px' }, shareBtn));
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn primary big', text: editing ? '모험 일지 저장' : '모험 일지 기록' });
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet(editing ? '모험 일지 수정' : '오늘의 모험 일지', wrap, { tag: 'ADVENTURE LOG' });
    submit.addEventListener('click', async function () {
      const title = titleIn.value.trim();
      if (title.length < 1) { errLine.textContent = '제목을 입력해 주세요.'; return; }
      if (!st.date) { errLine.textContent = '날짜를 선택해 주세요.'; return; }
      submit.disabled = true;
      const payload = { log_date: st.date, title: title, mood: st.mood, body: bodyIn.value.trim(), shared: st.shared };
      const res = editing
        ? await api('POST', 'api/adventure-logs/' + log.id + '/update', payload)
        : await api('POST', 'api/adventure-logs', payload);
      submit.disabled = false;
      if (!res.ok) { errLine.textContent = res.message || '저장하지 못했습니다.'; toast(res.message || '저장하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast(res.message || '모험 일지를 저장했습니다.', 'ok');
      await refreshMe();
    });
  }

  function confirmDeleteAdventure(lg) {
    openConfirm({
      title: '모험 일지 삭제', danger: true, confirmLabel: '일지 삭제', focusInput: false,
      body: '“' + lg.title + '” 모험 일지를 삭제할까요? 삭제한 일지는 되돌릴 수 없습니다.',
      onConfirm: async function () {
        const res = await api('POST', 'api/adventure-logs/' + lg.id + '/delete', {});
        if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return false; }
        toast('모험 일지를 삭제했습니다.', 'ok');
        await refreshMe();
        return true;
      }
    });
  }

  // ======================================================================
  // LIVE STUDY VIEW — 지금 공부 중인 모험가 리스트 (2.5D 광장 대체)
  // ======================================================================
  function studyFilterKey() { return State.plazaFilter || 'all'; }
  function plazaFetchedAt() { return Number(State.plazaFetchedAt || 0) || (Date.now() / 1000); }
  function liveExtraSec(u) {
    const at = Number(u && u._fetchedAt ? u._fetchedAt : plazaFetchedAt());
    return Math.max(0, Math.floor(Date.now() / 1000 - at));
  }
  function liveElapsedFor(u) {
    if (!u || !u.study || !u.study.studying) return 0;
    return Math.max(0, Number(u.study.elapsed_sec || 0) + liveExtraSec(u));
  }
  function liveTodayFor(u) {
    if (!u || !u.study) return 0;
    return Math.max(0, Number(u.study.today_sec || 0) + liveExtraSec(u));
  }
  function fmtElapsed(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = sec % 60;
    const mm = (m < 10 ? '0' : '') + m, ss = (s2 < 10 ? '0' : '') + s2;
    return (h > 0 ? h + ':' + mm : mm) + ':' + ss;
  }
  function fmtStudyDur(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    if (h > 0) return h + '시간 ' + m + '분';
    if (m > 0) return m + '분';
    return sec + '초';
  }
  function stopStudyLivePoll() {
    if (State.studyLiveTimer) { clearInterval(State.studyLiveTimer); State.studyLiveTimer = null; }
    if (State.liveTickTimer) { clearInterval(State.liveTickTimer); State.liveTickTimer = null; }
  }
  function startStudyLivePoll() {
    if (State.studyLiveTimer) clearInterval(State.studyLiveTimer);
    State.studyLiveTimer = setInterval(function () {
      if (State.tab !== 'plaza' || State.banned) { stopStudyLivePoll(); return; }
      if (State.sheets && State.sheets.length) return;
      refreshStudyLive().catch(function () {});
    }, 10000);
    if (!State.liveTickTimer) State.liveTickTimer = setInterval(updateLiveClocks, 1000);
  }
  function updateLiveClocks() {
    if (State.tab !== 'plaza') return;
    const byId = {};
    (State.plaza || []).forEach(function (u) { byId[String(u.id)] = u; });
    document.querySelectorAll('.study-live-time[data-uid]').forEach(function (el) {
      const u = byId[el.getAttribute('data-uid')];
      if (u) el.textContent = '⏱ ' + fmtElapsed(liveElapsedFor(u));
    });
    document.querySelectorAll('.study-today-time[data-uid]').forEach(function (el) {
      const u = byId[el.getAttribute('data-uid')];
      if (u) el.textContent = fmtStudyDur(liveTodayFor(u));
    });
  }
  async function refreshStudyLive() {
    const res = await api('GET', 'api/study-live');
    if (!res.ok) return res;
    const at = Date.now() / 1000;
    State.plazaFetchedAt = at;
    if (Array.isArray(res.users)) {
      res.users.forEach(function (u) { u._fetchedAt = at; });
      State.plaza = res.users;
    }
    State.world = {
      students: res.total_students || (State.plaza || []).length,
      studying: res.studying_count || 0,
      cleared: (State.world && State.world.cleared) || 0
    };
    if (State.tab === 'plaza' && !(State.sheets && State.sheets.length)) renderPlazaList();
    return res;
  }

  function studySubnav(activeKey) {
    const unread = State.meData && State.meData.stats ? State.meData.stats.unread || 0 : 0;
    const nav = h('div', { class: 'study-subnav', role: 'tablist', 'aria-label': '스터디 메뉴' });
    const b1 = h('button', {
      type: 'button', class: 'study-subnav-btn' + (activeKey === 'plaza' ? ' on' : ''),
      role: 'tab', 'aria-selected': activeKey === 'plaza' ? 'true' : 'false', dataset: { sub: 'plaza' },
      text: '👥 스터디원', onclick: function () { switchTab('plaza'); }
    });
    const b2 = h('button', {
      type: 'button', class: 'study-subnav-btn' + (activeKey === 'chat' ? ' on' : ''),
      role: 'tab', 'aria-selected': activeKey === 'chat' ? 'true' : 'false', dataset: { sub: 'chat' },
      onclick: function () { switchTab('chat'); }
    });
    b2.append(h('span', { text: '💬 채팅' }));
    b2.append(h('span', { class: 'badge chat-sub-badge', hidden: unread <= 0, text: unread > 99 ? '99+' : String(unread) }));
    nav.append(b1, b2);
    return nav;
  }

  function renderPlaza() {
    const root = document.getElementById('view-plaza');
    if (!root) return;
    const prevActive = document.activeElement;
    const hadFocus = prevActive && prevActive.id === 'plaza-search';
    let selPos = null;
    if (hadFocus) { try { selPos = prevActive.selectionStart; } catch (e) {} }
    clear(root);
    root.append(studySubnav('plaza'));
    const users = State.plaza || [];
    const studyingN = users.filter(function (u) { return u.study && u.study.studying; }).length;
    const todayN = users.filter(function (u) { return u.study && (u.study.today_sec || 0) > 0; }).length;

    const head = h('section', { class: 'sys study-live-head' });
    head.append(sysHead('LIVE STUDY', '지금 공부 중 ' + studyingN + '명'));
    const counter = h('div', { class: 'study-live-counter', id: 'study-live-counter' });
    counter.append(h('span', { class: 'slc-dot' + (studyingN > 0 ? ' on' : '') }));
    counter.append(h('span', { class: 'slc-main', text: '지금 공부 중 ' + studyingN + '명' }));
    counter.append(h('span', { class: 'slc-sub', text: '오늘 공부 ' + todayN + '명 · 전체 ' + users.length + '명' }));
    head.append(counter);

    const filters = h('div', { class: 'study-live-filters', role: 'tablist', 'aria-label': '스터디 목록 필터' });
    [['all', '전체'], ['studying', '공부 중만'], ['today', '오늘 누적 시간순']].forEach(function (f) {
      filters.append(h('button', {
        type: 'button', role: 'tab',
        class: 'chip' + (studyFilterKey() === f[0] ? ' on' : ''),
        'aria-selected': studyFilterKey() === f[0] ? 'true' : 'false',
        text: f[1],
        onclick: function () { State.plazaFilter = f[0]; renderPlaza(); }
      }));
    });
    head.append(filters);

    const search = h('input', { id: 'plaza-search', class: 'input', type: 'search', placeholder: '닉네임 또는 공부 과목 검색', value: State.plazaQuery || '', autocomplete: 'off' });
    search.addEventListener('input', function () { State.plazaQuery = search.value; renderPlazaList(); });
    head.append(search);
    head.append(h('div', { class: 'hint', text: '스톱워치를 켜고 공부 중인 모험가와 오늘 공부한 모험가가 실시간으로 보입니다. 카드를 누르면 프로필에서 좋아요(응원)·친구 요청·1:1 채팅·펫 선물이 가능합니다. 실명·전화번호 없이 닉네임, 캐릭터, 칭호, 과목, 공부 시간만 표시되며, 초기 학습 동기부여를 위해 AI 페이스메이커가 함께 표시됩니다.' }));
    root.append(head);

    root.append(h('div', { id: 'friend-requests' }));
    renderFriendRequests();
    root.append(h('div', { id: 'plaza-list' }));
    renderPlazaList();
    if (hadFocus) {
      try { search.focus(); if (selPos !== null) search.setSelectionRange(selPos, selPos); } catch (e) {}
    }
    startStudyLivePoll();
  }

  function renderFriendRequests() {
    const wrap = document.getElementById('friend-requests');
    if (!wrap) return;
    clear(wrap);
    const fr = (State.meData && State.meData.friend_requests) || { incoming: [], outgoing: [] };
    const inc = fr.incoming || [];
    const out = fr.outgoing || [];
    if (!inc.length && !out.length) return;
    if (inc.length) {
      const sec = h('section', { class: 'sys' });
      sec.append(sysHead('FRIEND REQUESTS', '받은 친구 요청 ' + inc.length + '건'));
      inc.forEach(function (u) {
        const row = h('div', { class: 'friend-req-card' });
        row.append(avatarEl(u, 46));
        const main = h('div', { class: 'friend-req-main' });
        main.append(h('div', { class: 'plaza-name-line' }, h('span', { class: 'plaza-name', text: u.nickname }), gradeBadge(u.grade, '')));
        main.append(h('div', { class: 'hint', text: '친구 요청을 보냈습니다.' }));
        row.append(main);
        const acts = h('div', { class: 'friend-req-actions' });
        const acc = h('button', { class: 'btn primary sm', text: '친구 수락' });
        acc.addEventListener('click', function () { friendAction('accept', u, acc); });
        const rej = h('button', { class: 'btn ghost sm', text: '거절' });
        rej.addEventListener('click', function () { friendAction('reject', u, rej); });
        acts.append(acc, rej);
        row.append(acts);
        sec.append(row);
      });
      wrap.append(sec);
    }
    if (out.length) {
      const sec = h('section', { class: 'sys' });
      sec.append(sysHead('SENT REQUESTS', '보낸 친구 요청 ' + out.length + '건'));
      out.forEach(function (u) {
        const row = h('div', { class: 'friend-req-card' });
        row.append(avatarEl(u, 46));
        const main = h('div', { class: 'friend-req-main' });
        main.append(h('div', { class: 'plaza-name-line' }, h('span', { class: 'plaza-name', text: u.nickname }), gradeBadge(u.grade, '')));
        main.append(h('div', { class: 'hint', text: '수락을 기다리는 중입니다.' }));
        row.append(main);
        const acts = h('div', { class: 'friend-req-actions' });
        const cn = h('button', { class: 'btn ghost sm', text: '요청 취소' });
        cn.addEventListener('click', function () { friendAction('cancel', u, cn); });
        acts.append(cn);
        row.append(acts);
        sec.append(row);
      });
      wrap.append(sec);
    }
  }

  async function friendAction(kind, target, btn) {
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/friends/' + kind, { user_id: target.id });
    if (btn) btn.disabled = false;
    if (!res.ok) { toast(res.message || '요청을 처리하지 못했습니다.', 'warn'); return false; }
    toast(res.message || '처리했습니다.', 'ok');
    await refreshMe();
    if (State.tab === 'plaza') renderPlaza();
    refreshPlaza();
    return true;
  }

  function plazaFilteredUsers() {
    const q = (State.plazaQuery || '').trim().toLowerCase();
    let list = (State.plaza || []).slice();
    const meId = State.meData ? State.meData.me.id : -1;
    if (State.meData && !list.some(function (u) { return u.id === meId; })) {
      const me = State.meData.me;
      list.unshift(Object.assign({}, me, {
        photo: me.photo, use_photo: me.use_photo, title: me.title, pet: me.pet,
        likes: (State.meData.stats && State.meData.stats.likes) || 0,
        study: State.meData.study || { studying: false, today_sec: 0, elapsed_sec: 0 }
      }));
    }
    if (q) {
      list = list.filter(function (u) {
        return (u.nickname || '').toLowerCase().indexOf(q) >= 0 ||
          ((u.study && u.study.subject_name) || '').toLowerCase().indexOf(q) >= 0;
      });
    }
    const f = studyFilterKey();
    if (f === 'studying') list = list.filter(function (u) { return u.study && u.study.studying; });
    else if (f === 'today') list = list.filter(function (u) { return liveTodayFor(u) > 0; });
    const idleRank = function (u) { return (u.study && u.study.studying) ? 0 : 1; };
    list.sort(function (a, b) {
      if (f === 'today') { const d = liveTodayFor(b) - liveTodayFor(a); if (d) return d; }
      if (f === 'studying') { const d = liveElapsedFor(b) - liveElapsedFor(a); if (d) return d; }
      const r = idleRank(a) - idleRank(b); if (r) return r;
      const t = liveTodayFor(b) - liveTodayFor(a); if (t) return t;
      return (b.xp || 0) - (a.xp || 0);
    });
    return list;
  }

  function renderPlazaList() {
    const wrap = document.getElementById('plaza-list');
    if (!wrap) return;
    clear(wrap);
    const q = (State.plazaQuery || '').trim();
    const list = plazaFilteredUsers();
    if (!list.length) {
      const f = studyFilterKey();
      let msg = q ? '검색 결과가 없습니다.' : '아직 스터디 목록이 비어 있습니다.';
      if (!q && f === 'studying') msg = '지금 스톱워치를 켜고 공부 중인 모험가가 없습니다. 내가 첫 번째로 시작해 보세요!';
      else if (!q && f === 'today') msg = '오늘 아직 공부 기록이 없습니다. 학습 탭에서 스톱워치를 켜 보세요!';
      wrap.append(h('div', { class: 'sys empty-panel', text: msg }));
      return;
    }
    const grid = h('div', { class: 'plaza-grid study-live-grid' });
    list.forEach(function (u) { grid.append(plazaCard(u)); });
    wrap.append(grid);
  }

  function applyLikeState(uid, liked, likes) {
    if (!State.meData) return;
    if (!Array.isArray(State.meData.liked_ids)) State.meData.liked_ids = [];
    const ids = State.meData.liked_ids;
    const i = ids.indexOf(uid);
    if (liked && i < 0) ids.push(uid);
    if (!liked && i >= 0) ids.splice(i, 1);
    const p = (State.plaza || []).filter(function (x) { return x.id === uid; })[0];
    if (p) p.likes = likes;
    if (State.meData.stats) {
      if (State.meData.me && State.meData.me.id === uid) State.meData.stats.likes = likes;
      State.meData.stats.likes_given = ids.length;
    }
  }

  async function toggleLike(uid, btn) {
    if (!State.meData) { toast('로그인이 필요합니다.', 'warn'); return null; }
    if (State.meData.me.id === uid) { toast('자기 자신에게는 좋아요를 누를 수 없습니다.', 'warn'); return null; }
    if (btn) btn.disabled = true;
    const res = await api('POST', 'api/like', { user_id: uid, action: 'toggle' });
    if (btn) btn.disabled = false;
    if (!res.ok) { toast(res.message || '좋아요를 누르지 못했습니다.', 'warn'); return null; }
    applyLikeState(uid, res.liked, res.likes);
    return res;
  }

  function plazaCard(u) {
    const isMe = State.meData && State.meData.me.id === u.id;
    const st = u.study || {};
    const studying = !!st.studying;
    const card = h('div', {
      class: 'sys plaza-card study-card' + (studying ? ' studying' : '') + (u.is_ai ? ' is-ai' : ''),
      role: 'button', tabindex: '0', 'aria-label': u.nickname + ' 프로필 열기',
      onclick: function () { openProfile(u.id); }
    });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProfile(u.id); } });
    const avBox = h('div', { class: 'plaza-av' + (u.is_ai ? ' ai-dot' : '') });
    avBox.append(avatarEl(u, 62));
    if (studying) avBox.append(h('span', { class: 'study-live-dot', title: '지금 공부 중' }));
    if (u.pet) avBox.append(petCornerBadge(u.pet, 28));
    card.append(avBox);
    const body = h('div', { class: 'plaza-body' });
    if (u.title) body.append(h('div', { class: 'plaza-title-line' }, titleBadge(u.title, 'sm')));
    const line1 = h('div', { class: 'plaza-name-line' });
    line1.append(h('span', { class: 'plaza-name', text: u.nickname }));
    if (u.is_ai) line1.append(h('span', { class: 'tag ai-tag', title: '초기 학습 동기부여용 AI 페이스메이커 (실제 이용자 아님)', text: 'AI' }));
    if (u.is_owner) line1.append(h('span', { class: 'tag owner', text: '운영자' }));
    if (isMe) line1.append(h('span', { class: 'tag me', text: '나' }));
    if (isFriendUser(u.id) && !isMe) line1.append(h('span', { class: 'tag friend', text: '친구' }));
    if (u.penalty_active) line1.append(h('span', { class: 'tag penalty', text: '⚠ 페널티' }));
    body.append(line1);
    const line2 = h('div', { class: 'plaza-meta' });
    line2.append(gradeBadge(u.grade, u.grade_title));
    line2.append(h('span', { class: 'mono dim', text: fmtNum(u.xp) + ' XP' }));
    body.append(line2);

    if (studying) {
      const stLine = h('div', { class: 'study-live-line' });
      const subj = h('span', { class: 'study-live-subject' });
      subj.append(h('span', { class: 'sls-dot', style: 'background:' + (st.subject_color || '#C5A15A') }));
      subj.append(h('span', { text: (st.subject_name || '공부') + ' 중' }));
      stLine.append(subj);
      stLine.append(h('span', { class: 'study-live-time mono', dataset: { uid: String(u.id) }, text: '⏱ ' + fmtElapsed(liveElapsedFor(u)) }));
      body.append(stLine);
      if (liveTodayFor(u) > 0) {
        body.append(h('div', { class: 'study-today-line' }, h('span', { text: '오늘 누적 ' }), h('span', { class: 'study-today-time mono', dataset: { uid: String(u.id) }, text: fmtStudyDur(liveTodayFor(u)) })));
      }
    } else if (liveTodayFor(u) > 0) {
      body.append(h('div', { class: 'study-today-line' }, h('span', { text: '📊 오늘 공부 ' }), h('span', { class: 'study-today-time mono', dataset: { uid: String(u.id) }, text: fmtStudyDur(liveTodayFor(u)) }), h('span', { text: ' · 지금은 휴식 중' })));
    } else {
      body.append(h('div', { class: 'study-idle-line', text: '🌙 지금은 쉬는 중' }));
    }

    if (u.pet) {
      const pg = petGradeInfo(u.pet.grade);
      body.append(h('div', { class: 'plaza-pet pg-' + u.pet.grade }, petMiniEl(u.pet, 18), h('span', { text: '[' + pg.name + '] ' + u.pet.name })));
    }
    if (u.streak > 0) body.append(h('div', { class: 'plaza-streak', text: '🔥 연속 ' + u.streak + '일' }));
    card.append(body);
    const right = h('div', { class: 'plaza-right' });
    if (isMe) {
      right.append(h('span', { class: 'plaza-like-static', title: '받은 좋아요', text: '❤ ' + fmtNum(u.likes || 0) }));
    } else {
      const liked = isLiked(u.id);
      const likeBtn = h('button', { class: 'plaza-like' + (liked ? ' on' : ''), 'aria-label': u.nickname + (u.is_ai ? ' 응원' : ' 좋아요'), 'aria-pressed': liked ? 'true' : 'false' });
      const paint = function (on, n) {
        clear(likeBtn);
        likeBtn.classList.toggle('on', !!on);
        likeBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        likeBtn.append(h('span', { class: 'pl-like-heart', text: on ? '❤' : '🤍' }));
        likeBtn.append(h('span', { class: 'mono', text: fmtNum(n) }));
      };
      paint(liked, u.likes || 0);
      likeBtn.addEventListener('click', async function (e) {
        e.stopPropagation();
        const res = await toggleLike(u.id, likeBtn);
        if (!res) return;
        if (res.liked) toast(u.is_ai ? (u.nickname + '님에게 응원을 보냈습니다. (AI · 재화 소모 없음)') : (u.nickname + '님에게 좋아요를 눌렀습니다. ❤'), 'ok');
        else toast(u.is_ai ? '응원을 취소했습니다.' : '좋아요를 취소했습니다.', 'ok');
        if (State.tab === 'plaza') renderPlazaList();
      });
      right.append(likeBtn);
    }
    right.append(h('span', { class: 'plaza-arrow', text: '›' }));
    card.append(right);
    return card;
  }

  async function openProfile(uid) {
    const wrap = h('div', { class: 'profile-sheet' }, h('div', { class: 'loading-line', text: '프로필을 불러오는 중...' }));
    const handle = openSheet('각성자 프로필', wrap, { tag: 'PROFILE' });
    const res = await api('GET', 'api/user/' + uid);
    if (!res.ok) {
      clear(handle.content);
      handle.content.append(h('div', { class: 'empty', text: res.message || '프로필을 불러올 수 없습니다.' }));
      return;
    }
    renderProfile(handle, res);
  }

  function renderProfile(handle, res) {
    clear(handle.content);
    const u = res.user, rel = res.relation;
    const isOwnerMe = State.role === 'owner';

    const head = h('div', { class: 'profile-head' });
    head.append(avatarEl(u, 104));
    const info = h('div', { class: 'profile-info' });
    if (u.title) info.append(h('div', { class: 'profile-title-line' }, titleBadge(u.title, 'lg')));
    info.append(h('div', { class: 'profile-name' }, h('span', { text: u.nickname }), u.is_ai ? h('span', { class: 'tag ai-tag', title: '초기 학습 동기부여용 AI 페이스메이커 (실제 이용자 아님)', text: 'AI' }) : null));
    info.append(h('div', { class: 'mono profile-id', text: '# ' + String(u.id).padStart(4, '0') + (u.is_owner ? '  ·  운영자' : '') + (u.is_ai ? '  ·  AI 페이스메이커' : '') }));
    const badges = h('div', { class: 'profile-badges' });
    badges.append(gradeBadge(u.grade, u.grade_title));
    badges.append(h('span', { class: 'pill like', title: '받은 좋아요', text: '❤ ' + fmtNum(u.likes || 0) }));
    if (u.is_ai) badges.append(h('span', { class: 'tag ai-tag', text: '🤖 AI 페이스메이커' }));
    if (u.banned) badges.append(h('span', { class: 'tag banned', text: '추방됨' }));
    if (u.penalty_active) badges.append(h('span', { class: 'tag penalty', text: '⚠ 페널티' }));
    info.append(badges);
    info.append(h('div', { class: 'profile-bio' + (u.bio ? '' : ' empty'), text: u.bio || '상태 메시지가 없습니다.' }));
    head.append(info);
    handle.content.append(head);
    if (u.study && (u.study.studying || (u.study.today_sec || 0) > 0)) {
      const ps = h('div', { class: 'profile-study-line' });
      if (u.study.studying) {
        ps.append(h('span', { class: 'psl-dot', style: 'background:' + (u.study.subject_color || '#C5A15A') }));
        ps.append(h('span', { text: '지금 ' + (u.study.subject_name || '공부') + ' 공부 중' }));
        ps.append(h('span', { class: 'mono study-live-time', dataset: { uid: String(u.id) }, text: '⏱ ' + fmtElapsed(liveElapsedFor(u)) }));
      } else {
        ps.append(h('span', { text: '📊 오늘 공부 ' + fmtStudyDur(u.study.today_sec || 0) + ' · 지금은 휴식 중' }));
      }
      handle.content.append(ps);
    }
    if (u.pet) {
      const pg = petGradeInfo(u.pet.grade);
      const petBox = h('div', { class: 'profile-pet pg-' + u.pet.grade });
      petBox.append(petMiniEl(u.pet, 46));
      const pinfo = h('div', { class: 'profile-pet-info' });
      pinfo.append(h('div', { class: 'profile-pet-name' }, petGradeTag(u.pet.grade), h('span', { text: ' ' + u.pet.name })));
      pinfo.append(h('div', { class: 'profile-pet-sub', text: '대표 펫 · 퀘스트 XP ' + petMultText(u.pet.xp_mult) + ' 배율' }));
      petBox.append(pinfo);
      handle.content.append(petBox);
    } else if (!rel.self) {
      handle.content.append(h('div', { class: 'profile-pet empty', text: '🐾 장착 중인 펫이 없습니다.' }));
    }
    if (u.penalty_active) {
      const pbox = h('div', { class: 'penalty-mini' });
      pbox.append(h('div', { class: 'pm-title', text: '⚠ 운영국 경고 — 어뷰징 페널티' }));
      pbox.append(h('div', { class: 'pm-note', text: (u.penalty_note || '날먹 / 어뷰징 의심으로 페널티가 부과되었습니다.') + (u.penalty_amount ? '  (-' + fmtNum(u.penalty_amount) + ' XP)' : '') }));
      handle.content.append(pbox);
    }

    const stats = h('div', { class: 'stat-grid' });
    stats.append(statCell('누적 XP', fmtNum(u.xp), '⚡', ''));
    stats.append(statCell('연속 달성', u.streak + '일', '🔥', u.best_streak ? '최고 ' + u.best_streak + '일' : ''));
    if (res.completed !== null && res.completed !== undefined) stats.append(statCell('완료 퀘스트', fmtNum(res.completed), '✅', ''));
    stats.append(statCell('받은 좋아요', fmtNum(u.likes || 0), '❤', ''));
    stats.append(statCell('함께한 날', u.created_at ? fmtDay(u.created_at) : '-', '📅', '입학'));
    stats.style.marginTop = '14px';
    handle.content.append(stats);

    // relation / actions
    const actions = h('div', { class: 'btn-row' });
    if (rel.self) {
      actions.append(h('button', { class: 'btn primary grow', text: '캐릭터 꾸미기', onclick: function () { closeSheet(handle); State.tab = 'status'; renderAll(); openEditor({}); } }));
    } else {
      const refreshProfileSheet = async function () {
        refreshMe().catch(function () {});
        refreshPlaza();
        const again = await api('GET', 'api/user/' + u.id);
        if (again.ok) renderProfile(handle, again);
      };
      const doFriend = async function (kind) {
        const fr = await api('POST', 'api/friends/' + kind, { user_id: u.id });
        if (!fr.ok) { toast(fr.message || '요청을 처리하지 못했습니다.', 'warn'); return false; }
        toast(fr.message || '처리했습니다.', 'ok');
        await refreshProfileSheet();
        return true;
      };
      if (!u.is_ai) {
        if (rel.blocked) {
          actions.append(h('span', { class: 'pill lock grow', text: '🚫 차단한 사용자' }));
          const ub = h('button', { class: 'btn ghost', text: '차단 해제' });
          ub.addEventListener('click', async function () {
            ub.disabled = true;
            await unblockUser(u, function () { refreshPlaza(); });
            await refreshProfileSheet();
          });
          actions.append(ub);
        } else if (rel.blocked_by) {
          actions.append(h('span', { class: 'pill lock grow', text: '🚫 상대방이 차단했습니다' }));
        } else {
          if (rel.friend) {
            const b = h('button', { class: 'btn gold grow', text: '친구 ✓', title: '눌러서 친구 끊기' });
            b.addEventListener('click', function () {
              openConfirm({
                title: '친구 끊기',
                body: u.nickname + '님과 친구를 끊을까요? 친구를 끊으면 서로의 할 일 목록과 친구 공개 모험 일지를 볼 수 없고 1:1 채팅도 닫힙니다.',
                confirmLabel: '친구 끊기', danger: true, focusInput: false,
                onConfirm: async function () { return await doFriend('remove'); }
              });
            });
            actions.append(b);
          } else if (rel.outgoing) {
            const b = h('button', { class: 'btn ghost grow', text: '요청 취소 · 대기 중' });
            b.addEventListener('click', function () { doFriend('cancel'); });
            actions.append(b);
          } else if (rel.incoming) {
            const acc = h('button', { class: 'btn primary grow', text: '친구 수락' });
            acc.addEventListener('click', function () { doFriend('accept'); });
            const rej = h('button', { class: 'btn ghost', text: '거절' });
            rej.addEventListener('click', function () { doFriend('reject'); });
            actions.append(acc, rej);
          } else {
            const b = h('button', { class: 'btn primary grow', text: '＋ 친구 요청' });
            b.addEventListener('click', function () { doFriend('request'); });
            actions.append(b);
          }

          const canChat = rel.friend || isOwnerMe || u.is_owner;
          const chatBtn = h('button', { class: 'btn ghost', text: '💬 1:1 채팅', disabled: !canChat });
          chatBtn.addEventListener('click', function () {
            closeSheet(handle);
            State.tab = 'chat';
            openThread(u);
          });
          actions.append(chatBtn);

          const blkBtn = h('button', { class: 'btn danger sm profile-block-btn', text: '차단' });
          blkBtn.addEventListener('click', function () {
            confirmBlockUser(u, async function () { refreshPlaza(); await refreshProfileSheet(); });
          });
          actions.append(blkBtn);
        }
      } else {
        if (rel.friend) {
          actions.append(h('span', { class: 'pill lock grow', text: '🤖 AI 페이스메이커 · 친구 ✓' }));
          const aiChatBtn = h('button', { class: 'btn ghost', text: '💬 1:1 채팅 (자동 응원 답장)' });
          aiChatBtn.addEventListener('click', function () {
            closeSheet(handle);
            State.tab = 'chat';
            openThread(u);
          });
          actions.append(aiChatBtn);
        } else {
          const b = h('button', { class: 'btn primary grow', text: '＋ 친구 요청 (AI · 즉시 수락)' });
          b.addEventListener('click', function () { doFriend('request'); });
          actions.append(b);
        }
      }

      const likeBtn = h('button', { class: 'btn like-btn' + (res.user.liked ? ' on' : ''), 'aria-pressed': res.user.liked ? 'true' : 'false' });
      const paintLike = function () {
        if (u.is_ai) likeBtn.textContent = res.user.liked ? ('❤ 응원 취소 · ' + fmtNum(res.user.likes || 0)) : ('🤍 응원하기 · ' + fmtNum(res.user.likes || 0));
        else likeBtn.textContent = res.user.liked ? ('❤ 좋아요 취소 · ' + fmtNum(res.user.likes || 0)) : ('🤍 좋아요 · ' + fmtNum(res.user.likes || 0));
        likeBtn.classList.toggle('on', !!res.user.liked);
        likeBtn.setAttribute('aria-pressed', res.user.liked ? 'true' : 'false');
      };
      paintLike();
      likeBtn.addEventListener('click', async function () {
        const r = await toggleLike(u.id, likeBtn);
        if (!r) return;
        res.user.liked = r.liked; res.user.likes = r.likes; u.likes = r.likes;
        paintLike();
        const lkPill = handle.content.querySelector('.pill.like');
        if (lkPill) lkPill.textContent = '❤ ' + fmtNum(r.likes);
        if (r.liked) toast(u.is_ai ? (u.nickname + '님에게 응원을 보냈습니다. (AI · 재화 소모 없음)') : (u.nickname + '님에게 좋아요를 눌렀습니다. ❤'), 'ok'); else toast(u.is_ai ? '응원을 취소했습니다.' : '좋아요를 취소했습니다.', 'ok');
        if (State.tab === 'plaza') renderPlazaList();
      });
      actions.append(likeBtn);
      if (!u.is_ai && !rel.blocked && !rel.blocked_by) actions.append(h('button', { class: 'btn gold', text: '🎁 펫 선물하기', onclick: function () { openGiftSheet(u, handle); } }));
    }
    handle.content.append(actions);

    // relation note
    let note = '';
    if (u.is_ai) {
      note = '🤖 AI 페이스메이커 — 초기 학습 동기부여를 위해 함께 공부하는 가상 계정입니다. 친구 요청을 보내면 즉시 수락되고, 1:1 채팅에서는 컨셉에 맞는 공부 응원 답장이 자동으로 돌아옵니다. 좋아요(응원)는 무료이며, 펫 선물·마석 등 재화는 소모되지 않습니다.';
    } else if (!rel.self) {
      if (rel.blocked) note = '차단한 사용자입니다. 차단을 해제하면 다시 친구 요청과 1:1 채팅을 할 수 있습니다.';
      else if (rel.blocked_by) note = '상대방이 나를 차단했습니다. 친구 요청·1:1 채팅·펫 선물이 제한됩니다.';
      else if (rel.friend) note = '친구 — 서로의 할 일 목록과 친구 공개 모험 일지를 볼 수 있고 1:1 채팅이 열립니다.';
      else if (rel.outgoing) note = '친구 요청을 보냈습니다. 상대가 수락하면 친구가 됩니다.';
      else if (rel.incoming) note = '상대가 나에게 친구 요청을 보냈습니다. [친구 수락]을 누르면 친구가 됩니다.';
      else note = '친구 요청을 보내고 상대가 수락하면 친구가 되어 할 일 목록·친구 공개 모험 일지·1:1 채팅이 열립니다.';
      if (!rel.blocked && !rel.blocked_by) {
        if (!rel.friend && !isOwnerMe && !u.is_owner) note += ' 1:1 채팅은 친구가 된 뒤에 열립니다.';
        if (isOwnerMe && !rel.friend) note += ' 운영자는 친구 여부와 관계없이 누구와도 대화할 수 있습니다.';
      }
    }
    if (note) handle.content.append(h('div', { class: 'profile-note', text: note }));

    // quests
    if (u.is_ai) {
      const aiBox = h('div', { class: 'locked-box ai-info-box' });
      aiBox.append(h('div', { class: 'locked-icon', text: '🤖' }));
      aiBox.append(h('div', { class: 'locked-title', text: 'AI 페이스메이커' }));
      aiBox.append(h('div', { class: 'locked-sub', text: '초기 학습 분위기와 동기부여를 위해 함께 공부하는 가상 계정입니다. 오늘의 공부 시간은 시간표에 따라 실시간으로 올라가며, 실명·연락처 등 실제 개인정보가 없습니다.' }));
      handle.content.append(aiBox);
    } else if (res.locked) {
      const locked = h('div', { class: 'locked-box' });
      locked.append(h('div', { class: 'locked-icon', text: '🔒' }));
      locked.append(h('div', { class: 'locked-title', text: '비공개 할 일 목록' }));
      locked.append(h('div', { class: 'locked-sub', text: '할 일 목록과 친구 공개 모험 일지는 본인, 친구, 운영자만 열람할 수 있습니다. 친구가 되면 이 각성자의 퀘스트와 친구 공개 모험 일지를 볼 수 있습니다.' }));
      handle.content.append(locked);
    } else {
      const secTitle = h('div', { class: 'field-label', text: rel.self ? '내 할 일 목록' : (u.nickname + '님의 할 일 목록') });
      handle.content.append(secTitle);
      const qs = res.quests || [];
      if (!qs.length) handle.content.append(h('div', { class: 'empty', text: '아직 등록한 퀘스트가 없습니다.' }));
      else {
        const list = h('div', { class: 'profile-quests' });
        qs.forEach(function (q) {
          const cat = catOf(q.category);
          const stt = QUEST_STATUS[q.status] || { label: q.status, cls: 'off' };
          const c = h('div', { class: 'pq-card' });
          const top = h('div', { class: 'q-top' });
          top.append(h('span', { class: 'cat-chip' }, h('span', { text: cat.icon }), h('span', { text: cat.name })));
          top.append(diffChip(q.difficulty));
          top.append(h('span', { class: 'pill ' + stt.cls, text: stt.label }));
          if (q.status === 'completed') top.append(h('span', { class: 'xp-chip', text: '+' + q.xp_awarded + ' XP' }));
          c.append(top);
          c.append(h('div', { class: 'q-title', text: q.title }));
          let meta = '난이도 ' + diffInfo(q.difficulty).name + ' · 제한시간 ' + q.limit_min + '분';
          if (q.completed_at) meta += ' · 완료 ' + fmtStamp(q.completed_at);
          c.append(h('div', { class: 'q-meta', text: meta }));
          const tlp = questTimeLine(q);
          if (q.status === 'completed' && tlp) c.append(h('div', { class: 'q-timeflow mono', text: '⏱ ' + tlp }));
          if (q.reflection) c.append(h('div', { class: 'q-reflection', text: '“' + q.reflection + '”' }));
          if (q.invalid_reason) c.append(h('div', { class: 'q-invalid', text: '무효 사유: ' + q.invalid_reason }));
          if (q.has_proof) c.append(h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost sm', text: '📷 인증샷 보기', onclick: function () { viewProof(q.id, q.title); } })));
          list.append(c);
        });
        handle.content.append(list);
      }
    }

    // adventure logs (friends see shared only; self/owner see all)
    if (!res.locked && Array.isArray(res.adventure_logs)) {
      const advTitle = h('div', { class: 'field-label', text: rel.self ? '내 모험 일지' : (u.nickname + '님의 모험 일지' + (isOwnerMe && !rel.friend ? '' : ' (친구 공개)')) });
      handle.content.append(advTitle);
      if (!res.adventure_logs.length) {
        handle.content.append(h('div', { class: 'empty', text: rel.self ? '아직 모험 일지가 없습니다. 학습 탭에서 오늘의 모험 일지를 써 보세요.' : '공개된 모험 일지가 없습니다.' }));
      } else {
        const advList = h('div', { class: 'profile-quests' });
        res.adventure_logs.forEach(function (lg) { advList.append(advLogCard(lg, { readonly: true })); });
        handle.content.append(advList);
      }
    }
  }

  // ======================================================================
  // PETS VIEW / GACHA / GIFT
  // ======================================================================
  function renderPets() {
    const root = document.getElementById('view-pets');
    if (!root) return;
    clear(root);
    if (State.offline) { root.append(offlineNotice()); return; }
    if (!State.meData) { root.append(loadingPanel('펫 연구소를 불러오는 중...')); return; }
    const d = State.meData, me = d.me;
    const pet = cfgPet();
    const pets = d.pets || [];
    const equipped = me.pet;
    const freeLeft = typeof me.free_gacha_left === 'number' ? me.free_gacha_left : 0;

    const head = h('section', { class: 'sys pet-head' });
    head.append(sysHead('PET LAB', '보유 마석 ' + fmtNum(me.mana || 0) + ' 💎' + (freeLeft > 0 ? ' · 무료 뽑기 ' + freeLeft + '회' : '')));
    const eqBox = h('div', { class: 'pet-equipped' + (equipped ? ' pg-' + equipped.grade : ' empty') });
    if (equipped) {
      eqBox.append(petMiniEl(equipped, 64));
      const e1 = h('div', { class: 'pet-equipped-info' });
      e1.append(h('div', { class: 'pet-equipped-name' }, petGradeTag(equipped.grade), h('span', { text: ' ' + equipped.name }), h('span', { class: 'pet-lv', text: equipped.pet_level_text || 'Lv.1' })));
      e1.append(h('div', { class: 'pet-equipped-sub', text: '대표 펫 장착 중 · ' + (equipped.species_name || '') + ' · 퀘스트 XP ' + petMultText(equipped.xp_mult) + ' 배율 · 친밀도 ' + (equipped.affection || 0) }));
      eqBox.append(e1);
    } else {
      const e1 = h('div', { class: 'pet-equipped-info' });
      e1.append(h('div', { class: 'pet-equipped-name', text: '대표 펫 없음' }));
      e1.append(h('div', { class: 'pet-equipped-sub', text: '아래에서 펫을 뽑고 [장착하기]를 누르면 퀘스트 XP에 배율이 붙고, 퀘스트·학습으로 펫이 함께 자랍니다.' }));
      eqBox.append(e1);
    }
    head.append(eqBox);

    const cost = pet.gacha_cost || 30;
    const canGacha = freeLeft > 0 || (me.mana || 0) >= cost;
    const gachaIdleLabel = freeLeft > 0 ? ('🎁 무료 랜덤 펫 뽑기 · ' + freeLeft + '회 남음') : ('🎲 랜덤 펫 뽑기 · ' + cost + ' 💎');
    const gachaBtn = h('button', { class: 'btn gold big gacha-btn', id: 'pet-gacha-btn', disabled: !canGacha, text: gachaIdleLabel });
    gachaBtn.addEventListener('click', async function () {
      if (gachaBtn.disabled) return;
      gachaBtn.disabled = true; gachaBtn.textContent = '소환 중...';
      const res = await api('POST', 'api/pets/gacha', {});
      gachaBtn.disabled = false; gachaBtn.textContent = gachaIdleLabel;
      if (!res.ok) { toast(res.message || '펫을 뽑지 못했습니다.', 'warn'); return; }
      playGachaFx(res, 'gacha');
      if (res.message) toast(res.message, 'ok');
      await refreshMe();
    });
    if (freeLeft > 0) {
      head.append(h('div', { class: 'free-gacha-banner', id: 'free-gacha-banner' },
        h('span', { class: 'fgb-ico', text: '🎉' }),
        h('span', { text: '가입 축하 무료 펫 뽑기 ' + freeLeft + '회가 남아 있어요! 마석 없이 바로 뽑아보세요. (무료 횟수를 다 쓰면 마석 ' + cost + '개로 뽑습니다)' })));
    }
    head.append(h('div', { class: 'gacha-panel' },
      gachaBtn,
      h('div', { class: 'hint', text: canGacha ? (freeLeft > 0 ? '무료 뽑기 ' + freeLeft + '회가 남아 있어 마석이 차감되지 않아요. 퀘스트·학습을 완료하면 장착 중인 펫도 경험치를 얻어 함께 자랍니다.' : '마석 ' + cost + '개를 써서 흔함~신화 6단계 중 무작위 등급의 실제 동물 펫 1마리를 소환합니다. 퀘스트·학습을 완료하면 장착 중인 펫도 경험치를 얻어 함께 자랍니다.') : '마석이 부족합니다 (보유 ' + fmtNum(me.mana || 0) + ' / 필요 ' + cost + '). 퀘스트를 완료하면 난이도별 마석을 받습니다 (하 10 · 중 25 · 상 45 · 극한 70).' })));

    const odds = h('div', { class: 'odds-list' });
    petGrades().forEach(function (g) {
      const row = h('div', { class: 'odds-row pg-' + g.key });
      row.append(h('span', { class: 'odds-dot' }));
      row.append(h('span', { class: 'odds-name', text: g.name }));
      row.append(h('span', { class: 'odds-rate mono', text: g.rate_text || (g.rate + '%') }));
      row.append(h('span', { class: 'odds-mult mono', text: 'XP ' + petMultText(g.xp_mult) }));
      odds.append(row);
    });
    head.append(h('div', { class: 'field-label', text: '등급별 소환 확률 · XP 배율' }));
    head.append(odds);
    root.append(head);

    const unread = (d.pet_logs || []).filter(function (l) { return l.kind === 'gift_received' && !l.read; });
    if (d.unread_gifts > 0 && unread.length) {
      const nb = h('section', { class: 'sys gift-notice' });
      nb.append(sysHead('GIFT NOTICE', '새 선물 ' + d.unread_gifts + '개'));
      unread.slice(0, 5).forEach(function (l) {
        const row = h('div', { class: 'gift-notice-row' });
        row.append(petMiniEl({ species: l.species, grade: l.grade }, 34));
        row.append(h('span', { class: 'gn-text', text: l.text }));
        nb.append(row);
      });
      const okBtn = h('button', { class: 'btn ghost sm', text: '✔ 확인 (알림 읽음)' });
      okBtn.addEventListener('click', async function () {
        okBtn.disabled = true;
        const res = await api('POST', 'api/pets/notices/read', {});
        if (!res.ok) { okBtn.disabled = false; toast(res.message || '처리하지 못했습니다.', 'warn'); return; }
        await refreshMe();
      });
      nb.append(h('div', { class: 'btn-row' }, okBtn));
      root.append(nb);
    }

    const invSec = h('section', { class: 'sec' });
    invSec.append(h('h2', { class: 'sec-title', text: '내 펫 · ' + pets.length + '마리' }));
    if (!pets.length) {
      invSec.append(h('div', { class: 'sys empty-panel', text: '아직 보유한 펫이 없습니다. 위의 [랜덤 펫 뽑기]로 첫 펫을 소환해 보세요!' }));
    } else {
      const grid = h('div', { class: 'pet-grid' });
      pets.forEach(function (p) { grid.append(petItem(p)); });
      invSec.append(grid);
    }
    root.append(invSec);

    const catSec = h('section', { class: 'sec' });
    catSec.append(h('h2', { class: 'sec-title', text: '펫 도감 · ' + petSpeciesList().length + '종' }));
    const cgrid = h('div', { class: 'pet-grid catalog' });
    petSpeciesList().forEach(function (sp) {
      const g = petGradeInfo(sp.grade);
      const item = h('div', { class: 'pet-item catalog-item pg-' + sp.grade });
      item.append(petSVG(sp.key, 76));
      item.append(h('div', { class: 'pet-item-name', text: sp.name }));
      item.append(petGradeTag(sp.grade));
      item.append(h('div', { class: 'pet-item-sub', text: (sp.desc || '') + ' · XP ' + petMultText(g.xp_mult) }));
      cgrid.append(item);
    });
    catSec.append(cgrid);
    root.append(catSec);

    const logSec = h('section', { class: 'sec' });
    logSec.append(h('h2', { class: 'sec-title', text: '펫 기록' }));
    const logPanel = h('section', { class: 'sys' });
    const logs = d.pet_logs || [];
    if (!logs.length) logPanel.append(h('div', { class: 'empty', text: '아직 펫 기록이 없습니다.' }));
    else {
      const list = h('div', { class: 'log-list' });
      logs.slice(0, 20).forEach(function (l) {
        const kind = l.kind === 'gift_received' ? 'gift' : (l.kind === 'gift_sent' ? 'sent' : (l.kind === 'mana_deduct' ? 'bad' : (l.kind === 'mana_grant' ? 'done' : 'new')));
        list.append(h('div', { class: 'log-line ' + kind }, h('span', { class: 'log-time mono', text: fmtStamp(l.created_at) }), h('span', { class: 'log-text', text: l.text })));
      });
      logPanel.append(list);
    }
    logSec.append(logPanel);
    root.append(logSec);
  }

  function petItem(p) {
    const item = h('div', { class: 'pet-item' + (p.equipped ? ' equipped' : '') + ' pg-' + p.grade });
    if (p.equipped) item.append(h('span', { class: 'pet-eq-pill', text: '장착 중' }));
    item.append(petSVG(p.species, 84, p.accessory));
    item.append(h('div', { class: 'pet-item-name', text: p.name }));
    const subBits = [];
    if (p.custom_name && p.species_name) subBits.push(p.species_name);
    item.append(h('div', { class: 'pet-item-sub', text: subBits.join(' · ') || (p.desc || '') }));
    item.append(petGradeTag(p.grade));
    item.append(h('span', { class: 'pet-lv', text: (p.pet_level_text || 'Lv.1') + ' · XP ' + petMultText(p.xp_mult) }));
    const xpPct = Math.max(0, Math.min(100, Number(p.pet_xp_pct || 0)));
    item.append(h('div', { class: 'pet-xpbar' }, h('i', { style: 'width:' + Math.max(4, xpPct) + '%' })));
    item.append(h('div', { class: 'pet-item-sub', text: '🐾 XP ' + fmtNum(p.pet_xp || 0) + ' / ' + fmtNum(p.next_level_xp || 40) + '  ·  ❤ 친밀도 ' + fmtNum(p.affection || 0) + (p.accessory && p.accessory !== 'none' ? '  ·  ' + (p.accessory_name || '') : '') }));
    if (p.source === 'gift' && p.from_nickname) item.append(h('div', { class: 'pet-item-sub', text: p.from_nickname + '님 선물' }));
    const btnRow = h('div', { class: 'pet-item-btns' });
    if (p.equipped) {
      const un = h('button', { class: 'btn ghost sm', text: '장착 해제' });
      un.addEventListener('click', async function () {
        un.disabled = true;
        const res = await api('POST', 'api/pets/equip', { pet_id: p.id, action: 'unequip' });
        un.disabled = false;
        if (!res.ok) { toast(res.message || '해제하지 못했습니다.', 'warn'); return; }
        toast(res.message || '대표 펫 장착을 해제했습니다.', 'ok');
        await refreshMe();
      });
      btnRow.append(un);
    } else {
      const eq = h('button', { class: 'btn primary sm', text: '장착하기' });
      eq.addEventListener('click', async function () {
        eq.disabled = true;
        const res = await api('POST', 'api/pets/equip', { pet_id: p.id, action: 'equip' });
        eq.disabled = false;
        if (!res.ok) { toast(res.message || '장착하지 못했습니다.', 'warn'); return; }
        toast(res.message || '대표 펫으로 장착했습니다.', 'ok');
        await refreshMe();
      });
      btnRow.append(eq);
    }
    const detailBtn = h('button', { class: 'btn ghost sm', text: '상세 · 꾸미기' });
    detailBtn.addEventListener('click', function () { openPetDetail(p.id); });
    btnRow.append(detailBtn);
    const sellBtn = h('button', { class: 'btn ghost sm pet-sell-btn', text: '💎 ' + (cfgPet().sell_reward || 15) + ' 판매' });
    sellBtn.addEventListener('click', function () { openSellPetConfirm(p, {}); });
    btnRow.append(sellBtn);
    item.append(btnRow);
    return item;
  }

  function openSellPetConfirm(p, opts) {
    opts = opts || {};
    const reward = cfgPet().sell_reward || 15;
    openConfirm({
      title: '펫 판매',
      body: '[' + petGradeInfo(p.grade).name + '] ' + p.name + '을(를) 판매할까요? 등급·종류와 상관없이 마석 ' + reward + '개를 받고, 이 펫은 보유 목록에서 사라집니다.' + (p.equipped ? ' 대표 펫 장착도 함께 해제됩니다.' : ''),
      confirmLabel: '💎 ' + reward + ' 판매',
      danger: true,
      onConfirm: async function () {
        const res = await api('POST', 'api/pets/' + p.id + '/sell', {});
        if (!res.ok) { toast(res.message || '펫을 판매하지 못했습니다.', 'warn'); return false; }
        toast(res.message || '펫을 판매했습니다.', 'ok');
        if (opts.onSold) opts.onSold();
        if (opts.closeDetail) closeSheet(opts.closeDetail);
        await refreshMe();
        return true;
      }
    });
  }

  function currentPetById(pid) {
    const pets = (State.meData && State.meData.pets) || [];
    for (let i = 0; i < pets.length; i++) if (pets[i].id === pid) return pets[i];
    return null;
  }

  function openPetDetail(pid) {
    const handle = openSheet('펫 상세 · 꾸미기', h('div', { class: 'pet-detail' }), { tag: 'PET' });
    State.petDetailId = pid;
    renderPetDetail(handle, pid);
  }

  async function renderPetDetail(handle, pid) {
    const p = currentPetById(pid);
    if (!p) { clear(handle.content); handle.content.append(h('div', { class: 'empty', text: '펫 정보를 찾을 수 없습니다.' })); return; }
    clear(handle.content);
    const d = h('div', { class: 'pet-detail' });
    const stage = h('div', { class: 'pet-detail-stage pg-' + p.grade });
    const art = petSVG(p.species, 158, p.accessory);
    stage.append(art);
    stage.append(h('div', { class: 'pet-detail-name' }, petGradeTag(p.grade), h('span', { text: p.name })));
    stage.append(h('div', { class: 'pet-detail-sub', text: p.species_name + (p.custom_name ? ' · 내가 붙인 이름: ' + p.custom_name : '') }));
    d.append(stage);

    const xpPct = Math.max(0, Math.min(100, Number(p.pet_xp_pct || 0)));
    d.append(h('div', { class: 'xp-line' }, h('span', { class: 'mono xp-val', text: (p.pet_level_text || 'Lv.1') + ' · ' + fmtNum(p.pet_xp || 0) + ' / ' + fmtNum(p.next_level_xp || 40) + ' XP' }), h('span', { class: 'xp-note', text: '다음 레벨까지 ' + fmtNum(p.xp_to_next || 0) + ' XP' })));
    d.append(h('div', { class: 'xpbar gold' }, h('i', { style: 'width:' + Math.max(4, xpPct) + '%' })));

    const affMax = (cfgPet().affection_max || 100);
    const snackAff = (cfgPet().snack_affection || 8);
    const snackCfg = (State.meData && State.meData.snack) || { free_available: true, cost: (cfgPet().snack_cost || 5) };
    const affPct = Math.max(0, Math.min(100, Math.round((p.affection || 0) * 100 / Math.max(1, affMax))));
    d.append(h('div', { class: 'xp-line', style: 'margin-top:12px' }, h('span', { class: 'xp-val', text: '❤ 친밀도 ' + fmtNum(p.affection || 0) + ' / ' + affMax }), h('span', { class: 'xp-note', text: '쓰다듬기 +1 · 간식 +' + snackAff + ' (하루 첫 간식 무료)' })));
    d.append(h('div', { class: 'xpbar green' }, h('i', { style: 'width:' + Math.max(4, affPct) + '%' })));

    const srow = h('div', { class: 'pet-stats-row' });
    srow.append(statCell('레벨', p.pet_level_text || 'Lv.1', '⭐', '펫 경험치 ' + fmtNum(p.pet_xp || 0)));
    srow.append(statCell('친밀도', fmtNum(p.affection || 0), '❤', '최고 ' + affMax));
    srow.append(statCell('퀘스트 배율', petMultText(p.xp_mult), '⚔', '등급 ' + petGradeInfo(p.grade).name));
    d.append(srow);

    d.append(h('div', { class: 'pet-action-row' }));
    const actRow = d.lastChild;
    const petBtn = h('button', { class: 'btn primary', text: '🖐 쓰다듬기 · 교감' });
    petBtn.addEventListener('click', async function () {
      petBtn.disabled = true;
      const res = await api('POST', 'api/pets/' + p.id + '/pet', {});
      petBtn.disabled = false;
      if (!res.ok) { toast(res.message || '교감하지 못했습니다.', 'warn'); return; }
      toast(res.message || '친밀도가 올라갔습니다.', 'ok');
      const heart = h('span', { class: 'pet-floating-heart', text: '💛' });
      stage.append(heart);
      setTimeout(function () { if (heart.parentNode) heart.remove(); }, 950);
      await refreshMe();
      if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
    });
    actRow.append(petBtn);
    const atMax = (p.affection || 0) >= affMax;
    const snackBtn = h('button', {
      class: 'btn gold pet-snack-btn',
      text: atMax ? '❤ 친밀도 MAX' : ('🍖 간식 주기 · ' + (snackCfg.free_available ? '무료' : ((snackCfg.cost || 5) + ' 💎'))),
      disabled: atMax
    });
    snackBtn.addEventListener('click', async function () {
      if (snackBtn.disabled) return;
      snackBtn.disabled = true;
      const res = await api('POST', 'api/pets/' + p.id + '/snack', {});
      if (!res.ok) {
        toast(res.message || '간식을 주지 못했습니다.', 'warn');
        await refreshMe();
        if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
        return;
      }
      toast(res.message || '간식을 먹였습니다!', 'ok');
      await refreshMe();
      if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
      showPetSnackReaction(handle, res);
    });
    actRow.append(snackBtn);
    const eqBtn = h('button', { class: 'btn ' + (p.equipped ? 'ghost' : 'gold'), text: p.equipped ? '장착 해제' : '장착하기' });
    eqBtn.addEventListener('click', async function () {
      eqBtn.disabled = true;
      const res = await api('POST', 'api/pets/equip', { pet_id: p.id, action: p.equipped ? 'unequip' : 'equip' });
      eqBtn.disabled = false;
      if (!res.ok) { toast(res.message || '처리하지 못했습니다.', 'warn'); return; }
      toast(res.message || '처리했습니다.', 'ok');
      await refreshMe();
      if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
    });
    actRow.append(eqBtn);

    d.append(h('label', { class: 'field-label', text: '펫 이름 짓기 (1~' + (cfgPet().name_max || 12) + '자 · 비울 수 없습니다)' }));
    const renameRow = h('div', { class: 'pet-rename-row' });
    const nameInput = h('input', { class: 'input', type: 'text', maxlength: String(cfgPet().name_max || 12), placeholder: p.species_name, value: p.custom_name || '', autocomplete: 'off' });
    const nameBtn = h('button', { class: 'btn primary', text: '이름 변경' });
    nameBtn.addEventListener('click', async function () {
      const maxLen = cfgPet().name_max || 12;
      const nm = nameInput.value.replace(/\s+/g, ' ').trim();
      if (nm.length < 1) { toast('펫 이름을 입력해 주세요. (1~' + maxLen + '자)', 'warn'); return; }
      if (nm.length > maxLen) { toast('펫 이름은 ' + maxLen + '자 이하로 입력해 주세요.', 'warn'); return; }
      nameBtn.disabled = true;
      const res = await api('POST', 'api/pets/' + p.id + '/rename', { name: nm });
      nameBtn.disabled = false;
      if (!res.ok) { toast(res.message || '이름을 바꾸지 못했습니다.', 'warn'); return; }
      toast(res.message || '이름을 바꿨습니다.', 'ok');
      await refreshMe();
      if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
    });
    renameRow.append(nameInput, nameBtn);
    d.append(renameRow);

    const sellRow = h('div', { class: 'btn-row' });
    const sellBtn = h('button', { class: 'btn ghost sm pet-sell-btn', text: '💎 ' + (cfgPet().sell_reward || 15) + ' 판매' });
    sellBtn.addEventListener('click', function () {
      openSellPetConfirm(p, { closeDetail: handle, onSold: function () { State.petDetailId = null; } });
    });
    sellRow.append(sellBtn);
    d.append(sellRow);

    d.append(h('label', { class: 'field-label', text: '장식 꾸미기 — 펫 위에 실제로 씌워집니다' }));
    const accs = cfgPet().accessories || FALLBACK_CONFIG.pet.accessories;
    const accWrap = h('div', { class: 'acc-chips' });
    accs.forEach(function (a) {
      const b = h('button', { type: 'button', class: 'chip' + (p.accessory === a.key ? ' on' : ''), text: a.name, dataset: { acc: a.key } });
      b.addEventListener('click', async function () {
        b.disabled = true;
        const res = await api('POST', 'api/pets/' + p.id + '/accessory', { accessory: a.key });
        b.disabled = false;
        if (!res.ok) { toast(res.message || '장식을 바꾸지 못했습니다.', 'warn'); return; }
        toast(res.message || '장식을 바꿨습니다.', 'ok');
        await refreshMe();
        if (State.petDetailId === p.id) renderPetDetail(handle, p.id);
      });
      accWrap.append(b);
    });
    d.append(accWrap);
    d.append(h('div', { class: 'hint', text: '획득일 ' + (p.acquired_at ? fmtStamp(p.acquired_at) : '-') + (p.source === 'gift' && p.from_nickname ? ' · ' + p.from_nickname + '님 선물' : ' · 소환') }));
    handle.content.append(d);
  }

  function showPetSnackReaction(handle, res) {
    const stage = handle && handle.content && handle.content.querySelector('.pet-detail-stage');
    if (!stage) return;
    stage.classList.add('happy');
    const bubble = h('div', { class: 'pet-speech-bubble', text: res.line || '냠냠! 맛있다!' });
    stage.append(bubble);
    ['💖', '✨', '🍖', '💛'].forEach(function (ch, i) {
      const sp = h('span', { class: 'pet-snack-spark', text: ch });
      sp.style.left = (16 + i * 22) + '%';
      sp.style.top = (56 + (i % 2) * 14) + 'px';
      sp.style.animationDelay = (i * 90) + 'ms';
      stage.append(sp);
      setTimeout(function () { if (sp.parentNode) sp.remove(); }, 1500);
    });
    setTimeout(function () { if (stage.parentNode) stage.classList.remove('happy'); }, 1300);
    setTimeout(function () { if (bubble.parentNode) bubble.remove(); }, 3200);
  }

  function openGiftSheet(target) {
    const pet = cfgPet();
    const cost = pet.gift_cost || 30;
    const myMana = (State.meData && State.meData.me && State.meData.me.mana) || 0;
    const wrap = h('div', { class: 'gift-sheet' });
    const tgt = h('div', { class: 'sys complete-quest' });
    const top = h('div', { class: 'q-top' });
    top.append(avatarEl(target, 44));
    top.append(h('span', { class: 'aq-user', text: target.nickname + '  #' + String(target.id).padStart(4, '0') }));
    if (target.grade) top.append(gradeBadge(target.grade, target.grade_title || ''));
    tgt.append(top);
    tgt.append(h('div', { class: 'hint', text: '마석 ' + cost + '개를 써서 무작위 등급의 펫 1마리를 ' + target.nickname + '님께 선물합니다. 받은 펫은 상대 인벤토리에 들어가고 선물 알림이 표시됩니다.' }));
    wrap.append(tgt);
    const odds = h('div', { class: 'odds-list compact' });
    petGrades().forEach(function (g) {
      const row = h('div', { class: 'odds-row pg-' + g.key });
      row.append(h('span', { class: 'odds-dot' }));
      row.append(h('span', { class: 'odds-name', text: g.name }));
      row.append(h('span', { class: 'odds-rate mono', text: g.rate_text || (g.rate + '%') }));
      row.append(h('span', { class: 'odds-mult mono', text: 'XP ' + petMultText(g.xp_mult) }));
      odds.append(row);
    });
    wrap.append(odds);
    const bal = h('div', { class: 'preview-box' });
    const balMain = h('div', { class: 'preview-main', text: '보유 마석 💎 ' + fmtNum(myMana) + '  →  ' + fmtNum(Math.max(0, myMana - cost)) + ' (선물 -' + cost + ')' });
    const balSub = h('div', { class: 'preview-sub', text: myMana >= cost ? '상대에게 펫이 하나도 없으면 받은 펫이 자동으로 장착됩니다.' : '마석이 부족합니다. 퀘스트를 완료해 마석을 모아 주세요. (필요 ' + cost + ' · 보유 ' + myMana + ')' });
    balSub.classList.toggle('warn', myMana < cost);
    bal.append(balMain, balSub);
    wrap.append(bal);
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn gold big', text: '🎁 펫 선물하기 · ' + cost + ' 💎', disabled: myMana < cost });
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet('펫 선물하기', wrap, { tag: 'PET GIFT' });
    submit.addEventListener('click', async function () {
      submit.disabled = true; submit.textContent = '선물 준비 중...';
      const res = await api('POST', 'api/pets/gift', { user_id: target.id });
      submit.disabled = false; submit.textContent = '🎁 펫 선물하기 · ' + cost + ' 💎';
      if (!res.ok) { errLine.textContent = res.message || '선물하지 못했습니다.'; toast(res.message || '선물하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      playGachaFx(res, 'gift');
      await refreshMe();
    });
  }

  function playGachaFx(res, mode) {
    const root = document.getElementById('fx-root');
    if (!root) return;
    const pet = res.pet || {};
    const g = petGradeInfo(pet.grade);
    const fx = h('div', { class: 'fx-gacha g-' + pet.grade });
    fx.append(h('div', { class: 'g-rays' }));
    fx.append(h('div', { class: 'g-flash' }));
    const box = h('div', { class: 'g-box' });
    box.append(h('div', { class: 'g-sub mono', text: mode === 'gift' ? '[ SYSTEM ]  PET GIFT' : '[ SYSTEM ]  PET SUMMON' }));
    // phase 1 — mystery egg / core shaking before the reveal
    const egg = h('div', { class: 'g-egg' });
    egg.append(h('div', { class: 'g-egg-core' }));
    egg.append(h('span', { class: 'g-egg-q', text: '?' }));
    box.append(egg);
    box.append(h('div', { class: 'g-hatch mono', text: mode === 'gift' ? '선물 알이 반응하기 시작했습니다...' : '미지의 알이 반응하고 있습니다...' }));
    // phase 2 — pet reveal
    const result = h('div', { class: 'g-result' });
    result.append(h('div', { class: 'g-grade', text: (pet.grade === 'mythic' ? '★ ' : '') + g.name + (pet.grade === 'mythic' ? ' ★' : '') }));
    const petWrap = h('div', { class: 'g-pet' });
    petWrap.append(petSVG(pet.species));
    result.append(petWrap);
    result.append(h('div', { class: 'g-name', text: pet.name || '' }));
    result.append(h('div', { class: 'g-mult mono', text: (pet.grade_en || g.en || '') + ' · 퀘스트 XP ' + petMultText(pet.xp_mult) + ' 배율' }));
    let note;
    if (mode === 'gift') {
      note = (res.to ? res.to.nickname + '님에게 선물 완료!' : '선물 완료!') + (res.auto_equipped ? ' — 첫 펫이라 자동 장착되었습니다.' : '');
    } else {
      note = res.auto_equipped ? '[SYSTEM] 첫 펫이 자동으로 장착되었습니다!' : '[SYSTEM] 인벤토리에 추가되었습니다.';
    }
    result.append(h('div', { class: 'g-note', text: note }));
    if (mode === 'gacha' && res.used_free) {
      result.append(h('div', { class: 'g-note g-free-note', text: '🎁 가입 축하 무료 뽑기 사용 · 남은 무료 뽑기 ' + (typeof res.free_gacha_left === 'number' ? res.free_gacha_left + '회' : '0회') }));
    }
    box.append(result);
    box.append(h('div', { class: 'g-tap', text: '탭하여 닫기' }));
    fx.append(box);
    root.append(fx);
    requestAnimationFrame(function () { fx.classList.add('run'); });
    const high = pet.grade === 'legendary' || pet.grade === 'mythic' || pet.grade === 'epic';
    const reveal = function () {
      fx.classList.add('revealed');
      if (high) {
        document.body.classList.add('shake');
        setTimeout(function () { document.body.classList.remove('shake'); }, 520);
      }
    };
    const delay = pet.grade === 'mythic' ? 1700 : (pet.grade === 'legendary' ? 1500 : (pet.grade === 'epic' ? 1350 : 1150));
    if (document.hidden === true) reveal();
    else setTimeout(reveal, delay);
    const dismiss = function () { if (fx.parentNode) fx.remove(); };
    fx.addEventListener('click', dismiss);
    setTimeout(dismiss, 5200);
  }

  // ======================================================================
  // CHAT VIEW
  // ======================================================================
  async function loadChats() {
    const res = await api('GET', 'api/chats');
    if (res.ok) {
      State.chats = res.chats || [];
      State.chatsLoaded = true;
      if (State.tab === 'chat' && !State.activeChat) renderChat();
      renderTopStatus();
    } else if (res.error === 'network') {
      State.offline = true; State.chatsLoaded = true;
      if (State.tab === 'chat') renderChat();
    }
    return res;
  }

  function renderChat() {
    const root = document.getElementById('view-chat');
    if (!root) return;
    clear(root);
    if (State.offline) { root.append(studySubnav('chat')); root.append(offlineNotice()); return; }
    if (!State.meData) { root.append(studySubnav('chat')); root.append(loadingPanel('채팅을 불러오는 중...')); return; }
    if (State.activeChat) { renderThread(root); return; }
    root.append(studySubnav('chat'));

    const head = h('section', { class: 'sys' });
    head.append(sysHead('PRIVATE CHAT', State.role === 'owner' ? '운영자 — 누구와도 1:1 대화' : '친구 · 운영국'));
    if (State.role === 'owner') head.append(h('div', { class: 'hint', text: '운영자는 친구 여부와 관계없이 모든 각성자와 1:1 대화를 걸 수 있습니다. 스터디 프로필에서 [1:1 채팅]을 누르거나 아래 목록에서 선택하세요.' }));
    else head.append(h('div', { class: 'hint', text: '친구끼리 1:1 채팅을 나눌 수 있습니다. 운영국(운영자)에는 언제든 문의할 수 있고, AI 페이스메이커는 친구 요청을 보내면 바로 수락되어 응원 답장을 보내 줍니다.' }));
    root.append(head);

    if (!State.chatsLoaded) { root.append(loadingPanel('대화 목록을 불러오는 중...')); loadChats(); return; }
    if (!State.chats.length) {
      root.append(h('div', { class: 'sys empty-panel' }));
      root.lastChild.append(h('div', { text: '아직 대화할 상대가 없습니다. 스터디 탭에서 친구를 만들고 1:1 채팅을 시작해 보세요.' }));
      root.lastChild.append(h('div', { class: 'btn-row', style: 'justify-content:center' }, h('button', { class: 'btn ghost', text: '스터디 목록 가기', onclick: function () { switchTab('plaza'); } })));
      return;
    }
    const list = h('div', { class: 'chat-list' });
    State.chats.forEach(function (c) { list.append(chatRow(c)); });
    root.append(list);
  }

  function chatRow(c) {
    const p = c.peer;
    const btn = h('button', { class: 'sys chat-row', onclick: function () { openThread(p); } });
    btn.append(avatarEl(p, 50));
    const mid = h('div', { class: 'chat-mid' });
    const top = h('div', { class: 'chat-top' });
    top.append(h('span', { class: 'chat-name', text: p.nickname }));
    if (p.is_ai) top.append(h('span', { class: 'tag ai-tag', title: 'AI 페이스메이커 · 자동 응원 답장', text: 'AI' }));
    if (p.is_owner) top.append(h('span', { class: 'tag owner', text: '운영국' }));
    if (c.is_friend) top.append(h('span', { class: 'tag friend', text: '친구' }));
    top.append(gradeBadge(p.grade, ''));
    mid.append(top);
    let preview;
    if (c.last) preview = (c.last.from_me ? '나: ' : '') + c.last.body;
    else if (p.is_owner) preview = '운영국에 문의하기';
    else if (p.is_ai) preview = 'AI 페이스메이커 · 응원 메시지를 보내 보세요';
    else if (c.is_friend) preview = '대화를 시작해 보세요';
    else preview = '대화 없음';
    mid.append(h('div', { class: 'chat-preview', text: preview }));
    btn.append(mid);
    const right = h('div', { class: 'chat-right' });
    right.append(h('span', { class: 'mono chat-time', text: c.last ? fmtChatTime(c.last.created_at) : '' }));
    if (c.unread > 0) right.append(h('span', { class: 'unread', text: String(c.unread) }));
    btn.append(right);
    return btn;
  }

  async function openThread(peer) {
    if (!State.meData) return;
    stopChatPoll();
    State.activeChat = { peer: peer, messages: [], lastId: 0, loading: true, pollTimer: null, canChat: true, blockedByMe: false, blockedByThem: false };
    State.chatDraft = { peerId: peer.id, text: '' };
    State.tab = 'chat';
    renderAll();
    const res = await api('GET', 'api/messages?peer=' + peer.id);
    if (!State.activeChat || State.activeChat.peer.id !== peer.id) return;
    if (!res.ok) {
      toast(res.message || '대화를 열 수 없습니다.', 'warn');
      State.activeChat = null;
      renderAll();
      loadChats();
      return;
    }
    State.activeChat.peer = res.peer;
    State.activeChat.messages = res.messages || [];
    State.activeChat.lastId = State.activeChat.messages.length ? State.activeChat.messages[State.activeChat.messages.length - 1].id : 0;
    State.activeChat.loading = false;
    State.activeChat.blockedByMe = !!res.blocked_by_me;
    State.activeChat.blockedByThem = !!res.blocked_by_them;
    State.activeChat.canChat = res.can_chat !== false && !res.blocked && !State.activeChat.blockedByMe && !State.activeChat.blockedByThem;
    renderAll();
    startChatPoll();
    loadChats();
    refreshMe().catch(function () {});
  }

  function closeThread() {
    stopChatPoll();
    State.activeChat = null;
    State.chatDraft = null;
    loadChats();
    renderAll();
  }

  function stopChatPoll() {
    if (State.activeChat && State.activeChat.pollTimer) {
      clearInterval(State.activeChat.pollTimer);
      State.activeChat.pollTimer = null;
    }
  }

  function startChatPoll() {
    stopChatPoll();
    const ac = State.activeChat;
    if (!ac) return;
    ac.pollTimer = setInterval(async function () {
      if (!State.activeChat || State.activeChat !== ac || document.hidden) return;
      const res = await api('GET', 'api/messages?peer=' + ac.peer.id + '&after=' + ac.lastId);
      if (res.ok && typeof res.blocked_by_me === 'boolean') {
        const was = (!!ac.blockedByMe) + '|' + (!!ac.blockedByThem);
        ac.blockedByMe = !!res.blocked_by_me;
        ac.blockedByThem = !!res.blocked_by_them;
        ac.canChat = res.can_chat !== false && !res.blocked && !ac.blockedByMe && !ac.blockedByThem;
        if (was !== ((!!ac.blockedByMe) + '|' + (!!ac.blockedByThem))) renderAll();
      }
      if (res.ok && res.messages && res.messages.length) {
        for (let i = 0; i < res.messages.length; i++) ac.messages.push(res.messages[i]);
        ac.lastId = res.messages[res.messages.length - 1].id;
        refreshThreadMessages();
      }
    }, 4000);
  }

  function refreshThreadMessages() {
    const box = document.getElementById('thread-messages');
    if (!box || !State.activeChat) return;
    clear(box);
    buildMessageNodes(box, State.activeChat.messages);
    box.scrollTop = box.scrollHeight;
  }

  function buildMessageNodes(box, messages) {
    const ac = State.activeChat;
    const blockedByMe = !!(ac && ac.blockedByMe);
    const blockedByThem = !!(ac && ac.blockedByThem);
    if (!messages.length) {
      box.append(h('div', { class: 'empty', text: '아직 대화가 없습니다. 첫 메시지를 보내 보세요.' }));
    } else {
      let lastDay = '';
      messages.forEach(function (m) {
        const day = fmtDay(m.created_at);
        if (day !== lastDay) {
          box.append(h('div', { class: 'day-sep' }, h('span', { text: day })));
          lastDay = day;
        }
        const row = h('div', { class: 'msg-row ' + (m.from_me ? 'me' : 'them') });
        const bubble = h('div', { class: 'msg-bubble' });
        bubble.append(h('div', { class: 'msg-text', text: m.body }));
        const meta = h('div', { class: 'msg-meta mono', text: fmtTimeStamp(m.created_at) });
        if (m.from_me) row.append(meta, bubble); else row.append(bubble, meta);
        box.append(row);
      });
    }
    if (blockedByMe || blockedByThem) {
      box.append(h('div', {
        class: 'thread-blocked' + (blockedByMe ? ' by-me' : ' by-them'),
        role: 'status',
        text: blockedByMe ? '시스템 메시지: 차단되었습니다' : '시스템 메시지: 상대방이 차단했습니다'
      }));
    }
  }

  function renderThread(root) {
    const ac = State.activeChat;
    const p = ac.peer;
    const wrap = h('div', { class: 'thread-wrap' });

    const head = h('div', { class: 'sys thread-head' });
    head.append(h('button', { class: 'icon-btn', 'aria-label': '대화 목록으로', onclick: closeThread, html: backIcon() }));
    head.append(avatarEl(p, 40));
    const hinfo = h('div', { class: 'thread-hinfo' });
    const hline = h('div', { class: 'thread-hline' });
    hline.append(h('span', { class: 'thread-name', text: p.nickname }));
    if (p.is_ai) hline.append(h('span', { class: 'tag ai-tag', title: '초기 학습 동기부여용 AI 페이스메이커 · 자동 응원 답장', text: 'AI 페이스메이커' }));
    if (p.is_owner) hline.append(h('span', { class: 'tag owner', text: '운영국' }));
    hinfo.append(hline);
    hinfo.append(gradeBadge(p.grade, p.grade_title));
    if (p.title) hinfo.append(h('div', { class: 'chat-title-line' }, titleBadge(p.title, 'sm')));
    if (p.is_ai) hinfo.append(h('div', { class: 'hint', text: '🤖 AI 페이스메이커 · 메시지를 보내면 공부 응원 답장이 자동으로 돌아옵니다. (재화 소모 없음)' }));
    head.append(hinfo);
    const blockedByMe = !!ac.blockedByMe;
    const blockedByThem = !!ac.blockedByThem;
    const blocked = blockedByMe || blockedByThem;
    if (!p.is_ai) {
      const blkBtn = h('button', { class: 'btn ' + (blockedByMe ? 'ghost' : 'danger') + ' sm thread-block-btn', text: blockedByMe ? '차단 해제' : '차단' });
      blkBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (blockedByMe) unblockUser(p);
        else confirmBlockUser(p);
      });
      head.append(blkBtn);
    }
    wrap.append(head);

    const box = h('div', { class: 'thread-messages', id: 'thread-messages' });
    if (ac.loading) box.append(h('div', { class: 'loading-line', text: '대화를 불러오는 중...' }));
    else buildMessageNodes(box, ac.messages);
    wrap.append(box);

    const composer = h('div', { class: 'thread-composer' + (blocked ? ' blocked' : '') });
    const input = h('input', { class: 'input', type: 'text', maxlength: '300', placeholder: blocked ? (blockedByMe ? '차단된 상대입니다 — 메시지를 보낼 수 없습니다' : '상대방이 차단해 메시지를 보낼 수 없습니다') : '메시지를 입력하세요', autocomplete: 'off', enterkeyhint: 'send', disabled: blocked });
    const draft = State.chatDraft && State.chatDraft.peerId === p.id ? State.chatDraft.text : '';
    input.value = draft || '';
    input.addEventListener('input', function () { State.chatDraft = { peerId: p.id, text: input.value }; });
    const sendBtn = h('button', { class: 'btn primary send-btn', text: '전송', disabled: blocked });
    async function send() {
      if (blocked) { toast('차단된 상대에게는 메시지를 보낼 수 없습니다.', 'warn'); return; }
      const text = input.value.trim();
      if (!text) return;
      sendBtn.disabled = true;
      const res = await api('POST', 'api/messages', { to: p.id, body: text });
      sendBtn.disabled = false;
      if (!res.ok) { toast(res.message || '메시지를 보내지 못했습니다.', 'warn'); return; }
      if (State.activeChat && State.activeChat.peer.id === p.id) {
        State.activeChat.messages.push(res.message);
        State.activeChat.lastId = res.message.id;
        if (res.reply) {
          State.activeChat.messages.push(res.reply);
          State.activeChat.lastId = res.reply.id;
        }
        State.chatDraft = { peerId: p.id, text: '' };
        input.value = '';
        refreshThreadMessages();
        input.focus();
      }
      loadChats();
    }
    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    composer.append(input, sendBtn);
    wrap.append(composer);
    root.append(wrap);
    requestAnimationFrame(function () { if (box) box.scrollTop = box.scrollHeight; });
  }

  // ======================================================================
  // ADMIN VIEW (owner)
  // ======================================================================
  async function loadAdmin(force) {
    if (State.role !== 'owner') return;
    const res = await api('GET', 'api/admin/overview');
    if (res.ok) {
      State.admin = res;
      if (res.config && Array.isArray(res.config.grades)) State.cfg = res.config;
      State.offset = (res.now || Date.now() / 1000) - Date.now() / 1000;
      if (State.tab === 'admin') renderAdmin();
    } else if (res.error !== 'forbidden' && res.error !== 'network') {
      toast(res.message || '운영 정보를 불러오지 못했습니다.', 'warn');
    }
  }

  function renderAdmin() {
    const root = document.getElementById('view-admin');
    if (!root) return;
    clear(root);
    if (State.role !== 'owner') {
      root.append(h('div', { class: 'sys empty-panel', text: '운영자만 접근할 수 있는 화면입니다.' }));
      return;
    }
    const head = h('section', { class: 'sys' });
    head.append(sysHead('ADMIN OFFICE', '운영국 — 아카데미 관리'));
    if (!State.admin) {
      head.append(h('div', { class: 'loading-line', text: '운영 데이터를 불러오는 중...' }));
      root.append(head);
      loadAdmin(true);
      return;
    }
    const st = State.admin.stats;
    const sum = h('div', { class: 'stat-grid three' });
    sum.append(statCell('각성자', String(st.users), '👥', '추방 ' + st.banned + '명'));
    sum.append(statCell('퀘스트', st.active_quests + ' 진행', '⚔', '완료 ' + st.completed_quests));
    sum.append(statCell('S급 심사', String(st.pending_s), '👑', '사진 심사 ' + (st.pending_photos || 0)));
    sum.append(statCell('마석 유통', fmtNum(st.total_mana || 0), '💎', '보유 합계'));
    sum.append(statCell('펫', fmtNum(st.total_pets || 0) + '마리', '🐾', '전체 보유'));
    sum.append(statCell('좋아요', fmtNum(st.total_likes || 0), '❤', '누적'));
    head.append(sum);
    const subtabs = h('div', { class: 'subtabs' });
    [['users', '유저 관리'], ['quests', '퀘스트 감시'], ['promo', 'S급 승급 심사'], ['photos', '사진 심사' + ((st.pending_photos || 0) > 0 ? ' (' + st.pending_photos + ')' : '')], ['chats', '채팅 감시']].forEach(function (pair) {
      subtabs.append(h('button', { class: 'chip' + (State.adminTab === pair[0] ? ' on' : ''), text: pair[1], onclick: function () { State.adminTab = pair[0]; renderAdmin(); if (pair[0] === 'chats' && !State.adminChats) loadAdminChats(true); } }));
    });
    head.append(subtabs);
    head.append(h('div', { class: 'btn-row' }, h('button', {
      class: 'btn ghost grow', text: '↻ 운영 정보 새로고침',
      onclick: function () { loadAdmin(true); if (State.adminTab === 'chats') loadAdminChats(true); }
    })));
    root.append(head);

    if (State.adminTab === 'users') renderAdminUsers(root);
    else if (State.adminTab === 'quests') renderAdminQuests(root);
    else if (State.adminTab === 'photos') renderAdminPhotos(root);
    else if (State.adminTab === 'chats') renderAdminChats(root);
    else renderAdminPromo(root);
  }

  async function loadAdminChats(force) {
    if (State.role !== 'owner') return;
    const res = await api('GET', 'api/admin/chats');
    if (res.ok) {
      State.adminChats = res;
      if (State.tab === 'admin' && State.adminTab === 'chats') renderAdmin();
    } else if (res.error !== 'forbidden' && res.error !== 'network') {
      toast(res.message || '채팅 로그를 불러오지 못했습니다.', 'warn');
    }
  }

  function renderAdminChats(root) {
    const note = h('div', {
      class: 'admin-monitor-note',
      text: '🔒 운영자 전용 전체 1:1 채팅 로그입니다. 여기서 대화를 열람해도 상대방에게 읽음 표시나 알림이 전혀 가지 않습니다(읽음 상태 그대로 유지). 욕설·패드립·성적 비하 표현은 닉네임(차단)·모험 일지·채팅(*** 마스킹)에 자동 필터가 적용됩니다.'
    });
    root.append(note);
    if (!State.adminChats) {
      root.append(h('div', { class: 'sys empty-panel' }, h('div', { class: 'loading-line', text: '채팅 로그를 불러오는 중...' })));
      loadAdminChats(true);
      return;
    }
    const rooms = State.adminChats.rooms || [];
    if (!rooms.length) {
      root.append(h('div', { class: 'sys empty-panel', text: '아직 유저 간 1:1 채팅이 없습니다.' }));
      return;
    }
    root.append(h('div', { class: 'hint', text: '총 ' + fmtNum(State.adminChats.total_rooms || rooms.length) + '개 대화방 · 누적 메시지 ' + fmtNum(State.adminChats.total_messages || 0) + '건. 방을 누르면 전체 대화 내역이 열립니다.' }));
    const list = h('div', { class: 'admin-list', style: 'margin-top:8px' });
    rooms.forEach(function (room) { list.append(adminChatRoomCard(room)); });
    root.append(list);
  }

  function adminChatRoomCard(room) {
    const us = room.users || [];
    const a = us[0] || { id: 0, nickname: '?' };
    const b = us[1] || { id: 0, nickname: '?' };
    const card = h('button', { type: 'button', class: 'sys admin-chat-room', onclick: function () { openAdminChatRoom(room); } });
    const avs = h('div', { class: 'admin-chat-avatars' });
    avs.append(avatarEl(a, 34), avatarEl(b, 34));
    card.append(avs);
    const main = h('div', { class: 'admin-chat-room-main' });
    const names = h('div', { class: 'admin-chat-room-names' });
    names.append(h('span', { text: a.nickname }), h('span', { class: 'dim', text: '↔' }), h('span', { text: b.nickname }));
    if (a.title) names.append(titleBadge(a.title, 'sm'));
    if (b.title) names.append(titleBadge(b.title, 'sm'));
    main.append(names);
    const last = room.last;
    const preview = last ? (((last.from_id === a.id ? a.nickname : b.nickname) + ': ' + last.body)) : '대화 없음';
    main.append(h('div', { class: 'admin-chat-room-preview', text: preview }));
    main.append(h('div', { class: 'admin-chat-room-preview', text: '총 ' + fmtNum(room.message_count || 0) + '건' + ((room.unread_count || 0) > 0 ? ' · 안 읽음 ' + room.unread_count + '건' : '') }));
    card.append(main);
    const meta = h('div', { class: 'admin-chat-room-meta' });
    meta.append(h('span', { class: 'mono', text: last ? fmtChatTime(last.created_at) : '-' }));
    if ((room.unread_count || 0) > 0) meta.append(h('span', { class: 'unread', text: String(room.unread_count) }));
    card.append(meta);
    return card;
  }

  async function openAdminChatRoom(room) {
    const wrap = h('div', {}, h('div', { class: 'loading-line', text: '대화를 불러오는 중...' }));
    const handle = openSheet('채팅 감시', wrap, { tag: 'CHAT MONITOR' });
    const us = room.user_ids || [];
    let useRoom = room;
    if (us.length === 2) {
      const res = await api('GET', 'api/admin/chats?user_id=' + us[0] + '&peer=' + us[1]);
      if (res.ok && res.rooms && res.rooms[0]) useRoom = res.rooms[0];
    }
    if (!handle || !handle.content || !handle.content.parentNode) return;
    clear(handle.content);
    handle.content.append(h('div', { class: 'admin-monitor-note', text: '🔒 열람 전용 · 이 화면을 열어도 상대방에게 읽음 표시나 알림이 전혀 가지 않습니다.' }));
    const users = useRoom.users || room.users || [];
    const uu = users.length ? users : [{ id: us[0] || 0, nickname: '?' }, { id: us[1] || 0, nickname: '?' }];
    const names = uu.map(function (u) { return u.nickname; }).join(' ↔ ');
    const head = h('div', { class: 'hint', text: names + ' · 총 ' + fmtNum(useRoom.message_count || 0) + '건' + ((useRoom.unread_count || 0) > 0 ? ' (안 읽음 ' + useRoom.unread_count + '건)' : '') });
    handle.content.append(head);
    const thread = h('div', { class: 'admin-thread', style: 'margin-top:8px' });
    const msgs = useRoom.messages || [];
    if (!msgs.length) thread.append(h('div', { class: 'empty', text: '아직 대화가 없습니다.' }));
    msgs.forEach(function (m) {
      const right = m.from_id === uu[uu.length - 1].id;
      const row = h('div', { class: 'admin-msg' + (right ? ' right' : '') });
      row.append(h('div', { class: 'admin-msg-who', text: m.from_nickname + ' · ' + fmtChatTime(m.created_at) }));
      row.append(h('div', { class: 'admin-msg-bubble', text: m.body }));
      const meta = h('div', { class: 'admin-msg-meta' });
      meta.append(h('span', { class: m.unread ? 'unread-mark' : '', text: m.unread ? '● 안 읽음' : ('읽음 ' + (m.read_at ? fmtTimeStamp(m.read_at) : '')) }));
      row.append(meta);
      thread.append(row);
    });
    handle.content.append(thread);
    const closeRow = h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost big', text: '닫기', onclick: function () { closeSheet(handle); } }));
    handle.content.append(closeRow);
  }

  function renderAdminUsers(root) {
    const users = State.admin.users || [];
    const list = h('div', { class: 'admin-list' });
    users.forEach(function (u) {
      const row = h('div', { class: 'sys admin-row' });
      row.append(avatarEl({ avatar: u.avatar, grade: u.grade, use_photo: u.use_photo, id: u.id }, 46));
      const main = h('div', { class: 'admin-row-main' });
      const nm = h('div', { class: 'admin-row-name' });
      nm.append(h('b', { text: u.nickname }));
      nm.append(h('span', { class: 'mono dim', style: 'font-size:10.5px', text: '#' + String(u.id).padStart(4, '0') }));
      if (u.is_owner) nm.append(h('span', { class: 'tag owner', text: '운영자' }));
      if (u.banned) nm.append(h('span', { class: 'tag banned', text: '추방됨' }));
      if (u.s_status === 'pending') nm.append(h('span', { class: 'tag', style: 'border-color:#C5A15A;color:#EAD9B1', text: 'S급 심사 대기' }));
      if (u.grade === 'S') nm.append(h('span', { class: 'tag', style: 'border-color:#ff4767;color:#ffb3c2', text: 'S급' }));
      if (u.penalty_active) nm.append(h('span', { class: 'tag penalty', text: '⚠ 페널티 ' + (u.penalty_count || 1) + '회' }));
      if (u.photo_status === 'pending' || u.has_pending_photo) nm.append(h('span', { class: 'tag', style: 'border-color:#EAD9B1;color:#EAD9B1', text: '📷 사진 심사 대기' }));
      else if (u.photo_status === 'rejected') nm.append(h('span', { class: 'tag', style: 'border-color:#ff9a6c;color:#ffd1b3', text: '🚫 사진 반려됨' }));
      main.append(nm);
      const meta = h('div', { class: 'admin-row-meta' });
      meta.append(gradeBadge(u.grade, u.grade_title));
      meta.append(h('span', { text: '  ' + fmtNum(u.xp) + ' XP · 💎 ' + fmtNum(u.mana || 0) + ' 마석 · ❤ ' + fmtNum(u.likes || 0) + ' · 연속 ' + u.streak + '일 · 진행 ' + u.active + ' · 완료 ' + u.completed }));
      main.append(meta);
      if (u.pet) {
        const pg = petGradeInfo(u.pet.grade);
        const pmeta = h('div', { class: 'admin-row-meta pet-meta pg-' + u.pet.grade });
        pmeta.append(petMiniEl(u.pet, 20), h('span', { text: ' [' + pg.name + '] ' + u.pet.name + ' · XP ' + petMultText(u.pet.xp_mult) + ' · 보유 펫 ' + (u.pet_count || 0) + '마리' }));
        main.append(pmeta);
      }
      if (u.banned && u.banned_reason) main.append(h('div', { class: 'admin-row-meta', style: 'color:#ffb3c2', text: '추방 사유: ' + u.banned_reason }));
      if (u.penalty_active) main.append(h('div', { class: 'admin-row-meta', style: 'color:#ffd0a8', text: '최근 페널티: -' + fmtNum(u.penalty_amount || 0) + ' XP — ' + (u.penalty_note || '사유 없음') + (u.penalty_count ? ' (누적 ' + u.penalty_count + '회)' : '') }));
      row.append(main);

      const actions = h('div', { class: 'admin-row-actions' });
      actions.append(h('button', { class: 'btn ghost sm', text: '💬', title: '1:1 대화', 'aria-label': u.nickname + '님과 1:1 대화', onclick: function () { State.tab = 'chat'; openThread({ id: u.id, nickname: u.nickname, grade: u.grade, grade_title: u.grade_title, avatar: u.avatar, use_photo: u.use_photo, is_owner: u.is_owner, title: u.title }); } }));
      actions.append(h('button', { class: 'btn ghost sm', text: '🏷 칭호', title: '칭호 수여/회수', 'aria-label': u.nickname + '님 칭호 수여', onclick: function () { openAdminTitleSheet(u); } }));
      actions.append(h('button', { class: 'btn ghost sm', text: '💎 마석', title: '마석 지급/차감', 'aria-label': u.nickname + '님 마석 지급/차감', onclick: function () { openManaSheet(u); } }));
      if (!u.is_owner) {
        actions.append(h('button', { class: 'btn danger sm', text: '⚠ 페널티', onclick: function () { openPenaltySheet(u, ''); } }));
        if (u.penalty_active) actions.append(h('button', { class: 'btn ghost sm', text: '경고 해제', onclick: function () { adminClearPenalty(u); } }));
        if (u.banned) actions.append(h('button', { class: 'btn ghost sm', text: '해방', onclick: function () { adminUnban(u); } }));
        else actions.append(h('button', { class: 'btn ghost sm', text: '추방', onclick: function () { adminBan(u); } }));
      }
      row.append(actions);
      list.append(row);
    });
    root.append(list);
  }

  function renderAdminPhotos(root) {
    const pending = (State.admin.users || []).filter(function (u) { return u.photo_status === 'pending' || u.has_pending_photo; });
    const info = h('div', { class: 'sys empty-panel' });
    info.append(h('div', { text: '회원이 올린 셀카·프로필 사진은 바로 공개되지 않고 운영자 승인을 기다립니다. 사진을 확인하고 [승인]하면 공개 프로필에 반영되고, [반려]하면 사유와 함께 삭제됩니다. (운영자 본인 사진은 즉시 반영)' }));
    root.append(info);
    if (!pending.length) {
      root.append(h('div', { class: 'sys empty-panel', text: '승인 대기 중인 프로필 사진이 없습니다.' }));
      return;
    }
    const grid = h('div', { class: 'admin-list' });
    pending.forEach(function (u) {
      const card = h('div', { class: 'sys admin-qcard photo-review-card' });
      const top = h('div', { class: 'q-top' });
      top.append(h('span', { class: 'aq-user', text: u.nickname + '  #' + String(u.id).padStart(4, '0') }));
      top.append(gradeBadge(u.grade, u.grade_title));
      top.append(h('span', { class: 'pill lock', text: '승인 대기' }));
      card.append(top);
      card.append(h('div', { class: 'q-meta', text: '요청 ' + (u.pending_photo_at ? fmtStamp(u.pending_photo_at) : '-') + (u.has_approved_photo ? '  ·  기존 승인 사진 유지 중' : '  ·  현재 공개 프로필 사진 없음') }));
      const imgBox = h('div', { class: 'photo-review-img-box' });
      card.append(imgBox);
      fetchAdminPhoto(u.id, imgBox);
      const btns = h('div', { class: 'btn-row' });
      btns.append(h('button', { class: 'btn primary sm grow', text: '✔ 사진 승인', onclick: function () { adminPhotoDecision(u, 'approve'); } }));
      btns.append(h('button', { class: 'btn danger sm', text: '✖ 반려', onclick: function () { adminPhotoDecision(u, 'reject'); } }));
      card.append(btns);
      grid.append(card);
    });
    root.append(grid);
  }

  async function fetchAdminPhoto(uid, box) {
    clear(box);
    box.append(h('div', { class: 'loading-line', text: '사진을 불러오는 중...' }));
    const res = await api('GET', 'api/admin/photo/' + uid);
    if (!box.parentNode) return;
    clear(box);
    if (res.ok && res.pending_photo) {
      const img = document.createElement('img');
      img.src = res.pending_photo;
      img.alt = '승인 대기 중인 프로필 사진';
      img.className = 'photo-review-img-el';
      box.append(img);
    } else if (res.ok) {
      box.append(h('div', { class: 'empty', text: '대기 중인 사진이 없습니다.' }));
    } else {
      box.append(h('div', { class: 'empty', text: res.message || '사진을 불러오지 못했습니다.' }));
    }
  }

  function adminPhotoDecision(u, action) {
    if (action === 'approve') {
      openConfirm({
        title: '프로필 사진 승인',
        body: u.nickname + '님이 올린 사진을 공개 프로필에 반영합니다.',
        confirmLabel: '승인 · 프로필 반영', focusInput: false,
        onConfirm: async function () {
          const res = await api('POST', 'api/admin/photo', { user_id: u.id, action: 'approve' });
          if (!res.ok) { toast(res.message || '승인하지 못했습니다.', 'warn'); return false; }
          toast('[ 시스템 ] ' + (res.message || u.nickname + '님의 프로필 사진을 승인했습니다.'), 'ok');
          await loadAdmin(true);
          refreshMe().catch(function () {});
          return true;
        }
      });
    } else {
      openConfirm({
        title: '프로필 사진 반려',
        body: u.nickname + '님이 올린 사진을 반려하고 삭제합니다. 사진은 프로필에 반영되지 않으며 반려 사유가 대상자에게 표시됩니다.',
        input: true, inputLabel: '반려 사유', inputValue: '운영 규정에 맞지 않는 사진', inputMax: 60,
        confirmLabel: '반려 · 삭제', danger: true,
        onConfirm: async function (reason) {
          const res = await api('POST', 'api/admin/photo', { user_id: u.id, action: 'reject', reason: reason || '운영 규정에 맞지 않는 사진' });
          if (!res.ok) { toast(res.message || '반려하지 못했습니다.', 'warn'); return false; }
          toast('[ 시스템 ] ' + (res.message || u.nickname + '님의 프로필 사진을 반려했습니다.'), 'ok');
          await loadAdmin(true);
          refreshMe().catch(function () {});
          return true;
        }
      });
    }
  }

  function renderAdminQuests(root) {
    const all = State.admin.quests || [];
    const filters = [['all', '전체'], ['active', '활성'], ['completed', '완료'], ['invalidated', '무효'], ['expired', '만료']];
    const row = h('div', { class: 'filter-row' });
    filters.forEach(function (f) {
      row.append(h('button', { class: 'chip' + (State.adminFilter === f[0] ? ' on' : ''), text: f[1], onclick: function () { State.adminFilter = f[0]; renderAdmin(); } }));
    });
    root.append(row);
    const list = (State.adminFilter === 'all') ? all : all.filter(function (q) { return q.status === State.adminFilter; });
    if (!list.length) { root.append(h('div', { class: 'sys empty-panel', text: '해당하는 퀘스트가 없습니다.' })); return; }
    const grid = h('div', { class: 'admin-list' });
    list.forEach(function (q) { grid.append(adminQuestCard(q)); });
    root.append(grid);
  }

  function adminQuestCard(q) {
    const stt = QUEST_STATUS[q.status] || { label: q.status, cls: 'off' };
    const dinfo = diffInfo(q.difficulty);
    const target = (State.admin.users || []).filter(function (x) { return x.id === q.user_id; })[0];
    const card = h('div', { class: 'sys admin-qcard' });
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'aq-user', text: q.nickname + '  #' + String(q.user_id).padStart(4, '0') }));
    top.append(diffChip(q.difficulty));
    top.append(h('span', { class: 'pill ' + stt.cls, text: stt.label }));
    top.append(h('span', { class: 'xp-chip', text: q.status === 'completed' ? '+' + q.xp_awarded + ' XP' : '+' + q.xp + ' XP' }));
    card.append(top);
    card.append(h('div', { class: 'q-title', text: q.title }));
    card.append(h('div', { class: 'q-meta', text: '난이도 ' + dinfo.name + ' (' + (dinfo.desc || '') + ') · ' + catOf(q.category).name + ' · 제한 ' + q.limit_min + '분 · 최소 대기 ' + fmtDur(q.min_wait_sec) + ' · 등록 ' + fmtStamp(q.created_at) }));
    const tlq = questTimeLine(q);
    if (q.status === 'completed' && tlq) card.append(h('div', { class: 'q-timeflow mono', text: '⏱ ' + tlq }));
    if (q.reflection) card.append(h('div', { class: 'aq-reflection', text: '인증: ' + q.reflection }));
    if (q.invalid_reason) card.append(h('div', { class: 'aq-invalid', text: '무효 사유: ' + q.invalid_reason }));
    if ((q.status === 'active' || q.status === 'completed') && target) {
      const btns = h('div', { class: 'btn-row' });
      btns.append(h('button', { class: 'btn danger sm grow', text: '⚠ 날먹 페널티', onclick: function () { openPenaltySheet(target, q.title); } }));
      btns.append(h('button', { class: 'btn ghost sm', text: q.status === 'completed' ? 'XP 회수 · 무효화' : '퀘스트 무효화', onclick: function () { adminInvalidate(q); } }));
      btns.append(h('button', { class: 'btn ghost sm', text: '삭제', onclick: function () { adminDeleteQuest(q); } }));
      card.append(btns);
    } else if (q.status === 'active' || q.status === 'completed') {
      const btns = h('div', { class: 'btn-row' });
      btns.append(h('button', { class: 'btn danger sm grow', text: q.status === 'completed' ? 'XP 회수 · 무효화' : '퀘스트 무효화', onclick: function () { adminInvalidate(q); } }));
      btns.append(h('button', { class: 'btn ghost sm', text: '삭제', onclick: function () { adminDeleteQuest(q); } }));
      card.append(btns);
    }
    return card;
  }

  function adminInvalidate(q) {
    const awarded = q.status === 'completed' ? (q.xp_awarded || 0) : 0;
    openConfirm({
      title: '이상 퀘스트 무효화',
      body: q.nickname + '님의 “' + q.title + '” 퀘스트를 무효 처리합니다.' + (awarded > 0 ? ' 지급된 ' + awarded + ' XP를 회수합니다.' : ' 지급된 XP는 없습니다.'),
      input: true, inputLabel: '무효 사유', inputPlaceholder: '예: 증빙 미흡 / 중복 인증', inputValue: '운영 규칙 위반', inputMax: 60,
      confirmLabel: '무효화 · XP 회수', danger: true,
      onConfirm: async function (reason) {
        const res = await api('POST', 'api/admin/quests/' + q.id + '/action', { action: 'invalidate', reason: reason || '운영자 판단' });
        if (!res.ok) { toast(res.message || '처리하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] 무효 처리 완료 · ' + res.reclaimed + ' XP 회수 (' + res.user.nickname + ' → ' + res.user.grade + '급, ' + fmtNum(res.user.xp) + ' XP)', 'ok');
        await loadAdmin(true);
        refreshMe().catch(function () {});
        return true;
      }
    });
  }

  function adminDeleteQuest(q) {
    openConfirm({
      title: '퀘스트 삭제',
      body: q.nickname + '님의 “' + q.title + '” 퀘스트를 삭제합니다. 완료된 퀘스트였다면 지급된 XP(' + (q.xp_awarded || 0) + ')도 함께 회수되며, 기록은 목록에서 사라집니다.',
      input: true, inputLabel: '삭제 사유', inputPlaceholder: '예: 어뷰징 반복', inputValue: '운영 규칙 위반', inputMax: 60,
      confirmLabel: '삭제 · XP 회수', danger: true,
      onConfirm: async function (reason) {
        const res = await api('POST', 'api/admin/quests/' + q.id + '/action', { action: 'delete', reason: reason || '운영자 판단' });
        if (!res.ok) { toast(res.message || '삭제하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] 퀘스트 삭제 완료 · ' + res.reclaimed + ' XP 회수', 'ok');
        await loadAdmin(true);
        refreshMe().catch(function () {});
        return true;
      }
    });
  }

  function adminBan(u) {
    openConfirm({
      title: '각성자 추방',
      body: u.nickname + '님을 아카데미에서 추방합니다. 추방된 계정은 게임에 접근할 수 없게 됩니다.',
      input: true, inputLabel: '추방 사유', inputValue: '운영 규칙 위반', inputMax: 60,
      confirmLabel: '추방', danger: true,
      onConfirm: async function (reason) {
        const res = await api('POST', 'api/admin/ban', { user_id: u.id, action: 'ban', reason: reason || '운영 규칙 위반' });
        if (!res.ok) { toast(res.message || '추방하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] ' + u.nickname + '님을 추방했습니다.', 'ok');
        await loadAdmin(true);
        return true;
      }
    });
  }

  function openPenaltySheet(user, questTitle) {
    if (!user) { toast('대상 각성자를 찾을 수 없습니다.', 'warn'); return; }
    const wrap = h('div', { class: 'penalty-sheet' });
    const target = h('div', { class: 'sys complete-quest' });
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'aq-user', text: user.nickname + '  #' + String(user.id).padStart(4, '0') }));
    top.append(gradeBadge(user.grade, user.grade_title));
    top.append(h('span', { class: 'xp-chip', text: fmtNum(user.xp) + ' XP' }));
    target.append(top);
    if (questTitle) target.append(h('div', { class: 'q-meta', text: '문제 퀘스트: ' + questTitle }));
    target.append(h('div', { class: 'hint', text: '단순 퀘스트 무효화를 넘어 누적 XP를 크게 차감합니다. XP가 낮아지면 등급(F~S)도 즉시 강등되고, S급은 승인이 해제됩니다. 대상자에게 시스템 경고 · 페널티 배지가 표시됩니다.' }));
    wrap.append(target);

    const state = { amount: 50, custom: '', reason: '난이도 대비 날먹 퀘스트' };
    wrap.append(h('label', { class: 'field-label', text: '차감할 XP 금액' }));
    const amtChips = h('div', { class: 'chips' });
    const presets = [30, 50, 100, 200];
    const customInput = h('input', { class: 'input', type: 'number', inputmode: 'numeric', min: '1', max: '2000', placeholder: '직접 입력 (1~2000 XP)', style: 'margin-top:8px' });
    function syncAmt() {
      amtChips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', parseInt(x.dataset.amt, 10) === state.amount && !state.custom); });
    }
    presets.forEach(function (a) {
      const b = h('button', { type: 'button', class: 'chip' + (state.amount === a && !state.custom ? ' on' : ''), text: '-' + a + ' XP' });
      b.dataset.amt = String(a);
      b.addEventListener('click', function () {
        state.amount = a; state.custom = ''; customInput.value = '';
        syncAmt(); updatePreview();
      });
      amtChips.append(b);
    });
    customInput.addEventListener('input', function () {
      const v = parseInt(customInput.value, 10);
      if (!isNaN(v) && v >= 1 && v <= 2000) { state.amount = v; state.custom = String(v); }
      else { state.custom = ''; }
      syncAmt(); updatePreview();
    });
    wrap.append(amtChips, customInput);

    wrap.append(h('label', { class: 'field-label', text: '페널티 사유 (대상자에게 표시됩니다)' }));
    const reasonInput = h('input', { class: 'input', type: 'text', maxlength: '60', value: state.reason, placeholder: '예: 난이도 대비 날먹 퀘스트' });
    wrap.append(reasonInput);

    const prevMain = h('div', { class: 'preview-main' });
    const prevSub = h('div', { class: 'preview-sub' });
    wrap.append(h('div', { class: 'preview-box' }, prevMain, prevSub));

    function updatePreview() {
      const newXp = Math.max(0, user.xp - state.amount);
      const deducted = user.xp - newXp;
      let after;
      if (user.grade === 'S' && newXp >= S_XP && user.streak >= S_STREAK) after = 'S';
      else after = estimateGrade(newXp);
      prevMain.textContent = '-' + fmtNum(state.amount) + ' XP  →  ' + fmtNum(user.xp) + ' → ' + fmtNum(newXp) + ' XP';
      prevSub.textContent = '등급 ' + user.grade + '급 → ' + after + '급' + (after !== user.grade ? ' (강등!)' : '') + (deducted < state.amount ? ' · 보유 XP가 부족해 실제 차감은 ' + deducted + ' XP' : '') + ' · S급은 XP가 3,500 미만이 되면 승인 해제됩니다.';
    }
    updatePreview();

    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn danger big', text: '⚠ 페널티 부과 · XP 차감' });
    wrap.append(h('div', { class: 'btn-row' }, submit));

    const handle = openSheet('날먹 / 어뷰징 페널티', wrap, { tag: 'PENALTY', center: false });
    submit.addEventListener('click', async function () {
      if (!(state.amount >= 1 && state.amount <= 2000)) { errLine.textContent = '차감 XP는 1~2000 사이로 입력해 주세요.'; return; }
      const reason = reasonInput.value.trim() || '난이도 대비 날먹 퀘스트';
      submit.disabled = true; submit.textContent = '페널티 처리 중...';
      const res = await api('POST', 'api/admin/penalty', { user_id: user.id, amount: state.amount, reason: reason });
      submit.disabled = false; submit.textContent = '⚠ 페널티 부과 · XP 차감';
      if (!res.ok) { errLine.textContent = res.message || '페널티를 부과하지 못했습니다.'; toast(res.message || '페널티를 부과하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      playPenaltyFx(res, user);
      await loadAdmin(true);
      refreshMe().catch(function () {});
    });
  }

  function playPenaltyFx(res, user) {
    const root = document.getElementById('fx-root');
    if (!root) return;
    const fx = h('div', { class: 'fx-clear fx-penalty' });
    fx.append(h('div', { class: 'fx-flash red' }));
    fx.append(h('div', { class: 'fx-slash s1 red' }), h('div', { class: 'fx-slash s2 red' }));
    const box = h('div', { class: 'fx-box' });
    box.append(h('div', { class: 'fx-sub mono', text: '[ SYSTEM ]  PENALTY' }));
    box.append(h('div', { class: 'fx-title red', text: '페널티 부과' }));
    box.append(h('div', { class: 'fx-quest', text: user.nickname + '  ·  ' + (res.user && res.user.penalty_note ? res.user.penalty_note : '') }));
    const xpLine = h('div', { class: 'fx-xp mono', style: 'color:#ff8fa4' });
    const xpNum = h('span', { class: 'fx-xp-num', text: '-0' });
    xpLine.append(xpNum, h('span', { text: ' XP' }));
    box.append(xpLine);
    if (res.grade_after && res.grade_after !== res.grade_before) {
      const gu = h('div', { class: 'fx-gradeup down' });
      gu.append(h('span', { class: 'fx-gu-label', text: '등급 강등' }));
      gu.append(h('b', { class: 'fx-gu-from', text: res.grade_before }));
      gu.append(h('span', { class: 'fx-gu-arrow', text: '→' }));
      gu.append(h('b', { class: 'fx-gu-to', text: res.grade_after }));
      box.append(gu);
    }
    fx.append(box);
    root.append(fx);
    requestAnimationFrame(function () { fx.classList.add('run'); });
    document.body.classList.add('shake');
    setTimeout(function () { document.body.classList.remove('shake'); }, 520);
    animateNumber(xpNum, 0, res.deducted || 0, 650, function (v) { return '-' + v; });
    const dismiss = function () { if (fx.parentNode) fx.remove(); };
    fx.addEventListener('click', dismiss);
    setTimeout(dismiss, 2900);
  }

  function openManaSheet(user) {
    if (!user) { toast('대상 각성자를 찾을 수 없습니다.', 'warn'); return; }
    const wrap = h('div', { class: 'mana-sheet' });
    const target = h('div', { class: 'sys complete-quest' });
    const top = h('div', { class: 'q-top' });
    top.append(h('span', { class: 'aq-user', text: user.nickname + '  #' + String(user.id).padStart(4, '0') }));
    if (user.grade) top.append(gradeBadge(user.grade, user.grade_title || ''));
    top.append(h('span', { class: 'mana-chip', text: '💎 ' + fmtNum(user.mana || 0) }));
    target.append(top);
    target.append(h('div', { class: 'hint', text: '운영국에서 마석을 지급하거나 차감합니다. 테스트·이벤트 보상에 사용하세요.' }));
    wrap.append(target);

    const state = { action: 'grant', amount: 30, custom: '' };
    wrap.append(h('label', { class: 'field-label', text: '처리 종류' }));
    const actRow = h('div', { class: 'chips' });
    [['grant', '＋ 지급'], ['deduct', '－ 차감']].forEach(function (pair) {
      const b = h('button', { type: 'button', class: 'chip' + (state.action === pair[0] ? ' on' : ''), text: pair[1] });
      b.dataset.manaAct = pair[0];
      b.addEventListener('click', function () {
        state.action = pair[0];
        actRow.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        updatePreview();
        syncSubmit();
      });
      actRow.append(b);
    });
    wrap.append(actRow);

    wrap.append(h('label', { class: 'field-label', text: '마석 수량 (1~100,000)' }));
    const amtChips = h('div', { class: 'chips' });
    const presets = [30, 100, 300, 1000];
    const customInput = h('input', { class: 'input', type: 'number', inputmode: 'numeric', min: '1', max: '100000', placeholder: '직접 입력 (1~100000)', style: 'margin-top:8px' });
    function syncAmt() {
      amtChips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', parseInt(x.dataset.amt, 10) === state.amount && !state.custom); });
    }
    presets.forEach(function (a) {
      const b = h('button', { type: 'button', class: 'chip' + (state.amount === a && !state.custom ? ' on' : ''), text: '+' + a });
      b.dataset.amt = String(a);
      b.addEventListener('click', function () { state.amount = a; state.custom = ''; customInput.value = ''; syncAmt(); updatePreview(); });
      amtChips.append(b);
    });
    customInput.addEventListener('input', function () {
      const v = parseInt(customInput.value, 10);
      if (!isNaN(v) && v >= 1 && v <= 100000) { state.amount = v; state.custom = String(v); } else state.custom = '';
      syncAmt(); updatePreview();
    });
    wrap.append(amtChips, customInput);

    wrap.append(h('label', { class: 'field-label', text: '사유 (선택)' }));
    const reasonInput = h('input', { class: 'input', type: 'text', maxlength: '60', placeholder: '예: 이벤트 보상 / 테스트 지급' });
    wrap.append(reasonInput);

    const prevMain = h('div', { class: 'preview-main' });
    const prevSub = h('div', { class: 'preview-sub' });
    wrap.append(h('div', { class: 'preview-box' }, prevMain, prevSub));
    function updatePreview() {
      const cur = user.mana || 0;
      const after = state.action === 'grant' ? cur + state.amount : Math.max(0, cur - state.amount);
      prevMain.textContent = (state.action === 'grant' ? '+' : '-') + fmtNum(state.amount) + ' 💎  →  ' + fmtNum(cur) + ' → ' + fmtNum(after) + ' 마석';
      prevSub.textContent = state.action === 'grant' ? user.nickname + '님에게 마석 ' + fmtNum(state.amount) + '개를 지급합니다.' : (cur < state.amount ? '보유 마석이 부족해 ' + fmtNum(cur) + '개만 차감됩니다.' : user.nickname + '님의 마석 ' + fmtNum(state.amount) + '개를 차감합니다.');
    }
    updatePreview();
    const errLine = h('div', { class: 'hint warn', text: '' });
    wrap.append(errLine);
    const submit = h('button', { class: 'btn gold big', text: '💎 마석 지급' });
    function syncSubmit() { submit.textContent = state.action === 'grant' ? '💎 마석 지급' : '💎 마석 차감'; }
    syncSubmit();
    wrap.append(h('div', { class: 'btn-row' }, submit));
    const handle = openSheet('마석 지급 · 차감', wrap, { tag: 'MANA' });
    submit.addEventListener('click', async function () {
      if (!(state.amount >= 1 && state.amount <= 100000)) { errLine.textContent = '마석은 1~100,000개 사이로 입력해 주세요.'; return; }
      submit.disabled = true; submit.textContent = '처리 중...';
      const res = await api('POST', 'api/admin/mana', { user_id: user.id, action: state.action, amount: state.amount, reason: reasonInput.value.trim() || undefined });
      submit.disabled = false; syncSubmit();
      if (!res.ok) { errLine.textContent = res.message || '처리하지 못했습니다.'; toast(res.message || '처리하지 못했습니다.', 'warn'); return; }
      closeSheet(handle);
      toast('[ 시스템 ] ' + (res.message || '마석을 처리했습니다.'), 'ok');
      await loadAdmin(true);
      refreshMe().catch(function () {});
    });
  }

  function adminClearPenalty(u) {
    openConfirm({
      title: '페널티 경고 배지 해제', body: u.nickname + '님의 시스템 경고 · 페널티 배지를 해제합니다. 차감된 XP와 누적 페널티 횟수는 그대로 남습니다.',
      confirmLabel: '경고 해제', focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/admin/penalty', { user_id: u.id, action: 'clear' });
        if (!res.ok) { toast(res.message || '해제하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] ' + (res.message || u.nickname + '님의 페널티 경고를 해제했습니다.'), 'ok');
        await loadAdmin(true);
        return true;
      }
    });
  }

  function adminUnban(u) {
    openConfirm({
      title: '추방 해제', body: u.nickname + '님의 추방을 해제합니다. 다시 아카데미에 접근할 수 있게 됩니다.',
      confirmLabel: '해제', focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/admin/ban', { user_id: u.id, action: 'unban' });
        if (!res.ok) { toast(res.message || '해제하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] ' + u.nickname + '님의 추방을 해제했습니다.', 'ok');
        await loadAdmin(true);
        return true;
      }
    });
  }

  function openAdminTitleSheet(user) {
    if (!user) { toast('대상 각성자를 찾을 수 없습니다.', 'warn'); return; }
    const wrap = h('div');
    wrap.append(h('div', { class: 'hint', text: user.nickname + '님에게 특별 칭호를 수여하거나 회수합니다. [1기 선발대]는 운영자 수여 전용 칭호이며, 자동 해금 칭호도 운영자가 직접 수여·회수할 수 있습니다.' }));
    const list = h('div', { class: 'title-list', style: 'margin-top:10px' });
    let owned = (user.titles || []).slice();
    let equipped = user.equipped_title || '';
    function paint() {
      clear(list);
      titlesConfig().forEach(function (t) {
        const has = owned.indexOf(t.key) >= 0;
        const row = h('div', { class: 'title-card tier-' + (t.tier || 'common') + (has ? '' : ' locked') });
        row.append(h('span', { class: 'title-card-ico', text: t.icon || '🏷' }));
        const main = h('div', { class: 'title-card-main' });
        const nm = h('div', { class: 'title-card-name' });
        nm.append(titleBadge(t));
        if (has) nm.append(h('span', { class: 'pill done', text: '보유' }));
        if (equipped === t.key) nm.append(h('span', { class: 'pill on', text: '장착 중' }));
        if (t.kind === 'grant') nm.append(h('span', { class: 'pill lock', text: '운영자 수여 전용' }));
        main.append(nm);
        main.append(h('div', { class: 'title-card-cond', text: '조건: ' + (t.cond_text || '') }));
        row.append(main);
        const btn = h('button', { class: 'btn ' + (has ? 'ghost' : 'gold') + ' sm', text: has ? '회수' : '수여' });
        btn.addEventListener('click', async function () {
          btn.disabled = true;
          const res = await api('POST', 'api/admin/titles', { user_id: user.id, title_key: t.key, action: has ? 'revoke' : 'grant' });
          btn.disabled = false;
          if (!res.ok) { toast(res.message || '처리하지 못했습니다.', 'warn'); return; }
          toast('[ 시스템 ] ' + (res.message || '처리했습니다.'), 'ok');
          owned = (res.user && res.user.titles) || owned;
          equipped = (res.user && res.user.equipped_title) || '';
          user.titles = owned; user.equipped_title = equipped; user.title = res.user ? res.user.title : user.title;
          paint();
          loadAdmin(true);
          refreshMe().catch(function () {});
        });
        row.append(btn);
        list.append(row);
      });
    }
    paint();
    wrap.append(list);
    openSheet('칭호 수여 · ' + user.nickname, wrap, { tag: 'TITLES' });
  }

  function renderAdminPromo(root) {
    const users = State.admin.users || [];
    const cands = users.filter(function (u) {
      return !u.banned && (u.grade === 'A' || u.grade === 'S' || u.s_status === 'pending' || u.s_status === 'rejected' || u.s_status === 'approved');
    });
    const order = { pending: 0, rejected: 1, approved: 2, none: 3 };
    cands.sort(function (a, b) {
      const oa = order[a.s_status] !== undefined ? order[a.s_status] : 9;
      const ob = order[b.s_status] !== undefined ? order[b.s_status] : 9;
      if (oa !== ob) return oa - ob;
      return b.xp - a.xp;
    });
    const note = h('div', { class: 'sys empty-panel' });
    note.append(h('div', { text: 'S급(전설의 각성자)은 누적 XP ' + fmtNum(S_XP) + ', 연속 달성 ' + S_STREAK + '일을 모두 달성한 A급 각성자가 심사를 신청하고 운영자가 승인해야만 오릅니다.' }));
    root.append(note);
    if (!cands.length) {
      root.append(h('div', { class: 'sys empty-panel', text: '아직 A급 각성자가 없습니다. 조건을 달성한 각성자가 심사를 신청하면 여기에 표시됩니다.' }));
      return;
    }
    const grid = h('div', { class: 'admin-list' });
    cands.forEach(function (u) {
      const row = h('div', { class: 'sys admin-row' });
      row.append(avatarEl({ avatar: u.avatar, grade: u.grade, use_photo: u.use_photo, id: u.id }, 50));
      const main = h('div', { class: 'admin-row-main' });
      const nm = h('div', { class: 'admin-row-name' });
      nm.append(h('b', { text: u.nickname }));
      nm.append(gradeBadge(u.grade, u.grade_title));
      main.append(nm);
      const conds = h('div', { class: 'cand-conds' });
      conds.append(condRow('누적 XP ' + fmtNum(S_XP) + ' 이상', u.xp_ok, fmtNum(u.xp)));
      conds.append(condRow('연속 달성 ' + S_STREAK + '일 이상', u.streak_ok, u.streak + '일'));
      let stLabel = '심사 미신청';
      if (u.s_status === 'pending') stLabel = '심사 신청됨 — 승인 대기';
      else if (u.s_status === 'rejected') stLabel = '반려됨' + (u.s_note ? ' (' + u.s_note + ')' : '');
      else if (u.s_status === 'approved') stLabel = 'S급 승인됨';
      conds.append(condRow('운영자 승인', u.s_status === 'approved', stLabel));
      main.append(conds);
      row.append(main);

      const actions = h('div', { class: 'admin-row-actions' });
      const eligible = u.grade === 'A' && u.xp_ok && u.streak_ok && u.s_status !== 'approved';
      if (eligible) actions.append(h('button', { class: 'btn gold sm', text: 'S급 승인', onclick: function () { adminApproveS(u); } }));
      if (u.s_status === 'pending') actions.append(h('button', { class: 'btn danger sm', text: '반려', onclick: function () { adminRejectS(u); } }));
      row.append(actions);
      grid.append(row);
    });
    root.append(grid);
  }

  function adminApproveS(u) {
    openConfirm({
      title: 'S급 승급 승인',
      body: u.nickname + '님을 S급(전설의 각성자)으로 승급합니다. 누적 XP ' + fmtNum(u.xp) + ' · 연속 ' + u.streak + '일. 승인 후에도 XP가 회수되어 조건이 깨지면 S급이 해제됩니다.',
      confirmLabel: 'S급 승인', focusInput: false,
      onConfirm: async function () {
        const res = await api('POST', 'api/admin/promotion', { user_id: u.id, action: 'approve' });
        if (!res.ok) { toast(res.message || '승인하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] ' + (res.message || 'S급 승급 완료'), 'ok');
        await loadAdmin(true);
        return true;
      }
    });
  }

  function adminRejectS(u) {
    openConfirm({
      title: 'S급 승급 심사 반려',
      body: u.nickname + '님의 S급 승급 심사를 반려합니다. 사유는 운영국 메모로 전달됩니다.',
      input: true, inputLabel: '반려 사유', inputValue: '심사 조건 보완 필요', inputMax: 80,
      confirmLabel: '반려', danger: true,
      onConfirm: async function (note) {
        const res = await api('POST', 'api/admin/promotion', { user_id: u.id, action: 'reject', note: note || '심사 조건 보완 필요' });
        if (!res.ok) { toast(res.message || '반려하지 못했습니다.', 'warn'); return false; }
        toast('[ 시스템 ] ' + (res.message || '심사를 반려했습니다.'), 'ok');
        await loadAdmin(true);
        return true;
      }
    });
  }

  // ======================================================================
  // Character editor / onboarding
  // ======================================================================
  async function resizeImageFile(file, maxSide, maxLen) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) { reject(new Error('not_image')); return; }
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = function () {
        try {
          URL.revokeObjectURL(url);
          const nw = img.naturalWidth || img.width, nh = img.naturalHeight || img.height;
          if (!nw || !nh) { reject(new Error('bad_image')); return; }
          const scale = Math.min(1, maxSide / Math.max(nw, nh));
          const w = Math.max(1, Math.round(nw * scale)), hgt = Math.max(1, Math.round(nh * scale));
          const c = document.createElement('canvas');
          c.width = w; c.height = hgt;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#0a1020'; ctx.fillRect(0, 0, w, hgt);
          ctx.drawImage(img, 0, 0, w, hgt);
          let quality = 0.82;
          let data = c.toDataURL('image/jpeg', quality);
          while (data.length > maxLen && quality > 0.42) {
            quality = Math.round((quality - 0.08) * 100) / 100;
            data = c.toDataURL('image/jpeg', quality);
          }
          if (data.length > maxLen) {
            const c2 = document.createElement('canvas');
            c2.width = Math.max(48, Math.round(w * 0.72)); c2.height = Math.max(48, Math.round(hgt * 0.72));
            c2.getContext('2d').drawImage(c, 0, 0, c2.width, c2.height);
            data = c2.toDataURL('image/jpeg', 0.55);
          }
          if (data.length > maxLen) reject(new Error('too_large')); else resolve(data);
        } catch (e) { reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  // ---- Retro pixel-art photo processing (selfie -> dot art) ----
  function loadImageFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) { reject(new Error('not_image')); return; }
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = function () { try { URL.revokeObjectURL(url); } catch (e) {} resolve(img); };
      img.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) {} reject(new Error('decode')); };
      img.src = url;
    });
  }
  function clampByte(v) { return v < 0 ? 0 : (v > 255 ? 255 : Math.round(v)); }
  function pixelatePhotoToDataUrl(img, grid, maxSide, maxLen) {
    const nw = img.naturalWidth || img.width, nh = img.naturalHeight || img.height;
    if (!nw || !nh) throw new Error('bad_image');
    const g = Math.max(8, Math.min(64, Math.round(grid || 32)));
    const size = maxSide || 200;
    // 1) center-crop to a square and downsample onto a tiny g×g grid
    const side = Math.min(nw, nh);
    const sx = (nw - side) / 2, sy = (nh - side) / 2;
    const small = document.createElement('canvas');
    small.width = g; small.height = g;
    const sctx = small.getContext('2d');
    if (!sctx) throw new Error('no_canvas');
    sctx.imageSmoothingEnabled = true;
    try { sctx.imageSmoothingQuality = 'high'; } catch (e) {}
    sctx.drawImage(img, sx, sy, side, side, 0, 0, g, g);
    // 2) retro color grading: contrast + saturation + posterize (5 levels per channel)
    let data = null;
    try { data = sctx.getImageData(0, 0, g, g); } catch (e) { data = null; }
    if (data && data.data) {
      const d = data.data;
      const contrast = 1.18, sat = 1.18, step = 51;
      for (let i = 0; i < d.length; i += 4) {
        let r = d[i], gr = d[i + 1], b = d[i + 2];
        r = (r - 128) * contrast + 128; gr = (gr - 128) * contrast + 128; b = (b - 128) * contrast + 128;
        const lum = 0.299 * r + 0.587 * gr + 0.114 * b;
        r = lum + (r - lum) * sat; gr = lum + (gr - lum) * sat; b = lum + (b - lum) * sat;
        d[i] = clampByte(Math.round(clampByte(r) / step) * step);
        d[i + 1] = clampByte(Math.round(clampByte(gr) / step) * step);
        d[i + 2] = clampByte(Math.round(clampByte(b) / step) * step);
      }
      sctx.putImageData(data, 0, 0);
    }
    // 3) nearest-neighbor upscale to size×size — crisp dot pixels, no blur
    const out = document.createElement('canvas');
    out.width = size; out.height = size;
    const octx = out.getContext('2d');
    if (!octx) throw new Error('no_canvas');
    octx.imageSmoothingEnabled = false;
    octx.drawImage(small, 0, 0, g, g, 0, 0, size, size);
    // 4) prefer lossless PNG for crisp pixels; fall back to compressed JPEG under the limit
    let url = out.toDataURL('image/png');
    if (url.length <= (maxLen || 52000)) return url;
    let quality = 0.88;
    url = out.toDataURL('image/jpeg', quality);
    while (url.length > maxLen && quality > 0.45) {
      quality = Math.round((quality - 0.08) * 100) / 100;
      url = out.toDataURL('image/jpeg', quality);
    }
    if (url.length > maxLen) throw new Error('too_large');
    return url;
  }

  function openNicknameEditor() {
    if (!State.meData) return;
    const me = State.meData.me;
    const wrap = h('div', { class: 'nick-editor' });
    wrap.append(h('div', { class: 'hint', text: '현재 닉네임: ' + me.nickname }));
    wrap.append(h('label', { class: 'field-label', text: '새 닉네임 (1~12자)' }));
    const input = h('input', { class: 'input', type: 'text', maxlength: '12', placeholder: '닉네임 (1~12자)', value: me.nickname, autocomplete: 'off' });
    wrap.append(input);
    wrap.append(h('div', { class: 'hint', text: '앞뒤 공백은 자동으로 지워지며, 1~12자로 입력해 주세요.' }));
    const err = h('div', { class: 'hint warn', text: '' });
    wrap.append(err);
    const saveBtn = h('button', { type: 'button', class: 'btn primary grow', text: '닉네임 저장' });
    const cancelBtn = h('button', { type: 'button', class: 'btn ghost', text: '취소' });
    wrap.append(h('div', { class: 'btn-row' }, saveBtn, cancelBtn));
    const handle = openSheet('닉네임 변경', wrap, { tag: 'PROFILE' });
    cancelBtn.addEventListener('click', function () { closeSheet(handle); });
    async function submit() {
      const nn = String(input.value || '').trim();
      if (nn.length < 1 || nn.length > 12) { err.textContent = '닉네임은 1~12자로 입력해 주세요.'; return; }
      saveBtn.disabled = true; saveBtn.textContent = '저장 중...';
      const res = await api('POST', 'api/me/nickname', { nickname: nn });
      saveBtn.disabled = false; saveBtn.textContent = '닉네임 저장';
      if (!res.ok) { err.textContent = res.message || '닉네임을 변경하지 못했습니다.'; return; }
      closeSheet(handle);
      applyMe(res);
      toast('[ 시스템 ] 닉네임이 「' + res.me.nickname + '」(으)로 변경되었습니다.', 'ok');
    }
    saveBtn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    setTimeout(function () { try { input.focus(); input.select(); } catch (e) {} }, 80);
  }

  function openEditor(opts) {
    opts = opts || {};
    if (!State.meData) return;
    const me = State.meData.me;
    const isOwner = State.role === 'owner';
    const draft = {
      nickname: me.nickname, bio: me.bio || '',
      hair: me.avatar.hair, face: me.avatar.face, outfit: me.avatar.outfit, bg: me.avatar.bg,
      photo: me.photo || null, use_photo: !!me.use_photo,
      upload: null, removePhoto: false, photoDirty: false,
      photoImg: null, photoGrid: DEFAULT_PIXEL_GRID
    };
    const wrap = h('div', { class: 'editor' });
    if (opts.onboard) {
      const intro = h('div', { class: 'onboard-box' });
      intro.append(h('div', { class: 'onboard-title', text: '[SYSTEM] 각성 완료' }));
      intro.append(h('div', { class: 'onboard-text', text: '갓생 아카데미에 접속했습니다. 퀘스트를 격파해 XP와 마석을 모으고, 펫을 소환해 전투력을 올리십시오. 먼저 각성자의 외형을 확정하세요.' }));
      wrap.append(intro);
    }
    const previewHolder = h('div', { class: 'editor-preview' });
    wrap.append(previewHolder);

    function previewPhotoSrc() {
      if (draft.removePhoto && !draft.upload) return null;
      if (draft.upload) return draft.upload;
      return (draft.use_photo && draft.photo) ? draft.photo : null;
    }
    function previewUsesPhoto() {
      if (draft.upload) return true;
      return !!(draft.use_photo && draft.photo && !draft.removePhoto);
    }
    function updatePreview() {
      clear(previewHolder);
      const g = (State.meData && State.meData.me.grade) || 'F';
      const src = previewPhotoSrc();
      previewHolder.append(avatarEl({
        avatar: { hair: draft.hair, face: draft.face, outfit: draft.outfit, bg: draft.bg },
        grade: g, use_photo: !!src, photo: src, id: me.id
      }, 128));
      let cap = 'PARTS AVATAR';
      if (draft.upload && !isOwner) cap = 'PENDING REVIEW · 운영자 승인 대기';
      else if (draft.upload && isOwner) cap = 'PHOTO FRAME · OWNER 즉시 반영';
      else if (src) cap = 'PHOTO FRAME';
      previewHolder.append(h('div', { class: 'editor-cap mono', text: cap }));
    }

    wrap.append(h('label', { class: 'field-label', text: '닉네임 (1~12자)' }));
    const nickInput = h('input', { class: 'input', type: 'text', maxlength: '12', value: draft.nickname, placeholder: '닉네임', autocomplete: 'off' });
    wrap.append(nickInput);
    wrap.append(h('label', { class: 'field-label', text: '상태 메시지 (60자 이하 · 선택)' }));
    const bioInput = h('input', { class: 'input', type: 'text', maxlength: '60', value: draft.bio, placeholder: '예: 매일 30분 공부한다', autocomplete: 'off' });
    wrap.append(bioInput);

    const partDefs = [['hair', '헤어', AVATAR_NAMES.hair], ['face', '표정', AVATAR_NAMES.face], ['outfit', '의상', AVATAR_NAMES.outfit], ['bg', '배경', AVATAR_NAMES.bg]];
    partDefs.forEach(function (def) {
      const key = def[0], label = def[1], names = def[2];
      const box = h('div', { class: 'part-box' });
      box.append(h('div', { class: 'field-label', text: label }));
      const chips = h('div', { class: 'chips' });
      names.forEach(function (nm, i) {
        const b = h('button', { type: 'button', class: 'chip', text: (i + 1) + '. ' + nm });
        b.dataset.partKey = key; b.dataset.partIdx = String(i);
        b.addEventListener('click', function () {
          draft[key] = i;
          draft.use_photo = false; // 파츠를 고르면 파츠 아바타 모드로
          draft.photoDirty = true;
          refreshChips(); syncPhotoButtons(); updatePreview();
        });
        chips.append(b);
      });
      box.append(chips);
      wrap.append(box);
    });

    function refreshChips() {
      const photoOn = previewUsesPhoto();
      wrap.querySelectorAll('.chip[data-part-key]').forEach(function (b) {
        const k = b.dataset.partKey;
        const on = !photoOn && draft[k] === parseInt(b.dataset.partIdx, 10);
        b.classList.toggle('on', on);
      });
    }

    const photoBox = h('div', { class: 'part-box' });
    photoBox.append(h('div', { class: 'field-label', text: '사진 · 셀카 아바타 프레임 (자동 도트 픽셀화)' }));
    const fileInput = h('input', { type: 'file', accept: 'image/*', class: 'file-hidden' });
    let photoStatusText;
    if (isOwner) photoStatusText = '운영자 본인이 올리는 사진은 즉시 프로필에 반영됩니다. (자동 도트 픽셀 아트 변환 · 200 × 200 저장)';
    else if (me.photo_status === 'pending' && me.pending_photo) photoStatusText = '운영자 승인 대기 중인 사진이 있습니다. 승인되면 공개 프로필에 반영됩니다.';
    else if (me.photo_status === 'rejected') photoStatusText = '지난 사진이 반려되었습니다' + (me.photo_reject_reason ? ': ' + me.photo_reject_reason : '') + ' — 다른 사진을 올려 다시 심사받을 수 있습니다.';
    else if (draft.photo && draft.use_photo) photoStatusText = '승인된 사진이 프로필에 반영되어 있습니다.';
    else photoStatusText = '사진을 올리면 자동으로 도트 픽셀 아트로 변환되어 운영자 승인 후 공개 프로필에 반영됩니다. 승인 전까지는 이전 사진(또는 파츠 아바타)이 표시됩니다. (200 × 200 저장)';
    const photoStatus = h('div', { class: 'hint' + ((me.photo_status === 'rejected' && !isOwner) ? ' warn' : ''), text: photoStatusText });
    const pendingPreview = h('div', { class: 'photo-preview' });
    if (!isOwner && me.photo_status === 'pending' && me.pending_photo) {
      const pimg = document.createElement('img');
      pimg.src = me.pending_photo; pimg.alt = '승인 대기 중인 사진';
      pendingPreview.append(pimg, h('span', { class: 'editor-cap mono', text: '승인 대기 중인 사진' }));
    }
    const btnRow = h('div', { class: 'btn-row' });
    const upBtn = h('button', { type: 'button', class: 'btn ghost', text: '📷 사진 / 셀카 올리기' });
    const useBtn = h('button', { type: 'button', class: 'btn ghost', text: '파츠 아바타 사용' });
    const delBtn = h('button', { type: 'button', class: 'btn ghost sm', text: '사진 삭제' });
    btnRow.append(upBtn, useBtn, delBtn);
    photoBox.append(btnRow, photoStatus, pendingPreview, fileInput);

    // ---- pixel-art intensity (grid size) + live preview
    const pixelBox = h('div', { class: 'pixel-box' });
    pixelBox.append(h('div', { class: 'field-label', text: '도트 픽셀화 강도' }));
    const gridChips = h('div', { class: 'chips' });
    PIXEL_GRIDS.forEach(function (g) {
      const tagTxt = g === 14 ? '극강 도트' : (g === 18 ? '기본 추천 도트' : '부드러운 도트');
      const b = h('button', { type: 'button', class: 'chip pixel-opt' + (draft.photoGrid === g ? ' on' : ''), text: g + '×' + g + ' · ' + tagTxt });
      b.dataset.pixelGrid = String(g);
      b.addEventListener('click', async function () {
        draft.photoGrid = g;
        gridChips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', Number(x.dataset.pixelGrid) === g); });
        if (draft.photoImg) await reprocessPixelPhoto();
      });
      gridChips.append(b);
    });
    pixelBox.append(gridChips);
    pixelBox.append(h('div', { class: 'hint', text: '셀카·프로필 사진은 자동으로 도트 픽셀 아트로 변환됩니다. 14×14는 극강 도트, 18×18은 기본 추천 도트, 24×24는 부드러운 도트입니다. 위 미리보기에서 바로 확인하세요.' }));
    photoBox.append(pixelBox);
    wrap.append(photoBox);

    let pixelBusy = false;
    async function reprocessPixelPhoto() {
      if (!draft.photoImg || pixelBusy) return;
      pixelBusy = true;
      photoStatus.textContent = '도트 픽셀 아트(' + draft.photoGrid + '×' + draft.photoGrid + ')로 변환 중...';
      photoStatus.classList.remove('warn');
      try {
        const data = pixelatePhotoToDataUrl(draft.photoImg, draft.photoGrid, 200, 52000);
        draft.upload = data; draft.removePhoto = false; draft.photoDirty = true;
        if (isOwner) { draft.photo = data; draft.use_photo = true; }
        photoStatus.textContent = isOwner
          ? '도트 픽셀 아트(' + draft.photoGrid + '×' + draft.photoGrid + ') 준비 완료 — [저장]을 누르면 즉시 프로필에 반영됩니다.'
          : '도트 픽셀 아트(' + draft.photoGrid + '×' + draft.photoGrid + ') 준비 완료 — [저장]을 누르면 운영자 승인 대기 상태로 등록됩니다.';
        clear(pendingPreview);
        syncPhotoButtons(); refreshChips(); updatePreview();
      } catch (e) {
        photoStatus.textContent = '이미지를 변환하지 못했습니다. 다른 사진을 시도해 주세요.';
        toast('이미지를 처리할 수 없습니다. 다른 사진을 시도해 주세요.', 'warn');
      } finally {
        pixelBusy = false;
      }
    }

    function syncPhotoButtons() {
      const hasApproved = !!(draft.photo && !draft.removePhoto);
      useBtn.hidden = !hasApproved || !!draft.upload;
      if (hasApproved && !draft.upload) {
        useBtn.textContent = draft.use_photo ? '파츠 아바타 사용' : '사진 프레임 사용';
        useBtn.classList.toggle('primary', !draft.use_photo);
      }
      const hasAny = !!(draft.upload || hasApproved || (!isOwner && me.photo_status === 'pending' && me.pending_photo));
      delBtn.hidden = !hasAny;
    }
    upBtn.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', async function () {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      photoStatus.textContent = '사진을 불러오는 중...';
      try {
        const img = await loadImageFile(f);
        draft.photoImg = img;
        await reprocessPixelPhoto();
      } catch (e) {
        photoStatus.textContent = '이미지를 읽지 못했습니다. 다른 사진을 시도해 주세요.';
        toast('이미지를 처리할 수 없습니다. 다른 사진을 시도해 주세요.', 'warn');
      }
      fileInput.value = '';
    });
    useBtn.addEventListener('click', function () {
      if (!draft.photo) return;
      draft.use_photo = !draft.use_photo;
      draft.photoDirty = true;
      syncPhotoButtons(); refreshChips(); updatePreview();
    });
    delBtn.addEventListener('click', function () {
      draft.photo = null; draft.upload = null; draft.use_photo = false; draft.removePhoto = true; draft.photoDirty = true; draft.photoImg = null;
      clear(pendingPreview);
      photoStatus.textContent = '사진을 삭제했습니다. [저장]을 눌러야 반영됩니다.';
      syncPhotoButtons(); refreshChips(); updatePreview();
    });

    const err = h('div', { class: 'hint warn', text: '' });
    const saveBtn = h('button', { class: 'btn primary big', text: opts.onboard ? '입학 완료 · 저장' : '저장' });
    wrap.append(err, h('div', { class: 'btn-row' }, saveBtn));

    const handle = openSheet(opts.onboard ? '캐릭터 생성' : '캐릭터 꾸미기', wrap, {
      tag: opts.onboard ? 'AWAKENING' : 'CUSTOMIZE', noClose: !!opts.onboard, dismissible: !opts.onboard, noHeader: false
    });
    syncPhotoButtons(); refreshChips(); updatePreview();

    saveBtn.addEventListener('click', async function () {
      const nn = nickInput.value.trim();
      if (nn.length < 1 || nn.length > 12) { err.textContent = '닉네임은 1~12자로 입력해 주세요.'; return; }
      if (bioInput.value.trim().length > 60) { err.textContent = '상태 메시지는 60자 이하로 입력해 주세요.'; return; }
      saveBtn.disabled = true; saveBtn.textContent = '저장 중...';
      const payload = {
        nickname: nn, bio: bioInput.value.trim(),
        hair: draft.hair, face: draft.face, outfit: draft.outfit, bg: draft.bg,
        onboarded: true
      };
      if (draft.removePhoto && !draft.upload) {
        payload.photo = null; payload.use_photo = false;
      } else if (draft.upload) {
        payload.photo = draft.upload;
        payload.use_photo = isOwner ? true : !!(draft.photo && draft.use_photo);
      } else if (draft.photoDirty) {
        payload.use_photo = draft.use_photo && !!draft.photo;
      }
      const res = await api('POST', 'api/profile', payload);
      saveBtn.disabled = false; saveBtn.textContent = opts.onboard ? '입학 완료 · 저장' : '저장';
      if (!res.ok) { err.textContent = res.message || '저장에 실패했습니다.'; toast(res.message || '저장에 실패했습니다.', 'warn'); return; }
      closeSheet(handle);
      applyMe(res);
      if (!isOwner && res.me.photo_status === 'pending') toast('[ 시스템 ] 프로필 사진이 운영자 승인 대기 상태로 등록되었습니다. 승인되면 공개 프로필에 반영됩니다.', 'ok');
      else if (isOwner && draft.upload) toast('[ 시스템 ] 운영자 사진은 즉시 프로필에 반영되었습니다.', 'ok');
      else toast(opts.onboard ? '[ 시스템 ] 갓생 아카데미 입학 완료! 첫 퀘스트를 등록해 보세요.' : '캐릭터가 저장되었습니다.', 'ok');
      if (opts.onboard) switchTab('quests');
    });
  }

  // ======================================================================
  // First-visit 5-step home tutorial (v8)
  //   처음 접속한 사람에게 딱 한 번 뜨는 가이드 말풍선 · localStorage 에 완료 기록
  // ======================================================================
  const TUT_KEY = 'gsa_home_tutorial_v1';
  function tutIsDone() { try { return localStorage.getItem(TUT_KEY) === 'done'; } catch (e) { return true; } }
  function tutMarkDone() { try { localStorage.setItem(TUT_KEY, 'done'); } catch (e) {} }

  function tutSteps() {
    const me = State.meData && State.meData.me ? State.meData.me : null;
    const freeLeft = me && typeof me.free_gacha_left === 'number' ? me.free_gacha_left : 0;
    const petText = freeLeft > 0
      ? ('지금 무료 펫 뽑기 ' + freeLeft + '번이 기다리고 있어요! 0.001% 신화 펫에 도전해 보세요!')
      : '모은 마석으로 0.001% 신화 펫을 뽑아보세요!';
    return [
      { target: '#home-add-card', emoji: '✏️', title: '오늘 할 일 추가', text: '여기에 오늘 할 일을 적고 추가해 보세요!', btn: '다음' },
      { target: '#home-todos', emoji: '💎', title: '완료 & 마석', text: '할 일을 끝내면 마석과 경험치가 쌓여요!', btn: '다음' },
      { target: '#tab-study', emoji: '⏱', title: '공부 스톱워치', text: '과목별 공부 시간을 재면 5대 능력치가 올라요!', btn: '다음' },
      { target: '#tab-pets', emoji: '🐾', title: '내 펫 뽑기', text: petText, btn: '다음' },
      { target: '#tab-plaza', emoji: '🤝', title: '스터디', text: '같이 공부하는 친구들에게 좋아요나 친구 요청을 보내보세요!', btn: '시작하기' }
    ];
  }

  function closeHomeTutorial(markDone, quiet) {
    const root = document.getElementById('tutorial-root');
    if (root) root.remove();
    const a2hs = document.getElementById('a2hs-banner');
    if (a2hs) a2hs.style.display = '';
    window.removeEventListener('resize', tutLayout);
    window.removeEventListener('scroll', tutLayout, true);
    State.tutStep = -1;
    if (markDone) tutMarkDone();
    if (!quiet) toast('[ 시스템 ] 준비 완료! 이제 할 일을 적고 시작해 보세요 🎉', 'ok');
  }

  function tutGo(step) {
    const steps = tutSteps();
    if (step < 0) step = 0;
    if (step >= steps.length) { closeHomeTutorial(true); return; }
    State.tutStep = step;
    buildHomeTutorial(step);
  }

  function maybeShowHomeTutorial() {
    if (State.banned || State.offline) return;
    if (!State.meData || !State.meData.me || !State.meData.me.onboarded) return;
    if (tutIsDone() || State.tutStep >= 0) return;
    if (document.getElementById('tutorial-root')) return;
    if (document.getElementById('banned-screen')) return;
    if (State.sheets && State.sheets.length) { setTimeout(maybeShowHomeTutorial, 900); return; }
    if (State.tab !== 'quests') return;
    if (document.getElementById('sheet-root') && document.getElementById('sheet-root').querySelector('.sheet')) { setTimeout(maybeShowHomeTutorial, 900); return; }
    State.tutStep = 0;
    buildHomeTutorial(0);
  }

  function buildHomeTutorial(step) {
    let root = document.getElementById('tutorial-root');
    const steps = tutSteps();
    const st = steps[step] || steps[0];
    if (!root) {
      root = h('div', { id: 'tutorial-root', class: 'tut-root', role: 'dialog', 'aria-modal': 'true', 'aria-label': '처음 사용 안내' });
      root.append(
        h('div', { class: 'tut-block tut-block-top' }),
        h('div', { class: 'tut-block tut-block-bottom' }),
        h('div', { class: 'tut-block tut-block-left' }),
        h('div', { class: 'tut-block tut-block-right' }),
        h('div', { class: 'tut-spot', 'aria-hidden': 'true' })
      );
      document.body.append(root);
      // 첫 방문 가이드 동안에는 홈 화면 추가 배너(a2hs)를 잠시 숨겨 버튼을 가리지 않게 한다
      const a2hsHide = document.getElementById('a2hs-banner');
      if (a2hsHide) a2hsHide.style.display = 'none';
      window.addEventListener('resize', tutLayout);
      window.addEventListener('scroll', tutLayout, true);
    }
    root.setAttribute('data-step', String(step));
    const old = root.querySelector('.tut-bubble');
    if (old) old.remove();

    const bubble = h('div', { class: 'tut-bubble' });
    const skip = h('button', { type: 'button', class: 'tut-skip', id: 'tut-skip', 'aria-label': '건너뛰기', title: '건너뛰기', text: '✕' });
    skip.addEventListener('click', function () { closeHomeTutorial(true, true); });
    bubble.append(skip);
    const head = h('div', { class: 'tut-head' });
    head.append(h('span', { class: 'tut-emoji', text: st.emoji }));
    head.append(h('span', { class: 'tut-step mono', text: (step + 1) + ' / ' + steps.length }));
    bubble.append(head);
    bubble.append(h('div', { class: 'tut-title', text: st.title }));
    bubble.append(h('div', { class: 'tut-text', text: st.text }));
    const dots = h('div', { class: 'tut-dots', 'aria-hidden': 'true' });
    steps.forEach(function (_, i) { dots.append(h('span', { class: 'tut-dot' + (i === step ? ' on' : '') })); });
    bubble.append(dots);
    const acts = h('div', { class: 'tut-actions' });
    if (step > 0) {
      const prev = h('button', { type: 'button', class: 'btn ghost sm tut-prev', text: '이전' });
      prev.addEventListener('click', function () { tutGo(step - 1); });
      acts.append(prev);
    }
    const next = h('button', { type: 'button', class: 'btn primary tut-next', id: 'tut-next', text: st.btn || '다음' });
    next.addEventListener('click', function () {
      if (step + 1 >= steps.length) closeHomeTutorial(true);
      else tutGo(step + 1);
    });
    acts.append(next);
    bubble.append(acts);
    root.append(bubble);

    // 대상이 화면 밖이면 보이게 스크롤 (실브라우저에서만 — 레이아웃 없는 테스트 환경은 건너뜀)
    const target = document.querySelector(st.target);
    if (target && step < 2) {
      try {
        const r0 = target.getBoundingClientRect();
        if (r0 && (r0.width > 0 || r0.height > 0)) {
          const vh0 = window.innerHeight || 844;
          if (r0.top < 70 || r0.bottom > vh0 - 120) {
            if (typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'center', behavior: 'auto' });
          }
        }
      } catch (e) {}
    }
    tutLayout();
    setTimeout(tutLayout, 80);
    setTimeout(tutLayout, 320);
  }

  function tutLayout() {
    const root = document.getElementById('tutorial-root');
    if (!root) return;
    const steps = tutSteps();
    const step = State.tutStep;
    if (step < 0 || step >= steps.length) return;
    const st = steps[step];
    const vw = window.innerWidth || document.documentElement.clientWidth || 390;
    const vh = window.innerHeight || document.documentElement.clientHeight || 844;
    let r = null;
    const target = document.querySelector(st.target);
    if (target) { try { r = target.getBoundingClientRect(); } catch (e) { r = null; } }
    if (!r || (r.width === 0 && r.height === 0)) {
      r = { top: vh * 0.26, left: 20, right: vw - 20, bottom: vh * 0.42, width: vw - 40, height: vh * 0.16 };
    }
    const pad = 8;
    const top = Math.max(0, Math.round(r.top - pad));
    const left = Math.max(0, Math.round(r.left - pad));
    const right = Math.min(vw, Math.round(r.right + pad));
    const bottom = Math.min(vh, Math.round(r.bottom + pad));
    const w = Math.max(0, right - left), hgt = Math.max(0, bottom - top);
    const spot = root.querySelector('.tut-spot');
    if (spot) {
      spot.style.top = top + 'px'; spot.style.left = left + 'px';
      spot.style.width = w + 'px'; spot.style.height = hgt + 'px';
    }
    const bTopEl = root.querySelector('.tut-block-top');
    const bBotEl = root.querySelector('.tut-block-bottom');
    const bLeftEl = root.querySelector('.tut-block-left');
    const bRightEl = root.querySelector('.tut-block-right');
    if (bTopEl) { bTopEl.style.top = '0px'; bTopEl.style.left = '0px'; bTopEl.style.width = vw + 'px'; bTopEl.style.height = top + 'px'; }
    if (bBotEl) { bBotEl.style.top = bottom + 'px'; bBotEl.style.left = '0px'; bBotEl.style.width = vw + 'px'; bBotEl.style.height = Math.max(0, vh - bottom) + 'px'; }
    if (bLeftEl) { bLeftEl.style.top = top + 'px'; bLeftEl.style.left = '0px'; bLeftEl.style.width = left + 'px'; bLeftEl.style.height = hgt + 'px'; }
    if (bRightEl) { bRightEl.style.top = top + 'px'; bRightEl.style.left = right + 'px'; bRightEl.style.width = Math.max(0, vw - right) + 'px'; bRightEl.style.height = hgt + 'px'; }

    const bubble = root.querySelector('.tut-bubble');
    if (!bubble) return;
    const bw = Math.min(340, vw - 24);
    bubble.style.width = bw + 'px';
    let bLeft = Math.round((left + right) / 2 - bw / 2);
    bLeft = Math.max(12, Math.min(bLeft, vw - bw - 12));
    bubble.style.left = bLeft + 'px';
    const bh = bubble.offsetHeight || 224;
    let bTop;
    if (vh - bottom >= bh + 18) { bTop = bottom + 12; bubble.classList.remove('above'); bubble.classList.add('below'); }
    else if (top >= bh + 18) { bTop = top - bh - 12; bubble.classList.add('above'); bubble.classList.remove('below'); }
    else { bTop = Math.max(12, Math.min(vh - bh - 12, Math.round(vh * 0.5 - bh / 2))); bubble.classList.remove('above'); bubble.classList.remove('below'); }
    bubble.style.top = bTop + 'px';
  }

  // ======================================================================
  // Banned screen
  // ======================================================================
  function showBanned(message) {
    if (State.banned) return;
    State.banned = true;
    stopChatPoll();
    closeAllSheets();
    clear(document.getElementById('confirm-root'));
    if (!document.getElementById('banned-screen')) {
      const scr = h('div', { id: 'banned-screen', class: 'banned-screen' });
      const box = h('div', { class: 'sys banned-box' });
      box.append(h('div', { class: 'sys-tag', text: '[ SYSTEM ]' }));
      box.append(h('div', { class: 'banned-title', text: '추방 통고' }));
      box.append(h('div', { class: 'banned-text', text: message || '아카데미에서 추방된 계정입니다.' }));
      box.append(h('div', { class: 'banned-sub', text: '이 계정은 갓생 아카데미에 접근할 수 없습니다. 운영국에 문의하세요.' }));
      scr.append(box);
      document.body.append(scr);
    }
    document.querySelectorAll('.view').forEach(function (v) { clear(v); v.hidden = true; });
    const tb = document.getElementById('tabbar');
    if (tb) tb.hidden = true;
    renderTopStatus();
  }

  // ======================================================================
  // Boot
  // ======================================================================
  function boot() {
    if (!State.cfg) State.cfg = FALLBACK_CONFIG;
    const init = (window.initialData && typeof window.initialData === 'object') ? window.initialData : null;
    if (init && init.config && Array.isArray(init.config.grades)) {
      State.cfg = init.config;
      State.plaza = Array.isArray(init.plaza) ? init.plaza : [];
      State.world = init.world || null;
    }
    initChrome();
    applyWide();
    window.addEventListener('resize', applyWide);
    if (State.tab === 'admin') State.tab = 'status';
    renderAll();
    loadMe().catch(function () {});
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && State.meData && !State.banned) {
        refreshMe().catch(function () {});
        if (State.tab === 'plaza') refreshPlaza();
        if (State.tab === 'chat' && State.activeChat) {
          const ac = State.activeChat;
          api('GET', 'api/messages?peer=' + ac.peer.id + '&after=' + ac.lastId).then(function (res) {
            if (res.ok && res.messages && res.messages.length && State.activeChat === ac) {
              for (let i = 0; i < res.messages.length; i++) ac.messages.push(res.messages[i]);
              ac.lastId = res.messages[res.messages.length - 1].id;
              refreshThreadMessages();
            }
          });
        }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
