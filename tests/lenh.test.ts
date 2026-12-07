// Nhập hành động bằng chữ (src/core/lenh.ts): hiểu câu thành việc, rồi làm lần lượt.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import type { RunState } from '../src/core/state.ts';
import { hieuLenh, lamViec } from '../src/core/lenh.ts';
import { nvId } from '../src/core/truyen.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ITEMS } from '../src/data/items.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
/** Đã biết đường mọi nơi (để thử đi xa). */
const gameAt = (place: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'lenh1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    for (const p of W.def.places) run.map[p.id] = 'den';
    setup?.(run);
  });
  return g;
};
const hieu = (g: Game, s: string) => hieuLenh(s, g.run!, W);
/** Như người chơi: gặp trận hay chuyện trên đường thì xong việc ấy (thắng / chọn đầu) rồi gõ lại lệnh, tới khi làm hết. */
const lamHet = (g: Game, s: string): string[] => {
  const out: string[] = [];
  for (let k = 0; k < 8; k++) {
    out.push(...lamViec(g, hieu(g, s).viec));
    const run = g.run!;
    if (run.battle) { run.battle.end = 'thang'; g.battle({ do: 'dong' }); }
    else if (run.active) g.choose(0);
    else break;
  }
  return out;
};

test('hiểu câu: đi tới nơi (kể cả tên học viện, tông môn), tìm người rồi làm quen, gõ không dấu cũng hiểu', () => {
  const g = gameAt('thon20');
  const a = hieu(g, 'Đi đến Nặc Đinh học viện');
  assert.equal(a.viec.length, 1);
  assert.equal(a.viec[0].lenh, 'di');
  assert.equal(a.viec[0].doi?.id, 'tong19');
  const b = hieu(g, 'Tìm Tiểu Vũ và làm quen');
  assert.deepEqual(b.viec.map((v) => [v.lenh, v.doi?.id]), [['tim', nvId('tieu_vu')], ['lam_quen', nvId('tieu_vu')]]);
  const c = hieu(g, 'di den nac dinh thanh roi tu luyen 2 nam');
  assert.deepEqual(c.viec.map((v) => v.lenh), ['di', 'tu_luyen']);
  assert.equal(c.viec[1].so, 2);
  assert.equal(hieu(g, 'tĩnh dưỡng 3 tháng').viec[0].so, 0.25);
  assert.equal(hieu(g, 'săn hồn thú vừa vòng').viec[0].vua, true);
  assert.equal(hieu(g, 'Đường Tam').viec[0].lenh, 'tim', 'chỉ gõ tên người là đi tìm');
  const d = hieu(g, 'Mình muốn ghé học viện ở Nặc Đinh xin vào học, xong thì ngồi thiền chừng ba năm');
  assert.deepEqual(d.viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['nhap_hoc', 'tong19', undefined], ['tu_luyen', undefined, 3]]);
  const k = hieu(g, 'hát một bài thật hay');
  assert.equal(k.viec.length, 0);
  assert.equal(k.khong.length, 1);
});

test('làm việc: tìm Tiểu Vũ ở Nặc Đinh (đi tới nơi), làm quen; dừng khi việc không làm được', () => {
  const g = gameAt('thon20', (run) => { run.year = 1000.3; });
  const tv = g.run!.npcs[nvId('tieu_vu')];
  assert.notEqual(tv.place, g.run!.place);
  const out = lamViec(g, hieu(g, 'Tìm Tiểu Vũ và làm quen').viec);
  assert.equal(g.run!.place, tv.place, out.join(' | '));
  assert.ok(g.run!.npcs[nvId('tieu_vu')].known, out.join(' | '));
  // Việc lỗi thì dừng, không làm việc sau.
  const y = g.run!.year;
  const loi = lamViec(g, hieu(g, 'hấp thu hồn hoàn rồi tu luyện 1 năm').viec);
  assert.ok(loi.some((l) => l.includes('không được')));
  assert.equal(g.run!.year, y, 'không tu luyện sau việc lỗi');
});

test('lệnh ghi làm bằng được (user 2026-12-07): chưa biết đường thì hỏi đường mà đi, tới nơi rồi làm tiếp; nút bản đồ vẫn theo luật khám phá', () => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'lenh2', name: 'Thử', gender: 'nam' }, (run) => { run.place = 'thon20'; run.year = 1000.3; });
  const tv = g.run!.npcs[nvId('tieu_vu')];
  assert.ok(g.run!.map[tv.place] !== 'den', 'chưa từng tới chỗ Tiểu Vũ');
  const out = lamHet(g, 'Tìm Tiểu Vũ và làm quen');
  assert.ok(out.some((l) => l.includes('hỏi đường')), out.join(' | '));
  assert.equal(g.run!.place, tv.place, out.join(' | '));
  assert.equal(g.run!.map[tv.place], 'den', 'đi qua rồi thì biết');
  assert.ok(g.run!.npcs[nvId('tieu_vu')].known, out.join(' | '));
  // Đích chưa từng nghe nói tới cũng đi được bằng lệnh; nút đi (travel thường) thì vẫn chặn.
  const xa = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  xa.newRun({ seed: 'lenh2', name: 'Thử', gender: 'nam' }, (run) => { run.place = 'thon20'; });
  const dich = W.def.places.find((p) => p.name === 'Sử Lai Khắc Học Viện')!.id;
  assert.equal(xa.run!.map[dich], undefined);
  assert.equal(xa.travel(dich), false);
  assert.match(xa.message!, /Chưa biết/);
  const y = xa.run!.year;
  const di = lamHet(xa, 'Đi đến Sử Lai Khắc học viện');
  assert.equal(xa.run!.place, dich, di.join(' | '));
  assert.ok(xa.run!.year > y, 'đi đường mất thời gian');
});

test('làm việc: tĩnh dưỡng theo số năm gõ; đi tới nơi đang đứng thì báo', () => {
  const g = gameAt('thon20');
  const y = g.run!.year;
  lamViec(g, hieu(g, 'tĩnh dưỡng 2 năm').viec);
  assert.ok(Math.abs(g.run!.year - y - 2) < 1e-6);
  const out = lamViec(g, hieu(g, `đi đến ${W.place('thon20').name}`).viec);
  assert.ok(out[0].includes('Đang ở'));
});
