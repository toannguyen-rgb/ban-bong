// Dữ liệu trò chơi cho bé ~2 tuổi. {ten} = tên bé.
// action: cử động của nhân vật — 'wave' | 'jump' | 'clap' | 'nod'
(function (root) {
  const ACTIVITIES = [
    // Con vật & tiếng kêu
    { id: 'meo', kind: 'animal', steps: [
      { say: '{ten} ơi, nhìn này! Đây là con mèo.', emoji: '🐱' },
      { say: 'Con mèo kêu thế nào nhỉ? Meo meo! Meo meo!', emoji: '🐱', action: 'nod' },
      { say: '{ten} kêu meo meo cùng Bông nào!', emoji: '🐱', action: 'jump' } ] },
    { id: 'cho', kind: 'animal', steps: [
      { say: 'Ai đây? Con chó!', emoji: '🐶' },
      { say: 'Con chó kêu gâu gâu! Gâu gâu!', emoji: '🐶', action: 'nod' },
      { say: '{ten} kêu gâu gâu thật to nào!', emoji: '🐶', action: 'jump' } ] },
    { id: 'vit', kind: 'animal', steps: [
      { say: 'Con vịt đi lạch bạch, lạch bạch.', emoji: '🦆' },
      { say: 'Con vịt kêu cạp cạp! Cạp cạp!', emoji: '🦆', action: 'nod' },
      { say: '{ten} đứng dậy đi lạch bạch như con vịt nào!', emoji: '🦆', action: 'jump' } ] },
    { id: 'bo', kind: 'animal', steps: [
      { say: 'Đây là con bò. Con bò to quá!', emoji: '🐮' },
      { say: 'Con bò kêu ò ò! Ò ò!', emoji: '🐮', action: 'nod' } ] },
    { id: 'ga', kind: 'animal', steps: [
      { say: 'Con gà trống gáy ò ó o!', emoji: '🐓', action: 'jump' },
      { say: '{ten} gáy ò ó o cùng Bông nào!', emoji: '🐓', action: 'nod' } ] },

    // Bộ phận cơ thể
    { id: 'mui', kind: 'body', steps: [
      { say: 'Mũi của Bông đây này. Mũi của {ten} đâu?', emoji: '👃' },
      { say: '{ten} chạm vào mũi nào! Giỏi quá!', emoji: '👃', action: 'clap' } ] },
    { id: 'tai', kind: 'body', steps: [
      { say: 'Tai đâu, tai đâu? {ten} chỉ tai cho Bông xem nào!', emoji: '👂' },
      { say: 'Đúng rồi! Tai để nghe đấy.', emoji: '👂', action: 'clap' } ] },
    { id: 'tay', kind: 'body', steps: [
      { say: '{ten} giơ hai tay lên cao, cao, cao!', emoji: '🙌', action: 'wave' },
      { say: 'Bây giờ vẫy vẫy tay chào Bông nào!', emoji: '👋', action: 'wave' } ] },
    { id: 'bung', kind: 'body', steps: [
      { say: 'Bụng của {ten} đâu? Xoa xoa bụng nào!', emoji: '🙂' },
      { say: 'Giỏi quá! Bông cũng xoa bụng đây.', emoji: '🙂', action: 'clap' } ] },

    // Màu sắc ngoài đời
    { id: 'do', kind: 'color', steps: [
      { say: 'Đây là màu đỏ. Đỏ như quả táo!', emoji: '🍎', color: '#e53935' },
      { say: '{ten} đi tìm một thứ màu đỏ quanh nhà, mang lại cho Bông xem nhé!', emoji: '🔍', color: '#e53935', wait: 20 },
      { say: 'Giỏi quá! Cảm ơn {ten}!', emoji: '⭐', action: 'clap' } ] },
    { id: 'vang', kind: 'color', steps: [
      { say: 'Đây là màu vàng. Vàng như ông mặt trời!', emoji: '🌞', color: '#fdd835' },
      { say: '{ten} tìm xem trong nhà có gì màu vàng không nào?', emoji: '🔍', color: '#fdd835', wait: 20 },
      { say: 'Tuyệt vời!', emoji: '⭐', action: 'clap' } ] },
    { id: 'xanh', kind: 'color', steps: [
      { say: 'Đây là màu xanh lá. Xanh như chiếc lá!', emoji: '🍃', color: '#43a047' },
      { say: '{ten} chỉ cho Bông một thứ màu xanh nào!', emoji: '🔍', color: '#43a047', wait: 20 },
      { say: 'Giỏi lắm!', emoji: '⭐', action: 'clap' } ] },

    // Vận động
    { id: 'voitay', kind: 'move', steps: [
      { say: 'Mình cùng vỗ tay nào! Bốp, bốp, bốp!', emoji: '👏', action: 'clap' },
      { say: 'Vỗ thật to nào! Bốp bốp bốp!', emoji: '👏', action: 'clap' } ] },
    { id: 'dam', kind: 'move', steps: [
      { say: '{ten} đứng dậy, dậm chân thình thịch nào!', emoji: '🦶', action: 'jump' },
      { say: 'Thình thịch, thình thịch! Giỏi quá!', emoji: '🦶', action: 'jump' } ] },
    { id: 'xoay', kind: 'move', steps: [
      { say: '{ten} xoay một vòng như Bông nào!', emoji: '🌀', action: 'jump' },
      { say: 'Xoay chầm chậm thôi nhé. Giỏi quá!', emoji: '🌀', action: 'wave' } ] },

    // Đếm
    { id: 'dem-tao', kind: 'count', steps: [
      { say: 'Mình cùng đếm nhé. Một quả táo.', emoji: '🍎' },
      { say: 'Hai quả táo.', emoji: '🍎🍎' },
      { say: 'Ba quả táo! Một, hai, ba!', emoji: '🍎🍎🍎', action: 'clap' } ] },
    { id: 'dem-tay', kind: 'count', steps: [
      { say: '{ten} vỗ tay ba cái nhé. Một!', emoji: '👏' },
      { say: 'Hai!', emoji: '👏👏' },
      { say: 'Ba! Giỏi quá!', emoji: '👏👏👏', action: 'jump' } ] },

    // Thói quen tốt
    { id: 'nuoc', kind: 'habit', steps: [
      { say: 'Bông khát nước quá. {ten} có khát không?', emoji: '💧' },
      { say: '{ten} nhờ bố mẹ cho uống một ngụm nước nhé!', emoji: '🥤', wait: 15 } ] },
    { id: 'rua-tay', kind: 'habit', steps: [
      { say: 'Trước khi ăn, mình phải rửa tay.', emoji: '🧼' },
      { say: 'Xoa xoa, xoa xoa. Tay sạch rồi!', emoji: '🙌', action: 'wave' } ] },
    { id: 'om', kind: 'habit', steps: [
      { say: '{ten} ơi, đi ôm bố mẹ một cái thật chặt nào!', emoji: '🤗', wait: 15 },
      { say: 'Bông yêu {ten} lắm!', emoji: '❤️', action: 'jump' } ] },
  ];

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Lấy luân phiên theo loại để phiên luôn đa dạng.
  function buildSession(rng = Math.random, count = 5) {
    const byKind = {};
    for (const a of shuffle(ACTIVITIES, rng)) (byKind[a.kind] = byKind[a.kind] || []).push(a);
    const kinds = shuffle(Object.keys(byKind), rng);
    const out = [];
    while (out.length < count && kinds.some(k => byKind[k].length)) {
      for (const k of kinds) {
        if (out.length >= count) break;
        const next = byKind[k].shift();
        if (next) out.push(next);
      }
    }
    return out;
  }

  function personalize(text, name) {
    const n = (name || '').trim() || 'con';
    return text.split('{ten}').join(n);
  }

  const api = { ACTIVITIES, buildSession, personalize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Activities = api;
})(typeof window !== 'undefined' ? window : globalThis);
