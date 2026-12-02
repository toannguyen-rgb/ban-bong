(function () {
  const { buildSession, personalize } = window.Activities;
  const $ = (id) => document.getElementById(id);
  const bear = $('bear'), card = $('card'), tapHint = $('tapHint');

  // ---------- lưu trữ (an toàn khi localStorage bị chặn) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('bong.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('bong.' + k, JSON.stringify(v)); } catch {} },
  };
  const settings = () => ({ name: store.get('name', ''), minutes: store.get('minutes', 5) });
  const today = () => new Date().toISOString().slice(0, 10);
  function addPlayed(ms) {
    const log = store.get('log', {});
    log[today()] = (log[today()] || 0) + ms;
    store.set('log', log);
  }

  // ---------- giọng nói ----------
  let voice = null;
  function pickVoice() {
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    voice = vs.find(v => /^vi/i.test(v.lang)) || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  // Resolve khi đọc xong, hoặc sau thời gian ước lượng (không bao giờ kẹt).
  function speak(text) {
    return new Promise((resolve) => {
      const est = Math.max(2200, text.length * 95) + 1200;
      let done = false;
      const finish = () => { if (done) return; done = true; bear.classList.remove('talking'); resolve(); };
      bear.classList.add('talking');
      setTimeout(finish, est);
      if (!window.speechSynthesis) return; // trình duyệt không hỗ trợ: chỉ hoạt hình
      if (!voice) pickVoice(); // iPad thường nạp danh sách giọng muộn
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        // Không có đối tượng giọng vẫn đọc: để máy tự chọn giọng tiếng Việt mặc định.
        if (voice) u.voice = voice;
        u.lang = voice ? voice.lang : 'vi-VN';
        u.rate = 0.85; u.pitch = 1.25;
        u.onend = finish; u.onerror = finish;
        speechSynthesis.speak(u);
      } catch { /* bỏ qua, hẹn giờ sẽ kết thúc */ }
    });
  }

  // ---------- hiệu ứng ----------
  function act(name) {
    if (!name) return;
    const target = bear;
    target.classList.remove('wave', 'clap', 'jump', 'nod', 'giggle');
    void target.getBoundingClientRect();
    target.classList.add(name);
    setTimeout(() => target.classList.remove(name), 2600);
  }
  function showCard(step) {
    if (!step || !step.emoji) { card.classList.add('hidden'); return; }
    card.textContent = step.emoji;
    card.style.borderColor = step.color || 'transparent';
    card.style.background = step.color ? step.color + '22' : '#fff';
    card.classList.remove('hidden', 'pop');
    void card.offsetWidth;
    card.classList.add('pop');
  }

  // ---------- chờ bé chạm hoặc hết giờ ----------
  let tapResolver = null;
  function waitTapOr(seconds) {
    return new Promise((resolve) => {
      const t = setTimeout(() => { tapResolver = null; resolve(); }, seconds * 1000);
      tapResolver = () => { clearTimeout(t); tapResolver = null; resolve(); };
    });
  }
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // ---------- trạng thái ----------
  let state = 'asleep'; // asleep | playing | locked
  let runId = 0;

  function setAsleep() {
    state = 'asleep';
    document.body.classList.remove('night');
    bear.classList.add('asleep');
    card.classList.add('hidden');
    tapHint.classList.remove('hidden');
  }
  function setLocked() {
    state = 'locked';
    store.set('locked', true);
    document.body.classList.add('night');
    bear.classList.add('asleep');
    card.classList.add('hidden');
    tapHint.classList.add('hidden');
  }

  async function play() {
    const my = ++runId;
    const alive = () => my === runId && state === 'playing';
    state = 'playing';
    tapHint.classList.add('hidden');
    bear.classList.remove('asleep');
    const { name, minutes } = settings();
    const say = (t) => speak(personalize(t, name));
    const started = Date.now();
    const endAt = started + minutes * 60 * 1000;

    act('jump');
    await say('Oáp! Bông dậy rồi! Chào {ten}!');
    if (!alive()) return;
    act('wave');
    await say('Hôm nay mình cùng chơi nhé!');

    let queue = [];
    while (alive() && Date.now() < endAt) {
      if (!queue.length) queue = buildSession(Math.random, 5);
      const activity = queue.shift();
      for (const step of activity.steps) {
        if (!alive()) return;
        showCard(step);
        act(step.action);
        await say(step.say);
        if (!alive()) return;
        await waitTapOr(step.wait || 5);
      }
      if (!alive()) return;
      await sleep(600);
    }
    if (!alive()) return;

    card.classList.add('hidden');
    act('wave');
    await say('Bông buồn ngủ rồi. {ten} đi chơi với bố mẹ nhé!');
    if (!alive()) return;
    await say('Tạm biệt {ten}! Hẹn gặp lại!');
    addPlayed(Date.now() - started);
    if (my === runId) setLocked();
  }

  // ---------- chạm ----------
  let lastTap = 0;
  function onKidTap(e) {
    e.preventDefault();
    const now = Date.now();
    if (now - lastTap < 400) return; // chạm dồn dập
    lastTap = now;
    if (state === 'asleep') { unlockAudio(); play(); return; }
    if (state !== 'playing') return;
    if (bear.classList.contains('talking')) { act('giggle'); return; }
    if (tapResolver) tapResolver();
  }
  bear.addEventListener('pointerdown', onKidTap);
  card.addEventListener('pointerdown', onKidTap);
  $('stage').addEventListener('pointerdown', (e) => { if (e.target.id === 'stage') onKidTap(e); });

  // iOS cần một lần đọc trong cử chỉ chạm để mở âm thanh.
  let audioUnlocked = false;
  function unlockAudio() {
    if (audioUnlocked || !window.speechSynthesis) return;
    audioUnlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {}
  }

  // ---------- góc bố mẹ: giữ 3 giây ----------
  const corner = $('parentCorner'), ring = corner.querySelector('.ring');
  let holdTimer = null, holdStart = 0, raf = 0;
  function holdTick() {
    const p = Math.min(100, (Date.now() - holdStart) / 30);
    ring.style.setProperty('--p', p + '%');
    if (p < 100) raf = requestAnimationFrame(holdTick);
  }
  function cancelHold() {
    clearTimeout(holdTimer); cancelAnimationFrame(raf);
    ring.style.setProperty('--p', '0%');
  }
  corner.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();
    holdStart = Date.now(); holdTick();
    holdTimer = setTimeout(() => { cancelHold(); openParent(); }, 3000);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => corner.addEventListener(ev, cancelHold));

  function openParent() {
    // tạm dừng trò chơi
    runId++;
    if (window.speechSynthesis) speechSynthesis.cancel();
    bear.classList.remove('talking');
    const s = settings();
    $('childName').value = s.name;
    $('minutes').value = String(s.minutes);
    const mins = Math.round((store.get('log', {})[today()] || 0) / 60000);
    $('todayStat').textContent = `Hôm nay con đã chơi khoảng ${mins} phút.`;
    showVoiceNote();
    $('parent').classList.remove('hidden');
  }
  function showVoiceNote(extra) {
    pickVoice();
    const n = window.speechSynthesis ? speechSynthesis.getVoices().length : 0;
    $('voiceNote').textContent = (voice
      ? `Giọng đọc: ${voice.name} (máy có ${n} giọng).`
      : `Chưa thấy giọng tiếng Việt (máy có ${n} giọng). Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng Linh.`)
      + (extra ? ' ' + extra : '');
  }
  // Nút thử tiếng: đọc một câu và báo kết quả, để bố mẹ biết lỗi nằm ở đâu.
  // (kiểm tra tồn tại: iPad có thể còn giữ index.html cũ trong bộ nhớ đệm)
  if ($('testVoice')) $('testVoice').addEventListener('click', () => {
    if (!window.speechSynthesis) { showVoiceNote('Trình duyệt này không hỗ trợ đọc.'); return; }
    pickVoice();
    let started = false;
    const u = new SpeechSynthesisUtterance('Xin chào, Bông đây!');
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'vi-VN';
    u.onstart = () => { started = true; showVoiceNote('Đang đọc… Nếu vẫn không nghe thấy: tắt chế độ Im lặng và tăng âm lượng.'); };
    u.onerror = (e) => showVoiceNote('Lỗi đọc: ' + (e.error || 'không rõ') + '.');
    try { speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { showVoiceNote('Lỗi: ' + e.message); }
    setTimeout(() => { if (!started) showVoiceNote('Máy chưa bắt đầu đọc. Thử tắt hẳn app rồi mở lại.'); }, 3000);
  });
  function closeParent() {
    $('parent').classList.add('hidden');
    if (store.get('locked', false)) setLocked(); else setAsleep();
  }
  $('closeParent').addEventListener('click', closeParent);
  $('parentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    store.set('name', $('childName').value.trim());
    store.set('minutes', Number($('minutes').value) || 5);
    store.set('locked', false);
    closeParent();
  });

  // chặn cuộn/zoom bằng cử chỉ trên iPad
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchmove', (e) => { if (!e.target.closest('#parent')) e.preventDefault(); }, { passive: false });

  // ---------- khởi động ----------
  if (store.get('locked', false)) setLocked(); else setAsleep();
})();
