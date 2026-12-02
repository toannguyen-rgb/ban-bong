# Bạn đồng hành cho bé — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Web app một trang cho iPad: nhân vật "Bông" (gấu con SVG) nói tiếng Việt, chơi phiên ~5 phút với bé 2 tuổi rồi đi ngủ và khóa.

**Architecture:** `app/index.html` (giao diện + SVG nhân vật + CSS), `app/activities.js` (dữ liệu trò chơi + hàm thuần xây phiên, chạy được cả trong Node để test), `app/app.js` (máy trạng thái: ngủ → chơi → hết giờ; giọng nói; góc bố mẹ).

**Tech Stack:** HTML/CSS/JS thuần, Web Speech API (vi-VN), localStorage, `node --test` cho logic thuần.

**Spec:** `docs/2026-12-02-ban-dong-hanh-design.md`

## Global Constraints
- Không chữ cho bé trên màn chơi; vùng chạm ≥ 120px.
- Không link ngoài, không video, không điểm số.
- Phiên mặc định 5 phút; giữ góc trên phải 3 giây để vào góc bố mẹ / mở khóa.
- Không có giọng vi-VN → vẫn chạy (hiện bong bóng hình, không treo).

## Review Focus
1. iPad không có giọng tiếng Việt → app vẫn tiến hoạt động theo hẹn giờ, không kẹt chờ `onend`.
2. Bé chạm liên tục, dồn dập → không chồng câu nói, không nhảy cóc hoạt động.
3. Tải lại trang giữa lúc khóa → vẫn khóa đến khi bố mẹ mở (lưu `lockedUntilParent`).
4. localStorage bị chặn (chế độ riêng tư) → dùng mặc định, không lỗi.
5. Tên con rỗng → nhân vật gọi "con".

---

### Task 1: Dữ liệu trò chơi và hàm xây phiên
**Files:** Create `app/activities.js`, Test `tests/activities.test.js`
**Produces:** `ACTIVITIES: Array<{id, kind, steps: Array<{say: string, emoji?: string, action?: 'wave'|'jump'|'clap'}>}>`; `buildSession(rng: () => number, count = 5): Activity[]` (không lặp, đa dạng kind); `personalize(text: string, name: string): string` thay `{ten}`, rỗng → "con".
- [ ] Test: `buildSession` trả đúng 5 phần tử, id không trùng, ≥3 kind khác nhau; `personalize('Chào {ten}', '')` === 'Chào con'.
- [ ] Chạy `node --test tests/` → FAIL, implement, → PASS.

### Task 2: Giao diện, nhân vật, máy trạng thái
**Files:** Create `app/index.html`, `app/app.js`
**Consumes:** Task 1.
- [ ] Màn ngủ (chạm để đánh thức, mở âm thanh) → chơi các hoạt động (mỗi bước nói + emoji to + nhân vật cử động; chạm nhân vật để sang bước sau, hoặc tự sang sau tối đa 12 giây) → hết giờ: chào ngủ, màn tối, khóa.
- [ ] `speak(text): Promise` resolve khi `onend` hoặc sau timeout ước theo độ dài câu (Review Focus 1,2).
- [ ] Góc bố mẹ: giữ 3s góc phải trên → form tên + phút; lưu localStorage trong try/catch.

### Task 3: Kiểm tra trên trình duyệt
- [ ] Mở trong browser pane, chạy hết một phiên rút gọn (1 phút), kiểm tra khóa, tải lại, góc bố mẹ, không lỗi console.
