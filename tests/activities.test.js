const test = require('node:test');
const assert = require('node:assert');
const { ACTIVITIES, buildSession, personalize } = require('../app/activities.js');

function seeded(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

test('buildSession trả 5 trò không trùng, đa dạng', () => {
  for (let s = 1; s < 50; s++) {
    const sess = buildSession(seeded(s), 5);
    assert.strictEqual(sess.length, 5);
    assert.strictEqual(new Set(sess.map(a => a.id)).size, 5);
    assert.ok(new Set(sess.map(a => a.kind)).size >= 3);
  }
});

test('mọi trò đều có bước nói', () => {
  assert.ok(ACTIVITIES.length >= 10);
  for (const a of ACTIVITIES) {
    assert.ok(a.steps.length > 0);
    for (const st of a.steps) assert.ok(typeof st.say === 'string' && st.say.length > 0);
  }
});

test('personalize', () => {
  assert.strictEqual(personalize('Chào {ten}', ''), 'Chào con');
  assert.strictEqual(personalize('Chào {ten}', '  '), 'Chào con');
  assert.strictEqual(personalize('Chào {ten}, {ten} ơi', 'Na'), 'Chào Na, Na ơi');
});
