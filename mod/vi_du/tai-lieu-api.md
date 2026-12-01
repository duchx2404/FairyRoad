# Làm mod cho Vạn Kiếp Tu Tiên

Mod chạy trong trang game (web hoặc app) và đi qua một cửa: `window.tuTien`. Không cần tải lại hay vá file `assets/index-[hash].js` nữa: tên hàm, tên lệnh đi qua cửa này không bị nén khi build nên giữ nguyên giữa các bản.

Mới bắt đầu: đọc [huong-dan.md](huong-dan.md) (làm mod đầu tiên từng bước). File này là bảng tra cứu.

Thiết kế đầy đủ (cả phần chưa làm): gdd 60.

## Bản này có gì (`apiVersion` 1)

| Thứ | Dùng để |
|---|---|
| `tuTien.game` | mọi lệnh và view HUD đang dùng (`travelTo`, `datManh`, `shopBuy`, `newRun`, `chuanBiDotPha`…) |
| `tuTien.state()`, `tuTien.subscribe(fn)` | đọc trạng thái (`run`, `meta`), theo dõi mỗi lần đổi |
| `tuTien.content` | nội dung game đã dựng (vật phẩm, địch, sự kiện…), chỉ đọc |
| `tuTien.map` | bản đồ |
| `tuTien.pixi` | PixiJS của game (`new tuTien.pixi.Graphics()`…), để vẽ vào lớp `mapLayer` |
| `tuTien.core['<module>'].<hàm>` | cả lõi game, theo tên trong mã nguồn, **kể cả hàm / hằng không export** ([Mở rộng](#mở-rộng-ngoài-bảng)) |
| `tuTien.hud` | store giao diện của HUD: panel, hộp đang mở, camera, cài đặt hiển thị ([Mở rộng](#mở-rộng-ngoài-bảng)) |
| `tuTien.game.readCtx()` | `ctx` dựng trên bản sao kiếp đang chơi, để gọi hàm lõi cần `ctx`; `readCtx({ live: true })` chạy thử giống kiếp thật hơn ([Quy ước](#quy-ước)) |
| `tuTien.ui.toast(text)`, `ui.confirm` | dòng báo ngắn cuối màn hình, hộp xác nhận kiểu game |
| `mod.ui.addPanel`, `addDock`, `addSlot` | khung, ô nổi, chỗ cắm trong HUD ([dưới](#giao-diện)) |
| `ui.gamePanel(tên, mở?)` | mở / đóng panel của game (túi đồ, nhật ký…) ([dưới](#giao-diện)) |
| `ui.kit` | bộ component kiểu game: nút, ô chọn, tab, hộp, ô vật… ([dưới](#bộ-component-uikit)) |
| `tuTien.register(info)`, `tuTien.mods` | khai mod, xem mod đang chạy |
| `tuTien.apiVersion`, `tuTien.gameVersion` | phiên bản cửa mở / game |
| `tuTien.on(sự kiện, fn)` | nghe việc trong game, báo sau khi hành động đã ghi ([dưới](#sự-kiện)) |
| `mod.addAction`, `tuTien.game.modAction` | hành động riêng của mod, ghi được `modData` trong save ([dưới](#hành-động-và-moddata)) |
| `mod.setBalance` | đổi hằng cân bằng, pha `boot` ([dưới](#cân-bằng)) |
| `mod.modify` | đổi kết quả công thức (sát thương, tỉ lệ đột phá, giá…), pha `boot` ([dưới](#móc-đổi-luật)) |
| `mod.addEffect`, `addCondition`, `addTickHook`, `addFinishHook` | hiệu ứng / điều kiện mới, việc chạy mỗi nhịp thế giới / khi sự kiện kết thúc, pha `boot` |
| `h.addItemVariant`, `h.removeItemVariant`, `mod.addItemGainHook`, `tuTien.itemBase` | món biến thể (roll phẩm chất / affix riêng, mỗi roll một vật có id riêng) và móc đổi món ngay lúc nhận ([dưới](#món-biến-thể-và-móc-nhận-vật)) |
| `mod.addContent`, `ModInfo.overrides` | thêm vật phẩm, sự kiện, địch… / thay cả mục gốc, pha `boot` ([dưới](#nội-dung)) |
| `mod.patchContent` | sửa vài trường của mục đã có, nối thêm vào mảng (`$append`), pha `boot` ([dưới](#sửa-dữ-liệu-gốc)) |
| `mod.original(id)` | bản sao mục gốc (trước mọi mod), đọc được từ pha `boot` |
| `tuTien.pvp.openRoom`, `mod.pvp.openRoom` | đưa người chơi thẳng vào phòng chờ Tỉ thí bằng kênh mạng của mod ([dưới](#tỉ-thí-qua-mod)) |
| `mod.addTranslation`, `mod.addUiStrings` | bản dịch nội dung / chữ giao diện cho một ngôn ngữ, pha `boot` ([dưới](#bản-dịch-mod-ngôn-ngữ)) |
| `mod.setMap`, `ui.mapStyle` | bản đồ riêng của mod (thư mục tile + dữ liệu, tuyến thuyền), ấn / màu / nhãn cho loại nơi mới, pha `boot` ([dưới](#bản-đồ-riêng)) |
| `mod.addLanguage` | khai ngôn ngữ mới ngoài vi / zh / en (tên, ngôn ngữ dự phòng, font, tên địa danh), pha `boot` ([dưới](#ngôn-ngữ-mới-khối-language)) |
| `tuTien.assets.set` | ảnh cho vật / địch / tranh / chiêu / chân dung ([dưới](#ảnh)) |
| `tuTien.yaml` | lấy YAML của mục gốc làm mẫu, gõ trong console ([dưới](#lấy-mẫu-nội-dung-gốc)) |

Gói nhiều file (`mod.yaml`, `content/*.yaml`, `img/`, không cần JS): xem [Gói mod](#gói-mod). Cài, bật / tắt, thứ tự, tùy chọn: **Cấu hình → Mods** trong game.

`window.game`, `window.map` vẫn còn, là bí danh của `tuTien.game`, `tuTien.map`.

## Gói mod

Gói là một thư mục (nén `.zip` để cài) như mod các game khác. Mẫu đầy đủ: app/mods/example/ (bản build phát `/mod/template.zip`, kèm `tu-tien.d.ts` và `balance.md`).

```
vi_du/
  mod.yaml            id, name, version, api_version, author, description, homepage, requires, conflicts,
                      overrides, patch, balance, options, script, language, map
  main.js             tùy: JS (boot / ready); import được file khác trong gói khi đã cài trong game
  content/**.yaml     tùy: nội dung mới / thay (như addContent); content/patch/*.yaml cùng dạng khóa patch:
  img/vat|dich|man|chieu/<tên>.webp   tùy: icon vật item.<tên>, ảnh địch enemy.<tên>, tranh cảnh, icon chiêu (webp / png ≤ 1 MB)
  ui/**               tùy: css, ảnh giao diện của mod, dùng ở /mods/<id>/ui/…
```

- Không có `main.js` vẫn làm đủ thêm nội dung, sửa dữ liệu, cân bằng, ảnh. Có `main.js` thì trong đó đẩy mục cùng `id` vào `window.tuTienMods` (như userscript): game gộp `boot` / `ready` của nó với phần dữ liệu của `mod.yaml`.
- `options`: `bool` / `choice` / `number` (`min`, `max`, `step`), đọc ở `mod.options`. `files` theo giá trị: file chỉ nạp khi người chơi chọn giá trị đó.
- `requires`: mod phải bật và đứng trước; `conflicts`: bật cùng thì mod này không nạp.
- Cài: một file `.js` lẻ cũng là gói (chỉ có `main.js`). Gói cài trong game nằm trong IndexedDB của trình duyệt, chạy cả điện thoại / offline; file trong gói phục vụ ở `/mods/<id>/…` qua service worker (lần mở đầu chưa có service worker thì game tự tải lại một lần; dev server không có, chỉ `main.js` nạp được).
- App: đặt thư mục / `.zip` vào `<dữ liệu app>/mods/` (mới thấy thì tắt, bật ở màn Mods).
- Khởi động cùng mod mà hỏng thì lần sau game tự chạy không mod. `?nomods` trên địa chỉ (app: `--no-mods`) cũng vậy.

## Mod mẫu (userscript)

```js
// ==UserScript==
// @name         Mod mẫu
// @match        https://van-kiep-tu-tien.vuhaiquan2k1.workers.dev/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(window.tuTienMods ??= []).push({
  id: 'mod_mau',            // chữ thường, số, gạch dưới; không trùng mod khác
  name: 'Mod mẫu',
  version: '1.0.0',
  author: 'Tên bạn',
  apiVersion: 1,
  boot(tt, mod) {
    // Tùy: móc, cân bằng, hành động (chạy trước khi game dựng nội dung)
  },
  ready(tt, mod) {
    const s = tt.state();
    mod.log('Đang ở', s.run?.viTri);
    tt.subscribe((s, prev) => {
      if (s.run && prev.run && s.run.nhanVat.canhGioi !== prev.run.nhanVat.canhGioi) tt.ui.toast('Lên cảnh giới mới!');
    });
    // Gọi hàm lõi cần ctx: dùng readCtx (bản sao, không đụng kiếp thật)
    const ctx = tt.game.readCtx();
    if (ctx) mod.log('Thọ nguyên tối đa', tt.core['character/character'].thoNguyenToiDa(ctx.run.nhanVat));
  },
});
```

- Đẩy vào hàng đợi `window.tuTienMods` lúc nào cũng được: game chạy `ready` khi đã khởi động xong (đẩy sau đó thì chạy ngay). Không phải chờ, không phải dò `window.game`.
- Pha `boot` chạy sau khi tải nội dung, **trước** khi game dựng nội dung và kiếp: `tuTien.game`, `content`, `state` chưa có; móc, cân bằng, hiệu ứng, điều kiện chỉ đăng ký được lúc này. Userscript có `boot` phải `@run-at document-start`; nạp trễ thì game báo "nạp trễ" và chỉ chạy `ready`.
- Lỗi trong `ready` không làm sập game: console ghi lỗi, cuối màn hình báo "Mod … gặp lỗi khi khởi động".
- Viết kiểu cũ (nghe `window` event `tutien:ready`, rồi gọi `tuTien.register`) vẫn chạy.

## Quy ước

- **Ghi trạng thái chỉ bằng lệnh `tuTien.game.*`.** Lệnh đi qua `Game.act`: chạy trên bản sao, tự lưu, hoàn tác khi lỗi, chống tải lại để đổi may rủi. Sửa thẳng object trong `state()` / `content` thì không bảo đảm gì: state bất biến, lần bấm sau đè mất, có thể hỏng save.
- Hàm lõi gọi trên `readCtx()` là chạy trên bản sao: tính thử thoải mái, không lọt vào kiếp thật. Mỗi lần gọi `readCtx()` sao một lần cả kiếp (`structuredClone`), nên tính nhiều thứ thì dùng chung một `ctx`; muốn thử nhiều nhánh thì mỗi nhánh một `readCtx()`.
- `readCtx()` mặc định bật `readOnly`, khác kiếp thật ở ba chỗ khi thời gian trôi: không tạo cao nhân cố định chưa gặp (`character/nhan_vat`), không tính bù đời NPC (`character/npc_life`), không xét thế lực diệt vong (`world/faction`). Chạy thử dài (dò nhiều tháng, đột phá) thì dùng `readCtx({ live: true })`: tắt `readOnly`, chạy như kiếp thật, vẫn là bản sao.
- Đột phá thử: `core['progress/dot_pha'].xungKich(ctx, lựa_chọn)` trả `{ result, grade?, disturbed, choice }` (`result`: `thanh_cong` / `that_bai` / `chet` / `tam_ma` / `chan`). Gặp `tam_ma` thì gọi `resolveBreakthrough(ctx, choice, 'thang' | 'thua' | 'chay')` trên từng bản sao để xem từng nhánh; `breakthroughGrade(ctx, lựa_chọn)` cho phẩm sẽ ra nếu thành (cùng công thức với game). Ba hàm này thuộc `core`, không cam kết như `game`.
- Hằng cân bằng khai `export let` (vd. `core['balance/encounter'].HUNTS_PER_SLOT`) có thể đổi theo độ khó: đọc lúc cần, đừng chép ra biến lúc nạp mod.
- Cài đặt, cache của mod để `localStorage` khóa `mod:<id>:…`.
- Không có hộp cát: mod chạy như mã của game. Chỉ cài mod của người tin tưởng.

## Sự kiện

`tuTien.on(tên, fn)` trả hàm hủy. Báo **sau khi** hành động đã ghi, payload là bản sao; muốn ghi thì gọi lệnh / `modAction`. Hành động bị hoàn tác (lỗi, "chưa làm được") thì không báo.

| Sự kiện | Payload |
|---|---|
| `runStart` | `{ origin, constitution }` (xuất thân, thể chất) |
| `lifeEnd` | `{ realm, stage, cause, years }` |
| `timePass` | `{ years, year }` |
| `travel` | `{ from, to, years }` |
| `gateEnter` | `{ slot, via }` (vào màn hình nơi thu lệ phí vào: thành lớn, kinh đô, đại tông, tông môn, gdd 104; `via`: `realm` đủ cảnh giới / `pass` lệnh bài / `fee` lệ phí lượt này / `member` người nhà) |
| `cultivationGain` | `{ source: 'be_quan' \| 'su_kien', amount }` |
| `itemGained` | `{ id, count, source }` (vào túi, gồm lấy từ kho; `id` là id sau khi móc `addItemGainHook` đổi; `source`: `loot` / `encounter` / `shop` / `auction` / `craft` / `harvest` / `storage` / `mod` / `other`, xem [Món biến thể](#món-biến-thể-và-móc-nhận-vật)) |
| `itemLost` | `{ id, count }` (rời túi, gồm cất kho, bán) |
| `itemUsed` | `{ id, count }` (người chơi dùng vật từ túi: đan, phù, bí phương…; mỗi lần một cái) |
| `encounterStart` / `encounterEnd` | `{ id, slot }` / `{ id }` |
| `choiceMade` | `{ encounter, index, success? }` |
| `combatStart` / `combatEnd` | `{ enemies, rank? }` / `{ result: 'win' \| 'lose' \| 'flee', enemies }` |
| `afterSkill` | `{ round, attacker: { ma, ten }, skill: { id, ten, kind }, targets: { ma, damage, heal, shield, killed }[] }` (sau mỗi lần ra chiêu trong trận đánh tay, kể cả chiêu hợp kích tự phát; số là chênh khí huyết / thuẫn trước-sau; một lượt người chơi phát cả chuỗi chiêu của mọi đơn vị trong lượt, đúng thứ tự; tốc chiến không phát) |
| `breakthrough` | `{ realm, success, grade? }` |
| `craft` | `{ recipe?, result, profession, kind }` (`kind`: `batch` mẻ thật, `exam` mẻ khảo hạch, `trial` mẻ ảo của sự kiện nghề; `recipe` chỉ có ở `batch`) |
| `professionPromoted` | `{ profession, rank }` (qua khảo hạch, `rank` là bậc nghề mới) |
| `sectRankChange` | `{ sect, rank }` |
| `sectVerdict` | `{ sect, level, mode, guilt }` |
| `sectMerit` | `{ sect, level }` |
| `npcRealmUp` / `npcDied` | `{ npc, realm }` |
| `npcBond` | `{ a, b, kind: 'friend' | 'foe' | 'consort' }` (hai NPC kết quan hệ; kiếp Thế giới sống) |
| `npcDuel` | `{ winner, loser, died }` (hai NPC thù giao thủ, `died`: bên thua chết; kiếp Thế giới sống) |
| `rivalClaim` | `{ npc, outcome: 'win' | 'lose' | 'fled' | 'buy' | 'share' | 'yield' | 'outrun' }` (cảnh tranh cơ duyên có kết cục; kiếp Thế giới sống) |
| `worldEvent` | `{ id, slot }` (thế cục bắt đầu) |
| `notice` | `{ text, kind }` (dòng nhật ký kiếp mới) |
| `pvpEnded` | `{ role, result: 'win' \| 'lose' \| 'draw' \| 'cancel', reason?, byMod? }` (phiên Tỉ thí xong, theo góc nhìn mình; `cancel`: rời, mất kết nối, khác phiên bản; `byMod`: mod mở phòng bằng `mod.pvp`) |

Listener ném lỗi thì mod bị tạm tắt (xem [Lỗi](#lỗi)).

## Tỉ thí qua mod

Mod tự lo tìm người, mời và chuyển dữ liệu (ví dụ WebSocket qua máy chủ của mod), rồi đưa hai người vào phòng chờ Tỉ thí gốc; từ đó phòng, luật, trận, giao diện như phòng dán mã.

```js
// Hai máy, mỗi máy gọi một lần, khác vai: một bên 'host' (đặt luật, chạy trận), bên kia 'guest'
const room = await tuTien.pvp.openRoom({
  role: 'host',
  transport: {
    send: (text) => ws.send(text),                   // chuỗi, phải tới bên kia đúng thứ tự, không mất
    onMessage: (cb) => { ws.onmessage = (e) => cb(e.data); },
    onClose: (cb) => { ws.onclose = cb; },           // bên kia rời / đứt mạng thì gọi cb
    close: () => ws.close(),                         // game gọi khi rời phòng / xong phiên
  },
});
room.status; // 'room' | 'fighting' | 'ended' | 'cancelled'
room.leave();
tuTien.on('pvpEnded', ({ result }) => { /* báo máy chủ của mod */ });
```

- Game gọi `onMessage` / `onClose` ngay khi mở phòng; tin tới trước lúc đó mod tự giữ rồi giao sau.
- Từ chối (Promise lỗi, `message` nói lý do) khi: chưa có kiếp, đang trong trận, có mod đổi luật đang bật (Tỉ thí khóa), đã có phòng Tỉ thí đang mở. Mod nên báo lại bên kia.
- Hai bên phải cùng bản game, cùng nội dung; lệch thì phòng tự hủy như phòng dán mã (`pvpEnded` với `cancel`).
- `send` của mod ném lỗi thì game coi như đứt kết nối.
- Dùng `mod.pvp.openRoom` (thay `tuTien.pvp`) để `pvpEnded.byMod` ghi id mod của mình.

## Hành động và `modData`

```js
boot(tt, mod) {
  mod.addAction('dem_buoc', (ctx, args, h) => {
    h.setData((h.data() ?? 0) + 1);   // run.modData.<mod_id>
    return 'khong_tick';              // không tốn thời gian: bỏ tick thế giới
  });
},
ready(tt) {
  tt.game.modAction('mod_mau', 'dem_buoc', { tuy: 'gì cũng được' });
},
```

- Hành động chạy trong giao dịch như lệnh gốc: sửa `ctx.run` như hiệu ứng, gọi được hàm lõi (`core['kernel/effects'].applyEffects`…). Lỗi thì hoàn tác cả hành động. Muốn báo người chơi "chưa làm được" mà không tính là lỗi mod: `throw new tt.core['kernel/context'].LoiNguoiChoi('lý do')`.
- Chưa mở màn chờ (trận, tiệm) từ hành động mod; muốn đánh thì mở một encounter có trận bằng `h.openEncounter` ([dưới](#mở-trận-bằng-encounter-hopenencounter)).
- `h.data()` / `h.setData(v)`: `run.modData[mod_id]` (theo kiếp); `h.metaData()` / `h.setMetaData(v)`: `meta.modData[mod_id]` (xuyên kiếp). Giá trị JSON, trần **256 KB** mỗi mod (quá 64 KB thì nhật ký mod cảnh báo); quá trần là lỗi. Gỡ mod thì dữ liệu vẫn nằm trong save, cài lại là còn.
- Chỉ ghi thứ phải đi cùng kiếp (bộ đếm, tiến độ cơ chế của mod). Cài đặt, cache, nhật ký dài để `localStorage` khóa `mod:<id>:…`: save càng lớn thì mỗi lần bấm càng chậm.
- `h.random()`: số ngẫu nhiên từ luồng riêng của mod trong kiếp (tải lại save không đổi kết quả); dùng thay `Math.random()` trong hành động, hiệu ứng, tick.
- `addAction` gọi được cả ở `ready` (mod chỉ có `ready` vẫn có hành động riêng).

## NPC

Mod tạo được người thật và giữ họ làm việc riêng cho mình. Cả hai chỉ ghi được trong giao dịch (`addAction`, hiệu ứng, tick, finish).

```js
boot(tt, mod) {
  mod.addAction('thue_ho_ve', (ctx, args, h) => {
    // realm 0 … cảnh giới cao nhất; place là id địa danh có thật; name và template (khuôn npc) tùy
    const id = h.createNpc({ realm: 2, gender: 'nam', place: ctx.run.viTri, name: 'Lạc Sơn' });
    h.reserveNpc(id, { label: 'Giữ cửa', until: ctx.run.nam + 5 }); // until: năm hết hạn, bỏ trống thì tới khi releaseNpc
    h.setData({ ho_ve: id });
  });
  mod.addAction('tha_ho_ve', (ctx, args, h) => h.releaseNpc(h.data().ho_ve));
},
ready(tt, mod) {
  mod.ui.addSlot('npcCard', { id: 'viec', title: 'Việc', mount(el, tt, npcId) {
    const n = tt.state().run.npc[npcId];
    const nut = tt.ui.kit.button({ text: 'Thuê giữ cửa', onClick: () => tt.game.modAction('mod_mau', 'thue_ho_ve', {}) });
    el.append(n?.modJob ? `Đang lo việc: ${n.modJob.label}` : nut);
  } });
}
```

- `h.createNpc(opts)`: bọc `taoNpc`; tuổi theo cảnh giới (chừa mép thọ), `home = que = noiGap = place`, danh phận quen biết, hiện ngay ở Nhân mạch; ghi `n.byMod`. NPC sống theo luật thường (thọ, đột phá, chết, đi xa). Tham số sai thì ném lỗi. Mỗi mod tối đa **30** NPC còn sống (người chết không tính).
- `h.reserveNpc(id, { label, until? })`: lưu `n.modJob = { mod, label, until? }` (`label` ≤ 24 ký tự). Từ chối (ném lỗi) khi người đã chết, đang đồng hành, đang thám hiểm, hoặc đang bị mod khác giữ. `h.releaseNpc(id)` chỉ gỡ cờ của chính mod; NPC chết thì cờ tự xóa. Mod nào cũng đọc được `n.modJob` qua `state()`.
- Khi cờ còn hiệu lực (chưa quá `until`, mod đang nạp, không bị tắt vì lỗi), game coi người đó là bận ở chỗ giao việc: mời đồng hành / mời tới, cứu viện và hộ pháp, đội thám hiểm bí cảnh, thu đồ đệ, mời làm khách khanh, mời vào tông, giao chức trong tông / nhà, nhờ vả. HUD ghi "Đang lo việc: <label>". Gặp, trò chuyện, tặng quà, song tu và đời tự sống của NPC không bị chặn. Gỡ / tắt mod thì cờ nằm im trong save, cài lại là còn.

## Cân bằng

```js
boot(tt, mod) {
  mod.setBalance({ 'difficulty.DIFFICULTY.enemyHealth': 1.3, 'combat.REALM_JUMP': 1.8, 'combat.ENEMY_BASE_STAT.2': 120 });
},
```

Danh sách mọi khóa kèm giá trị hiện tại và ghi chú: [balance.md](balance.md) (bản JSON: `/mod/balance.json` của mỗi bản build). Khóa sai hoặc sai kiểu thì cả phần cân bằng của mod bị bỏ, báo cuối màn hình. Hai mod cùng khóa: mod nạp sau thắng. Hằng dẫn xuất từ hằng khác không tự tính lại: đổi cả hai.

## Nội dung

```js
(window.tuTienMods ??= []).push({
  id: 'hoa_son', name: 'Hoa Sơn', version: '1.0.0',
  overrides: ['item.thiet_kiem'],               // thay cả mục gốc thì phải khai
  boot(tt, mod) {
    mod.addContent({
      'items/kiem.yaml': [
        { id: 'item.hoa_son_kiem_go', ten: 'Kiếm Gỗ Hoa Sơn', loai: 'vu_khi', gia: 30 /* …như YAML gốc */ },
        { id: 'item.thiet_kiem', ten: 'Thiết Kiếm', /* bản thay cả mục */ },
      ],
      'encounters/hoa_son.yaml': [{ id: 'ev.hoa_son_bai_su', /* … */ }],
    });
  },
});
```

- Khóa là đường dẫn như trong `app/content/` (`items/…`, `encounters/…`), giá trị là danh sách mục cùng hình YAML gốc đã parse. Cách viết từng loại: xem YAML gốc trong `app/content/` và app/content/README.md.
- Id **mới** phải dạng `<tiền tố>.<mod_id>_<tên>` (`item.hoa_son_kiem_go`). Không thêm mới được `quoc.`, `toc.` (gắn bản đồ), chỉ thay.
- Trùng id đã có (gốc hoặc mod nạp trước) mà không khai `overrides`: lỗi. Hai mod cùng thay một id: mod nạp sau thắng.
- Cờ, biến mod đặt nên mang `<mod_id>_`.
- Nội dung lỗi (sai luật id, validator báo lỗi) thì **bỏ cả phần nội dung của mod**, mod vẫn chạy phần khác; lỗi ghi vào nhật ký mod và console. Kết quả kiểm lưu theo bộ mod + bản game, lần sau không kiểm lại.
- Save ghi bộ mod có nội dung (`run.mods`). Mở save mà mod đã gỡ / tắt / nội dung hỏng: game hỏi trước khi vào; vào tiếp thì chụp save cũ rồi bỏ vật, sự kiện, người… của mod khỏi kiếp. Mod đổi bản cũng dọn id bản mới không còn. Tiến trình xuyên kiếp (Bảo lục, mở khóa…) giữ nguyên.

## Lấy mẫu nội dung gốc

Mỗi loại mục (vật, địch, chiêu, sự kiện, đơn phương, NPC…) một dạng; cách nhanh nhất là chép mục gốc gần giống rồi sửa. Gõ trong console (F12) khi game đã vào:

| Lệnh | Trả |
|---|---|
| `tuTien.yaml(id)` | YAML của mục (mảng một phần tử, dán thẳng vào file `content/`), dòng đầu `# file: …` là file gốc. Mục bị mod sửa thì là bản sau gộp, có dòng `# đã sửa bởi mod`; `tuTien.yaml(id, { original: true })` cho bản gốc. Sai id thì in id gần đúng |
| `tuTien.yaml.copy(id)` | chép vào clipboard. Gõ trong console trình duyệt hay chặn: dùng `copy(tuTien.yaml(id))` của DevTools |
| `tuTien.yaml.find(chữ, tiền tố?)` | `{ id, ten, file }[]` khớp id hoặc tên, có dấu hay không dấu; tiền tố lọc loại (`'item.'`, `'ev.'`), tối đa 50 |
| `tuTien.yaml.list(tiền tố)` | mọi id của một loại |
| `tuTien.yaml.save(tiền tố)` | tải về `<loại>.yaml` chứa mọi mục của loại đó, chia theo file gốc |

Tiền tố id theo loại: `item.` vật phẩm, `enemy.` địch, `chieu.` chiêu của địch, `ev.` sự kiện, `chain.` chuỗi sự kiện, `dp.` đơn phương luyện chế, `npc.` khuôn nhân vật, `noi.` loại nơi chốn, `loot.` bảng rơi, `origin.` xuất thân, `the_chat.` thể chất, `thanh_tuu.` thành tựu, `mo_khoa.` mở khóa Bến Vong Xuyên. Comment trong YAML gốc không còn; nhớ đổi `id` sang id của mod.

## Sửa dữ liệu gốc

```js
mod.patchContent({
  'item.thiet_kiem': { gia: 50 },
  'enemy.cuong_thi': { canh_gioi: 3, chieu: ['chieu.cuong_thi_vo'] },   // mảng thay hẳn
  'ev.kiem_mo_ven_song': { choices: { 0: { cost: { linh_thach: 20 } } } }, // khóa số: sửa phần tử đó
  'item.dan_hoi_khi': { tag: null },                                   // null: xóa trường
  'ev.dau_gia_hoi': { dau_gia: { lo: { $append: [{ /* lô mới */ }] } } }, // $append: nối vào cuối mảng
});
```

Chạy sau khi mọi mod đã thêm / thay, theo thứ tự nạp. Id không có thì bỏ dòng đó (cảnh báo). Không cần `overrides`.

- **Thêm vào danh sách có sẵn thì dùng `$append`**, đừng chép cả mảng: chép thì mod khác cùng thêm sẽ bị đè, và bản game sau thêm mục mới cũng bị bản chép cũ che. `$append` đi chung được với khóa số (`{ 0: {...}, $append: [...] }`, chỉ số tính trên mảng trước khi nối). Hai mod cùng `$append` thì giữ cả hai.
- Hai mod cùng sửa một chỗ (cùng trường, chỗ này nằm trong chỗ kia, cùng thay một id, cùng khóa cân bằng): mod nạp sau thắng, màn Mods hiện khối "Mod đè nhau".
- Cần danh sách gốc để tự tính: `mod.original('ev.dau_gia_hoi')` (bản sao, trước mọi mod), gọi được từ `boot`.
- **Sửa / thêm hàng loạt chỉ số bằng bảng tính**: tải bảng ở màn Mods ("Tải bảng dữ liệu"), sửa trong Excel / Google Sheets, đặt CSV vào `content/bang/`. Xem [bang.md](bang.md).

## Bản dịch (mod ngôn ngữ)

Mod chỉ gồm chữ, không đổi luật: không khóa Tỉ thí, không vào dấu mod của save (mở save không cần mod ngôn ngữ).

- Gói `mod.yaml`: đặt file ở `i18n/<lang>/<đường dẫn như file nội dung gốc>.yaml` (`i18n/en/items/dan_duoc/hoi_khi_dan.yaml`), mã ngôn ngữ `vi` / `zh` / `en`, hoặc mã mới do mod khai (mục "Ngôn ngữ mới" dưới).
- Mod viết bằng JS: `mod.addTranslation('en', { 'items/dan_duoc/hoi_khi_dan.yaml': { ... } })`.
- Mỗi file là map `id` → { đường field → chữ dịch }; đường field chấm dấu, số là vị trí trong mảng:

```yaml
ev.bq_rung_hoi_am:
  ten: Breath on the Nape
  choices.0.text: Leave seclusion and fight
  choices.1.failure.0.log: …
```

- Chỉ ghi đè chữ đã có; id hay đường field không còn trong nội dung gốc (kể cả mục của mod khác) thì bị bỏ qua và báo ở nhật ký mod. Thiếu bản dịch thì hiện tiếng Việt.
- Chỉ có hiệu lực khi người chơi chọn đúng ngôn ngữ ở Cấu hình → tab Chung → Ngôn ngữ (dòng này chỉ hiện khi có bản dịch chính thức hoặc mod ngôn ngữ đang bật; đổi thì tải lại trang). Khi thử có thể thêm `?lang=zh` (hay `?lang=ru` của mod) vào địa chỉ. Thứ tự: nội dung gốc, gộp nội dung mod, bản dịch chính thức (của ngôn ngữ dự phòng, xem dưới), mod ngôn ngữ (nạp sau thắng). Dịch được cả mục do mod khác thêm.
- **Chữ giao diện** (từ điển cho `t()`): `mod.addUiStrings('en', { 'Phải trị trước': 'Treat first', 'Còn {n} năm': '{n} years left' })`, hoặc file phẳng `i18n/<lang>/_ui.yaml` trong gói. Khóa là câu tiếng Việt đúng như trong game, chỗ chen biến giữ `{tên}`. Gần như mọi chữ giao diện đã qua `t()`; câu thiếu giữ tiếng Việt (hoặc ngôn ngữ dự phòng).
- Chưa dịch được chữ do engine tự ghép (log, lý do khóa…): chờ docs/ky-thuat/to-chuc-code.md §4.3.

### Ngôn ngữ mới (khối `language`)

Ngoài `vi` / `zh` / `en`, mod khai được ngôn ngữ mới (tiếng Nga, phồn thể…) trong `mod.yaml`:

```yaml
language:
  code: ru              # 2–3 chữ thường, tùy "-Vùng": ru, zh-Hant, pt-BR (trùng thư mục i18n/<code>/)
  name: Русский         # tên tự gọi, hiện ở ô chọn ngôn ngữ
  fallback: en          # vi | zh | en: câu mod chưa dịch lấy từ bản chính thức này; mặc định vi
  htmlLang: ru          # tùy, mặc định = code: <html lang> (trình duyệt chọn font, ngắt dòng)
  nameJoiner: ' '       # tùy: ghép họ + tên NPC, tên thế lực sinh ra; '' kiểu Hán, ' ' kiểu Tây; mặc định theo fallback
  textScale: 1          # tùy, 0.8–1.3: nhân cỡ chữ giao diện (tiếng Trung chính thức là 1.1)
  font:                 # tùy: font thêm cho chữ game thiếu nét (woff2 / woff / ttf / otf trong gói)
    family: PT Serif
    files:
      - { file: ui/fonts/PTSerif-Regular.woff2, weight: 400 }
      - { file: ui/fonts/PTSerif-Bold.woff2, weight: 700 }
      - { file: ui/fonts/PTSerif-Italic.woff2, weight: 400, style: italic }
  placeNames: i18n/ru/_places.json   # tùy: tên địa danh bản đồ, dạng { dia_danh: {id: tên}, quoc_gia: {id: tên} }, tùy thêm ten_han
```

- Mod viết bằng JS: `mod.addLanguage({ code: 'ru', name: 'Русский', fallback: 'en', … })` ở pha `boot`, cùng trường; riêng `font.files[].url` là địa chỉ (`data:`, `blob:`, `https:`, `/mods/<id>/…`) và `placeNames` là object.
- **Ngôn ngữ dự phòng**: mod tiếng Nga có `fallback: en` thì câu chưa dịch (nội dung lẫn giao diện) hiện tiếng Anh chính thức, tên bản đồ lấy bản tiếng Anh rồi đè `placeNames`. `fallback: vi` thì câu thiếu hiện tiếng Việt.
- Game đã kèm Noto Serif cho chữ Nga (Cyrillic) và Hy Lạp: tiếng Nga không cần font riêng. `htmlLang` bắt đầu `zh` mà không kèm font thì game tự nạp font chữ Hán.
- `code` là `vi` / `zh` / `en` thì khối `language` bị bỏ (cảnh báo ở màn Mods), bản dịch vẫn ghép. Hai mod khai cùng mã: mod nạp trước thắng (tên, fallback, font…), chữ dịch của cả hai vẫn ghép (sau thắng).
- Khối sai (mã sai dạng, `name` rỗng, `fallback` lạ, `textScale` ngoài 0.8–1.3, file font / `placeNames` không có hoặc sai kiểu): khối bị bỏ, mod vẫn nạp, lời báo ở màn Mods.
- Người chơi đang chọn ngôn ngữ của mod mà mod bị gỡ / tắt: game về ngôn ngữ đoán theo trình duyệt, màn Mods ghi một dòng.
- Mod ngôn ngữ vẫn chỉ là chữ: không đổi luật, không khóa Tỉ thí, không vào dấu mod của save.

### Bộ dịch ("Tải bộ dịch" ở màn Mods)

Nút **Tải bộ dịch** cạnh "Tải bảng dữ liệu": chọn mã ngôn ngữ (mod ngôn ngữ đang bật, hoặc gõ mã mới) và bản tham chiếu (`en` / `zh` / `vi`), bấm Tải ra `lang_<mã>.zip` dựng từ nội dung đang chạy (gốc + mod đang bật), đúng khung gói mod:

```
mod.yaml                       chỉ khi mã chưa có mod: id lang_<mã>, khối language (name = mã, fallback = bản tham chiếu)
i18n/<mã>/_ui.yaml             mọi câu giao diện: câu Việt → chữ
i18n/<mã>/<đường file>.yaml    mọi mục có chữ: id → { đường field → chữ }
i18n/<mã>/_places.json         tên địa danh bản đồ
README.txt                     cách dịch + số câu (tiếng Anh và tiếng Việt)
```

- Chữ điền sẵn: mod đang bật đã dịch câu đó thì là chữ của mod; chưa thì chữ bản tham chiếu (không có thì chữ Việt) và dòng `# TODO` ngay trên. Field nội dung có chú thích `# vi: <chữ Việt>` khi chữ điền sẵn không phải tiếng Việt, để đối chiếu gốc.
- Field cần dịch: chuỗi có chữ Việt có dấu, cộng field mà bản dịch chính thức (bất kỳ ngôn ngữ) có; bỏ `id`, `requires`, `dieu_kien`, `neu`, `khi`. Bảng tên người / chữ ghép tên thế lực (`bang_ten.*`, `the_luc.ten_hoi.*`, `the_luc.ten_tong.*`) xuất cả mảng theo vị trí.
- Dịch xong: đặt `language.name`, nén thư mục (mod.yaml ở ngoài cùng), Cài mod; hoặc "Mở thư mục đang làm" để thử ngay. Giữ nguyên `{biến}`, thẻ RichText, xuống dòng.
- **Game ra bản mới**: bật mod của mình, tải lại bộ dịch với mã của mình → nhận bản đã gộp chữ cũ, câu mới có `# TODO`; chữ không còn khớp nội dung (id / field mất) bị bỏ và liệt kê trong README.txt.
- Chi tiết mod ngôn ngữ ở màn Mods hiện tiến độ "Đã dịch n/tổng câu (pct%)" (giao diện + nội dung, cùng cách đếm).

## Ảnh

```js
tt.assets.set('item', 'item.hoa_son_kiem_go', 'https://…/kiem.webp');
```

Loại: `item` (id vật), `enemy` (id địch), `scene` (tranh lớn các màn: `dot-pha`, `luyen-dan`…), `skill` (hình chiêu: `dang.<dạng>`, id vật / chiêu), `portrait` (chân dung: `toc.lang`, `tu_si.kiem`, `familiar.<khuôn>.<dạng>`). `url` là `data:`, `blob:`, `https:`, `/mods/<id>/…` hoặc ảnh của game `/img/…` (dùng lại icon gốc, khỏi chép file vào gói). Thay được ảnh gốc cùng id; mod sau thắng.

**Lấy ảnh** (để mod dựng giao diện riêng): `tt.assets.get(kind, id)` trả URL đã qua bảng mod rồi tới ảnh gốc, không có ảnh thì `undefined`. Dùng được cả 5 loại ở trên; `enemy` cần pha `ready` (đọc nội dung đã nạp), `portrait` theo khóa chân dung. Mặt NPC ở màn Nhân mạch: `tt.assets.npcFace(id, 'nam' | 'nu', tuổi, danhPhan?)` (`danhPhan` `dao_lu` / `su_phu` ưu tiên ảnh riêng). Trả URL chứ không tải ảnh, gắn thẳng vào `<img src>`.

```js
const src = tt.assets.get('item', 'item.hoa_son_kiem_go');
const face = tt.assets.npcFace(npc.id, 'nu', 25);
```

Vẽ ảnh hợp nét game (phong cách, cỡ, nền trong suốt, prompt mẫu): [anh.md](anh.md).

## Giao diện

Mod tự vẽ DOM vào `el`; HUD lo khung, tiêu đề, đóng / mở. `mount(el, tt)` trả hàm dọn (tùy). Ném lỗi thì chỗ đó hiện "Mod lỗi", HUD chạy tiếp, nhật ký mod ghi lại.

```js
ready(tt, mod) {
  // Khung: mở từ nút nổi "Mod" (góc dưới phải) hoặc dòng của mod ở màn Mods; mod.ui.openPanel('bang') mở bằng code
  mod.ui.addPanel({ id: 'bang', title: 'Trợ Lý', mount(el, tt) {
    el.innerHTML = '<button>Đi Thanh Khê</button>';
    el.querySelector('button').onclick = () => tt.game.travelTo('…');
  } });
  // Ô dock: nằm trong nút nổi "Mod", người chơi ghim được ra ngoài. Ô gập hiện tiêu đề + setValue
  const o = mod.ui.addDock({ id: 'linh_thach', title: 'Linh thạch', mount(el, tt) {
    const ve = () => (el.textContent = tt.state().run?.nhanVat.linhThach ?? '-');
    ve();
    return tt.subscribe(ve); // hàm hủy = hàm dọn
  } });
  tt.subscribe((s) => o.setValue(String(s.run?.nhanVat.linhThach ?? '')));
  // Chỗ cắm sẵn
  mod.ui.addSlot('itemTooltip', { id: 'gia', mount: (el, tt, itemId) => (el.textContent = `id ${itemId}`) });
  mod.ui.addSlot('characterTab', { id: 'thong_ke', title: 'Thống kê', mount: (el) => (el.textContent = '…') });
  mod.ui.addSlot('placeInfo', { id: 'ghi', title: 'Ghi chú', mount: (el) => (el.textContent = '…') });
  mod.ui.addSlot('npcCard', { id: 'viec', title: 'Việc', mount: (el, tt, npcId) => (el.textContent = `người ${npcId}`) });
  mod.ui.addSlot('combatTop', { id: 'tong_quan', mount: (el, tt) => (el.textContent = `Hiệp ${tt.state().run?.tran?.hiep}`) });
  mod.ui.addSlot('combatUnit', { id: 'nhan', mount: (el, tt, unitMa) => (el.textContent = unitMa) });
  mod.ui.addSlot('mapLayer', { id: 'mach', mount(layer, tt) { /* Pixi Container, tọa độ thế giới */ tt.map.requestRender(); } });
}
```

| Chỗ cắm | Ở đâu | Ghi chú |
|---|---|---|
| `characterTab` | tab màn Nhân vật, sau vạch | từ 3 mod gom thành một tab "Mod" có ô chọn |
| `itemTooltip` | cuối tooltip / thẻ vật | `mount(el, tt, itemId)`; tối đa 3 mod, còn lại "+n mod" |
| `placeInfo` | cuối khung nơi chốn | mỗi mod một dòng gập; `title` tùy |
| `npcCard` | cuối thẻ chi tiết người ở Nhân mạch và thẻ người trong "Người ở đây" | `mount(el, tt, npcId)`; mount lại khi đổi người; mỗi mod một khối có nhãn (`title` tùy) |
| `combatTop` | đầu thân trận, trên dải lượt | `mount(el, tt)`; trận đổi từng lượt nên mod tự vẽ lại khi nghe `afterSkill` hoặc đọc `tt.state().run.tran`; điện thoại màn ngang thấp gói một hàng, tràn thì cuộn ngang |
| `combatUnit` | cuối thẻ từng đơn vị trên sân khấu trận | `mount(el, tt, unitMa)` (`'ta'` là người chơi); mã đổi thì dọn rồi mount lại |
| `combatActions` | hàng nút đáy trận, trước nút Nhật ký | `mount(el, tt)`; vẽ nút bằng `ui.kit`, bấm thì `game.modAction` |
| `characterStats` | cuối khối "Chỉ số" của Bảng nhân vật | `mount(el, tt)` |
| `mapLayer` | lớp Pixi trên bản đồ | `mount(layer, tt)`; vẽ xong gọi `tt.map.requestRender()` |

- `tuTien.ui.addPanel / addDock / addSlot` chỉ gọi được trong `boot` / `ready` (game cần biết mod nào gọi); gọi sau đó (trong `setTimeout`, listener…) thì dùng `mod.ui`.
- `ui.confirm({ title, text, ok })` trả `Promise<boolean>`; hộp ghi nhỏ "<tên mod> hỏi". Lệnh `tt.game.*` không tự hỏi xác nhận, nên mod tự động hóa gọi thẳng lệnh là được (không cần bấm nút của HUD).
- Thanh công cụ không có chỗ cho mod: khung mở từ nút nổi "Mod", hoặc mod tự mở. `addPanel({ …, fab: false })` thì khung không vào nút nổi, mod đặt nút mở ở chỗ cắm của mình (`mod.ui.openPanel(id)`). Mod không có khung / ô dock nào dùng nút nổi thì nút không hiện; người chơi cũng tắt được nút ở màn Mods.
- Panel của game: `mod.ui.gamePanel(tên, mở?)` mở (`true`) / đóng (`false`) rồi trả panel đang mở hay không; bỏ `mở` thì chỉ đọc. Tên: `character` (Nhân vật, gồm túi đồ), `log` (nhật ký), `world` (thế cục), `relations` (nhân mạch), `familiar` (ngự linh), `map`, `legend` (chú giải), `mapNotes`. Đừng bấm hộ nút DOM của HUD: class / nhãn đổi theo bản. Gọi từ pha `ready`.

Biến CSS của HUD (dùng `var(--…)` để hợp giao diện):

| Biến | Nghĩa |
|---|---|
| `--giay` | nền giấy |
| `--nen-hud` | nền khung HUD (giấy hơi trong) |
| `--muc`, `--muc-nhat` | chữ chính, chữ phụ |
| `--chu-do` | son đỏ (nhấn, nút chính) |
| `--vien-hud`, `--vien-muc`, `--vien-trong` | viền nhạt, viền đậm, vạch kẻ |
| `--vang-kim`, `--ngoc-luc`, `--cam-do`, `--hong-dao`, `--xam-nhat` | màu phụ (cảnh báo, tốt, đổi luật…) |
| `--co-chu` | hệ số cỡ chữ người chơi chọn (`calc(13px * var(--co-chu, 1))`) |

Lớp có sẵn: `hud-phu` (chữ phụ), `chu-do`, `nut-chinh` / `nut-phu` / `nut-nho` (nút).

### Bộ component (`ui.kit`)

Dựng giao diện đúng kiểu game bằng hàm JS thuần, không cần React: mỗi hàm trả một `HTMLElement`, mod tự `append` vào chỗ của mình. Bên trong là component thật của HUD, nên game đổi kiểu thì mod đổi theo. Nên dùng kit thay cho `<select>`, checkbox của trình duyệt hay chèn DOM vào HUD (lớp HUD đổi theo bản).

```js
mount(el, tt) {
  const kit = tt.ui.kit; // hoặc mod.ui.kit
  el.append(kit.section({ title: 'Đột phá' }));
  el.append(kit.select({ options: [{ value: 'ngay', label: 'Xung kích ngay' }, 'Đợi'], value: 'ngay', onChange: (v) => … }));
  el.append(kit.checkbox({ label: 'Dùng Trúc Cơ Đan', hint: '+15% tỉ lệ', onChange: (on) => … }));
  el.append(kit.button({ text: 'Khởi quẻ', kind: 'chinh', onClick: () => … }));
}
```

- Phần tử kit có thêm `update(props)` (gộp vào props cũ, vẽ lại) và `destroy()`. Kit tạo trong `mount` tự gỡ khi chỗ đó gỡ; tạo ở chỗ khác thì tự `destroy()`.
- Giá trị người chơi chọn game tự giữ; mod nghe `onChange`. Muốn đặt lại từ code thì `update({ value })`.
- Hàm gọi lại của mod ném lỗi thì ghi nhật ký mod, ô đó vẫn chạy; props hỏng thì ô đó hiện "Mod lỗi". Thiếu props bắt buộc thì báo ngay lúc gọi.
- Mod mẫu (nút "Tải mod mẫu") có khung "Bộ component" bày đủ mọi hàm: vào game, mở khung nơi chốn, bấm "Bộ component".

| Hàm | Props (dấu `?` là tùy) |
|---|---|
| `button` | `text`, `icon?`, `kind?` (`'chinh'` / `'phu'` / `'nho'`), `disabled?`, `tip?`, `onClick?` |
| `select` | `options`, `value?`, `placeholder?`, `onChange?(value)` |
| `combobox` | như `select`, có ô gõ để lọc (gõ không dấu được) |
| `checkbox` | `label`, `checked?`, `hint?`, `disabled?`, `onChange?(checked)` |
| `radio` | `options`, `value?`, `inline?` (một hàng), `disabled?`, `onChange?(value)` |
| `input` | `value?`, `type?` (`'text'` / `'number'`), `placeholder?`, `min?`, `max?`, `disabled?`, `onChange?(value)`, `onEnter?(value)` |
| `toggle` | `label`, `checked?`, `disabled?`, `onChange?(checked)`: như `checkbox`, nhãn đổi màu khi bật |
| `textarea` | `value?`, `rows?` (3), `placeholder?`, `maxLength?`, `disabled?`, `onChange?(value)` |
| `stepper` | `value`, `max`, `min?`, `step?`, `onChange?(value)` (nút − / +) |
| `slider` | `value`, `min?` (0), `max?` (100), `step?` (1), `showValue?`, `onChange?(value)` |
| `tabs` | `tabs: [{ id, title, mount }]`, `value?`, `onChange?(id)` |
| `collapse` | `title`, `mount`, `open?`, `summary?` (hiện khi gập), `onToggle?(open)` |
| `section` | `title`: tiêu đề mục kèm vạch |
| `row` | `label`, `value`: dòng nhãn trái, giá trị phải |
| `richText` | `text`, `numbers?` (tô số, đơn vị); thuật ngữ gạch chân, "5 linh thạch" thành icon. Viết tắt: `richText('chữ')` |
| `icon` | `name`, `size?`; tên ở `kit.iconNames()`. Viết tắt: `icon('gear')` |
| `itemIcon`, `itemTile`, `itemCard` | `id` (id vật), `count?`, `size?` (icon), `selected?`, `onClick?` (ô). Viết tắt: `itemIcon('item.x')`. Ô vật có tooltip chuẩn, thẻ vật là thẻ đầy đủ |
| `badge` | `text`, `tone?` (`'plain'` / `'red'` / `'green'` / `'gold'`): nhãn nhỏ viền mực. Viết tắt: `badge('Mới')` |
| `progress` | `value`, `max`, `label?`, `showValue?`, `tone?` (`'green'` / `'red'` / `'gold'`): thanh tiến độ |
| `empty` | `text`, `icon?`: ô "chưa có gì". Viết tắt: `empty('Trống')` |
| `price` | `amount`: số linh thạch kèm icon. Viết tắt: `price(120)` |
| `tip(phần tử, chữ)` | gắn hộp chữ tối (rê chuột / nhấn giữ) vào phần tử có sẵn; trả hàm gỡ |
| `modal` | `title`, `mount`, `buttons?: [{ text, kind?, onClick? }]` (`onClick` trả `false` thì giữ hộp), `size?` (`'sm'` / `'md'` / `'lg'`), `closeOnBackdrop?`. Trả `{ close(), closed }`; `closed` ra chỉ số nút đã bấm, -1 khi đóng bằng ✕ / Esc |
| `popup(neo, p)` | `mount`, `width?`, `maxHeight?`: lớp nổi bám phần tử `neo`, bấm ngoài thì đóng. Trả như `modal` |

`options` là mảng chuỗi (giá trị = nhãn) hoặc `{ value, label?, hint? }`. Chữ mod truyền vào hiện nguyên (mod tự dịch).

## Móc đổi luật

Đăng ký ở `boot`. Modifier là hàm thuần nhận đầu vào kèm `value` (kết quả của game hoặc của mod trước), trả giá trị mới; nhiều mod cùng móc thì xâu chuỗi theo thứ tự nạp.

```js
boot(tt, mod) {
  mod.modify('damage', ({ attacker, skill, value }) => (attacker.ma === 'ta' && skill.elements.includes('hoa') ? value * 1.2 : value));
  mod.modify('price', ({ side, value }) => (side === 'sell' ? value * 1.1 : value));
},
```

| Điểm móc | Đầu vào (ngoài `value`) | Trả |
|---|---|---|
| `damage` | `attacker`, `target` (`{ ma, ten }`, người chơi `ma: 'ta'`), `skill: { id?, elements, body }`, `isPreview` | số ≥ 0 (sát thương một đòn trước hộ thuẫn; gọi cả khi HUD vẽ nút chiêu nên phải nhẹ). `isPreview` true khi kết quả không áp vào máu (HUD vẽ chiêu, AI ước đòn), false ở đòn thật; nên trả cùng số cho cả hai, cờ để mod không đếm / ghi gì ở lượt xem trước |
| `statFactor` | `stat`, `source: 'combat' \| 'encounter' \| 'world'`, `encounter?` (id sự kiện khi `source` là `encounter`) | số (lượng cộng / trừ chỉ số gốc) |
| `breakthroughChance` | `realm` (cảnh giới đích) | số trong [0, 1] |
| `encounterWeight` | `id`, `slot` | số ≥ 0 (trọng số Đạo Diễn rút sự kiện) |
| `itemUseBlock` | `id` | chuỗi lý do chặn dùng vật, hoặc rỗng; lý do đầu tiên thắng |
| `extraMeridianSlots` | (không) | số lượt khai thông kinh mạch khi lên tiểu cảnh |
| `dropChance` | `item`, `enemy?` | số trong [0, 1] (tỉ lệ rơi món quý) |
| `price` | `item`, `side: 'buy' \| 'sell'` | số ≥ 0 (giá một món, trước làm tròn) |
| `craftDistribution` | `profession`, `recipe?` (chỉ mẻ thật), `grade` (phẩm món, 1 = Hoàng), `kind: 'batch' \| 'exam' \| 'trial'` | object sáu ô `hong_nang`, `hong`, `ha`, `trung`, `thuong`, `cuc`, số ≥ 0; game chuẩn hóa tổng về 1. Khảo hạch đỗ khi ra `thuong` / `cuc`. Màn luyện chế hiện tỉ lệ sau móc nên phải nhẹ |
| `statTooltip` | `stat` (khóa chỉ số gốc, hoặc `maxHp` / `spellPower` / `spirit` ở ba dòng trận của Bảng nhân vật) | mảng chuỗi: các dòng tooltip (đã tách theo xuống dòng); sửa / bỏ / chèn tùy ý. Chữ hiển thị, **không** khóa Tỉ thí |
| `statOrder` | (không) | mảng khóa chỉ số: thứ tự và tập chỉ số gốc ở Bảng nhân vật, phải là tập con không trùng của `can_cot`, `than_phap`, `than_thuc`, `ngo_tinh`, `khi_van`, `dao_tam`, `tam_ma`. Bỏ bớt là ẩn khỏi bảng, luật không đổi. Không khóa Tỉ thí |
| `itemTooltip` | `item` (id vật) | mảng chuỗi: dòng tác dụng của vật (ngoài trận và túi trận). Khác chỗ cắm `itemTooltip` của `ui.addSlot` (thêm khối DOM). Không khóa Tỉ thí |
| `breakthroughSummary` | `realmFrom`, `realmTo`, `grade?` | mảng chuỗi: dòng nhật ký khi đột phá **thành công** (mặc định một dòng "Đột phá thành công! …"); mỗi chuỗi trả về là một dòng nhật ký. Không khóa Tỉ thí |
| `playerSheet` | (không) | object `{ maxHp, spellPower, bodyPower?, spiritPerTurn, spiritMax, guard, speed, sense, healFactor }`: bảng chỉ số trận của người chơi sau khi game dựng xong. Trường thiếu giữ số của game; số hữu hạn ≥ 0, `maxHp` ≥ 1, `guard` ≤ trần hộ thể. Khí huyết vào trận tính lại theo tỉ lệ thương thế; uy chiêu nhân theo `spellPower` mới / cũ (chiêu thể theo `bodyPower`); bảng Giải thích thêm dòng "Mod". Đổi luật |
| `shieldAmount` | `attacker`, `target`, `skill: { id?, elements }`, `isPreview` | số ≥ 0: lượng hộ thuẫn một mục tiêu nhận (chiêu `thu`, Kim Chung, phù thuẫn), sau cắt thuẫn của trận pháp, **trước** trần hộ thuẫn (trần vẫn áp). Đổi luật |
| `healAmount` | `attacker`, `target`, `skill: { id?, elements }`, `source: 'skill' \| 'leech' \| 'drain' \| 'regen' \| 'item'`, `isPreview` | số ≥ 0: lượng hồi khí huyết trước khi cắt theo khí huyết thiếu (chiêu hồi phục, hút huyết, hút độc, hồi theo lượt, đan / phù trong trận). Hệ số hồi và cắt hồi đã nhân trước khi vào móc. Đổi luật |
| `effectChance` | `attacker`, `target`, `skill: { id? }`, `effect` (`burn`, `chill`…, `control` cho tỉ lệ trói, `mark:<ấn>` cho kích ấn) | số trong [0, 1]: tỉ lệ hiệu ứng của chiêu trúng. Tỉ lệ 0 / 1 sau móc không tiêu RNG. Chỉ chỗ chiêu tung hiệu ứng; không có `isPreview` (chữ tỉ lệ trên thẻ chiêu giữ số của game). Đổi luật |
| `enemyTurn` | `actor`, `allies`, `enemies` (`{ ma, ten }[]`), `round`, `engine: { skill, target? }` (ý định game vừa chọn); `value` vào là `undefined` | `{ skill, target? }` hoặc rỗng (giữ ý game). `skill` là `quyen` hoặc chiêu còn trong bộ của đơn vị, hết hồi, đủ linh lực; `target` còn sống, bên đối thủ (chiêu công / khống chế) hay phe mình (thủ / hồi). Sai là lỗi mod. Gọi mỗi lượt mỗi đơn vị AI (địch và đồng minh phe ta) nên phải nhẹ; không gọi cho đơn vị Tỉ thí. Hợp lệ thì kế hoạch lượt chỉ còn chiêu đó. Đổi luật |
| `meridians` | `owner: 'player' \| 'enemy'` | object `{ linhLuc, linhLucToiDa, bodyHp, biDong, chieu: { item, uy, phi, hoi }[] }` (bản sao phần sửa được của kết quả kinh mạch). Đổi số, hoặc **bỏ** chiêu (lọc mảng); không thêm chiêu (chiêu mới đi qua vật `addContent`). Số hữu hạn, `linhLuc` / `uy` / `phi` / `hoi` ≥ 0, bị động cho phép âm. Mọi chỗ đọc kinh mạch (Bảng nhân vật, sheet trận, tốc độ tu luyện, lưới địch) đi qua; kết quả nhớ lại (cache) và tính lại khi mod đăng ký / bị tắt. Đổi luật |
| `combatLog` | `round`, `actor?`, `skill?: { id, ten }`, `targets?` (mã đơn vị; chỉ dòng của chiêu) | chuỗi hoặc mảng chuỗi: một dòng nhật ký trận (mỗi dòng đi riêng qua móc); mảng rỗng là bỏ dòng, nhiều chuỗi là nhiều dòng. Không gọi trong trận Tỉ thí. Không khóa Tỉ thí |
| `itemCard` | `item`, `piece` (thẻ món của địch) | `{ rows: [nhãn, giá trị][], capLine?, extra: string[], pham?: { label, color? } }`: bảng tác dụng, dòng "Uy lực tối đa … (trần pháp lực …)" (xóa là ẩn; mod thêm khi chưa chạm trần cũng hiện), dòng chèn cuối bảng, nhãn + màu CSS của phẩm (`pham`, chỉ vật có phẩm; màu chỉ nhận #hex / rgb() / hsl() / tên màu). Dòng mô tả tác dụng dùng `itemTooltip`. Áp ở thẻ vật, bảng tác dụng và bảng thông tin đầy đủ trong túi (ở đó `rows` có thêm dòng "Uy lực <chiêu>", mảnh đã đặt thì giá trị là "gốc → thực"; dòng mod để nguyên giữ định dạng, dòng sửa / thêm là chữ trơn). Không khóa Tỉ thí |
| `itemTile` | `item` | `{ pham?: 1–8, color? }`: dáng ô vật. `pham` bậc quầng / viền như phẩm của game (vào là phẩm của vật, `null` là bỏ quầng), `color` màu CSS (#hex / rgb() / hsl() / tên màu) đè màu viền + quầng. Áp ở ô túi / trang bị, `ItemTile`, khung ảnh ở thẻ và bảng thông tin, mảnh trên lưới kinh mạch (chỉ quầng). Đổi màu bậc mà không đụng `pham_cap`. Gọi mỗi ô mỗi lần vẽ. Không khóa Tỉ thí |
| `characterStats` | (không) | mảng `{ key, label, value }` (chữ): khối ba dòng trận ở Bảng nhân vật (`key` `maxHp` / `spellPower` / `spirit`). Bỏ dòng là ẩn, sửa `label` / `value` là đổi chữ, thêm dòng `key` mới được (chỉ chữ). Chỉ số gốc qua `statOrder` / `statTooltip`. Không khóa Tỉ thí |
| `enemySheet` | `enemy` (id khuôn), `rank` (`lau_la` … `boss`), `ally` (đồng minh / linh thú / đồ đệ phe ta), `difficulty` (`easy` / `normal` / `hardcore` / `oneLife`) | như `playerSheet` nhưng không có `healFactor`; xem trước bản mệnh, linh thú cũng đi qua. Đổi luật |
| `placeActivities` | `slot`, `list: { id, kind, group?, lockedReason? }[]` (`kind`: `overlay` / `the_cuc` / `su_kien` / `tien_ich`) | mảng cùng dạng: việc làm được ở nơi chốn (cuối `placeActivities`). Chỉ được thêm / bỏ / đặt `lockedReason` (có thì việc hiện mờ kèm lý do, không chọn được); `id` phải là sự kiện có thật, id lạ bị bỏ |
| `fogRadius` | (không) | số ≥ 0: bán kính mở sương quanh chỗ đứng (tầm nhìn) |
| `fogReveal` | `x`, `y`, `r`, `source: 'stand' \| 'rumor' \| 'item'` (đứng tại chỗ / tin đồn / phù lục) | số ≥ 0: bán kính vòng sương sắp mở, 0 = không mở. Mod khóa vùng chưa đủ điều kiện bằng cách cắt `r` cho vòng không lấn vào vùng đó. Không có móc cho `daMo` (gọi rất nhiều) |
| `spiritQi` | `x`, `y`, `slot?` (chỉ có khi hỏi theo nơi) | số: linh khí của nơi (`spiritQi`, `qiTierAt`). Trường vẽ lớp cảm linh khí (`qiAt`) và độ hiểm theo `cap_nen` không đổi |
| `travelBlock` | `from`, `to`, `kind: 'walk' \| 'teleport'`, `source?: { kind: 'array' } \| { kind: 'talisman', item }` | rỗng (đi được), chuỗi lý do (không đi, báo người chơi), hoặc `{ encounter: id }` (không đi, mở sự kiện đó tại chỗ). Gọi sau các chặn có sẵn của `travelTo` và truyền tống (trận lẫn phù); mod đầu trả khác rỗng thắng. Phải thuần: HUD hỏi qua `game.travelBlockReason(slot)` |
| `teleportTargets` | `from`, `source`, `list: { slot, cost }[]` | mảng cùng dạng: danh sách đích truyền tống. Chỉ bỏ đích hoặc đổi `cost` (≥ 0), không thêm đích; phí mới là phí thật thu |
| `shopShelf` | `slot`, `shop` (id sự kiện cửa hàng), `items: string[]` | mảng id vật: kệ hàng của tiệm. Lọc hoặc thêm id vật có thật; số tồn, giá vẫn theo công thức chung |
| `travelDistance` | `from`, `to` (id slot) | số ≥ 0: quãng đường (đơn vị thế giới như `world.distance`) dùng ở dặm, thời gian dự kiến và chuyến đi thật. Số âm / không phải số: giữ giá trị vào. Khóa Tỉ thí |
| `mapTooltip` | `slot?`, `diaDanh?` (id) | mảng chuỗi: các dòng mod thêm (đầu vào rỗng) hiện thành khối riêng cuối thẻ rê bản đồ, ẩn khi thẻ "ngoài tầm". Chuỗi trơn, không HTML. Không khóa Tỉ thí |

Modifier không có `h.random()` và không ghi `modData`. Trả sai (NaN, ngoài khoảng, không phải mảng chuỗi, khóa chỉ số lạ) tính là lỗi. Modifier chữ (`statTooltip`, `statOrder`, `itemTooltip`, `breakthroughSummary`, `combatLog`, `itemCard`, `itemTile`, `characterStats`, `mapTooltip`) gọi lúc vẽ nên phải nhẹ. `shieldAmount`, `healAmount`, `effectChance`, `enemyTurn` gọi nhiều lần mỗi lượt (kể cả khi AI ước giá trị chiêu, `isPreview: true`): chưa mod nào móc thì game không dựng đầu vào, mod móc thì giữ hàm thật nhẹ.

Hiệu ứng / điều kiện mới (dùng trong nội dung của mod ở đợt sau, hoặc gọi qua `applyEffects` trong hành động): tên bắt đầu `<mod_id>_`.

```js
mod.addEffect('mod_mau_hoi_khi', (value, ctx, effect, h) => { /* sửa ctx.run */ }, { validate: (v) => (typeof v === 'number' ? undefined : 'cần số') });
mod.addCondition('mod_mau_co_dem', (value, ctx, h) => (h.data() ?? 0) >= value, { describe: (v) => `cần đếm ${v}` });
mod.addTickHook((ctx, years, h) => { /* mỗi nhịp thế giới (5 năm) */ });
mod.addFinishHook((ctx, h) => { /* ctx.run.active là sự kiện vừa xong */ });
```

Mod có móc, hiệu ứng, điều kiện, cân bằng hoặc nội dung là **mod đổi luật**: đang nạp thì Tỉ thí khóa (hai bên khác luật). Ngoại lệ: mod chỉ móc các modifier chữ hiển thị (`statTooltip`, `statOrder`, `itemTooltip`, `breakthroughSummary`, `combatLog`, `itemCard`, `itemTile`, `characterStats`, `mapTooltip`) không đổi luật nên không khóa.

## Mở trận bằng encounter: `h.openEncounter`

Mod khai một encounter có trận trong `content/`, rồi mở nó từ hành động với biến. Trận, màn trận, rơi đồ, nhánh thắng / thua đi đường gốc.

```js
boot(tt, mod) {
  mod.addAction('thach_dau', (ctx, args, h) => {
    // trả true khi mở được; false khi không chốt nổi biến (thiếu người / nơi)
    h.openEncounter('ev.mod_mau_thach_dau', { dich: args.enemy, muc: 'tinh_anh' });
  });
},
```

```yaml
- id: ev.mod_mau_thach_dau
  kind: chien_dau
  weight: 0
  ten: Thách đấu
  text: Một kẻ chặn đường: {dich}.
  choices:
    - text: Ra tay
      effects:
        - combat: "{dich}"       # id địch lấy từ biến mod truyền vào
          muc: "{muc}"           # mức địch (lau_la … boss), cũng nhận biến
          kem: [{ id: "{kem}" }] # đàn em; dong_minh: ["{ban}"] cho đồng minh
```

- Chỉ gọi trong hành động của mod (`addAction`). Gọi ở hiệu ứng / tick / finish, khi đang có encounter hoặc trận, hay `id` không có thì ném lỗi (mod bị tắt như mọi lỗi mod).
- `vars` ghi đè biến cùng tên của encounter (giá trị là chuỗi: id mục `enemy.…`, hoặc chữ như `boss`). Biến `combat` / `muc` / `kem[].id` / `kem[].muc` / `dong_minh` đều nhận `{tên_biến}`.
- Hành động mở encounter không tick thế giới ở bước đó, mod trả gì cũng vậy.

## Món biến thể và móc nhận vật

Túi vẫn là `id → số lượng`, không có "bản thể" từng món. Muốn roll phẩm chất / affix riêng thì mỗi lần roll tạo **một vật mới có id riêng** (biến thể của vật gốc); engine coi nó như vật thường (túi, trang bị, kho, bán, tooltip).

```js
boot(tt, mod) {
  const isWeapon = (id) => tt.content.items.get(id)?.loai === 'phap_khi';
  const rollAffix = (rnd) => ({ gia: 200 + Math.floor(rnd() * 100), bi_dong: { chi_so: { than_thuc: 1 + Math.floor(rnd() * 3) } } });

  // Mọi pháp khí nhận vào đều được roll: mỗi món một biến thể
  mod.addItemGainHook((ctx, { id, count, source }, h) => {
    if (source === 'storage' || !isWeapon(id)) return;          // không đổi gì
    return Array.from({ length: count }, () => h.addItemVariant(id, rollAffix(h.random)));
  });

  // Dọn biến thể đã bán / vứt hết (mod tự gọi, ví dụ lúc tick)
  mod.addTickHook((ctx, years, h) => {
    for (const id of Object.keys(ctx.run.itemVariants ?? {})) {
      try { h.removeItemVariant(id); } catch { /* còn món ở đâu đó */ }
    }
  });
},
```

- `h.addItemVariant(baseId, patch) → id`: vật mới `<baseId>~<mã 4 ký tự>` = vật gốc + `patch` (trường của `ItemDef` ghi đè nguyên giá trị, không gộp sâu: `ten`, `pham_cap`, `gia`, `mo_ta`, `linh_luc`, `bi_dong`, `chieu`, `noi_tai`, `tag`…). Gọi được giữa kiếp: trong hành động, tick, finish, móc nhận vật (không phải modifier). `baseId` phải là id gốc (không phải biến thể). Mã sinh từ luồng ngẫu nhiên của mod nên tải lại save không đổi kết quả.
- Cấm ghi đè `id`, `loai`, `hinh` (HUD xếp túi / kinh mạch theo hình), `theo_kiep`, `goi_y` (Bảo lục). Patch phải là JSON và qua validator nội dung như vật `addContent` (phẩm, khung chiêu, bị động…); sai thì ném lỗi, không tạo gì. Trần 2000 biến thể mỗi mod mỗi kiếp.
- `h.removeItemVariant(id)`: chỉ xóa biến thể do chính mod tạo, và chỉ khi không còn món ở túi, hàng chờ cất, trang bị, kinh mạch, kho, hang.
- `tuTien.itemBase(id)`: id gốc (vật thường trả chính nó). Đọc định nghĩa như vật thường: `tuTien.content.items.get(id)`; bảng patch ở `run.itemVariants[id] = { mod, base, patch }`.
- Lưu và nạp: bảng nằm trong save; nạp save thì game dựng lại vật từ gốc + patch. Vật gốc không còn hoặc mod tạo biến thể không chạy thì biến thể không dựng được và bị dọn như vật mod đã gỡ (bảng vẫn giữ patch, bật lại mod thì dựng lại).
- Biến thể khác id nên không cộng chồng với bản gốc hay biến thể khác. Kinh mạch so trùng theo **id gốc**: không đặt được hai biến thể cùng gốc. `itemIcon` lấy ảnh mod đặt cho id biến thể, không có thì ảnh của id gốc; bản dịch nội dung của vật gốc đã nằm sẵn trong định nghĩa biến thể (`ten` / `mo_ta` trong `patch` là chữ thô của mod). Bảo lục và mang qua kiếp ghi theo id gốc. Luyện chế, nhiệm vụ, điều kiện "có vật X" so theo id đúng như ghi; cửa hàng không bán biến thể; bán thì tính theo `gia` của biến thể.
- Mod có `addItemGainHook` hoặc gọi `addItemVariant` là mod đổi luật: Tỉ thí khóa khi mod đang nạp.

### Móc nhận vật: `mod.addItemGainHook(fn)`

`fn(ctx, { id, count, source }, h)` chạy trong giao dịch, trước khi món vào túi (`h` có `random`, `data` / `setData`, `addItemVariant`, `createNpc`…). Đăng ký ở pha `boot`.

- Trả `undefined`: giữ nguyên. Trả chuỗi: cả `count` món vào id đó. Trả mảng: mỗi phần tử một món, độ dài phải bằng `count`. Id trả về phải là vật có thật; sai thì mod bị tắt, món gốc vào túi như thường.
- Nhiều mod móc thì chạy lần lượt theo thứ tự nạp; mod sau nhận id mod trước đã đổi (mảng thì gọi từng món, `count` 1).
- `source`: `loot` (trận, rương, hang, tháp), `encounter` (thưởng sự kiện), `shop` (cửa hàng, mua từ kho tông), `auction`, `craft` (luyện chế), `harvest` (thu hoạch linh điền), `storage` (lấy từ kho, trả lại đồ: không phải món mới), `mod`, `other` (chưa phân loại: quà NPC, đặc quyền tông…). Trong hang, vật gom tạm và móc chạy lúc ra hang vào túi (`source: 'loot'`).
- Sự kiện `itemGained` có thêm `source`; `id` trong payload là id sau khi đổi, mảng thì mỗi món một sự kiện.
- Thẻ vật: modifier `itemCard` có thêm `pham: { label, color? }` (nhãn phẩm như "Huyền phẩm" và màu CSS, chỉ vật có phẩm) để mod đổi nhãn phẩm chất mà không vá DOM; chạy cả ở bảng thông tin đầy đủ trong túi.
- Ô vật: modifier `itemTile` trả `{ pham?, color? }` để đổi bậc quầng và màu viền ô (cùng khung ảnh ở thẻ, mảnh trên lưới) mà không đụng `pham_cap`.

## Bản đồ riêng

Mod thay được cả bản đồ (nơi chốn mới như Tiên Thành, Hắc Thị, quan ải, cấm chế, đường vượt biển riêng). Phần này gom các móc liên quan; modifier ở bảng [Móc đổi luật](#móc-đổi-luật).

**Bố cục thư mục bản đồ** (cùng bộ gốc: `app/public/map/` + `app/public/data/`, gom chung một thư mục `base`):

```
map/                       base
  tiles/meta.json          kích thước, các mức tile
  tiles/z<k>.webp          tile từng mức (k theo `muc` trong meta.json)
  nen.webp                 nền toàn bản đồ (ảnh nhỏ, hiện trước khi tile tải xong)
  data/dia-danh.json       địa danh (id, loại, tọa độ, cấp nền…)
  data/quoc-gia.json  data/ranh-gioi.json  data/khu.json
  data/slot.json           ô trên bản đồ (nơi chốn, ô hoang dã, điểm xuất phát…)
  data/cap-nen.json  data/cap-nen.webp   lưới cấp nền (độ hiểm, linh khí) và ảnh vẽ lớp cảm linh khí
```

Dạng từng file xem bộ gốc ở `app/public/data/` và `app/src/data/types.ts` (`MapData`).

**Khai bản đồ.**

- Gói không JS: khối `map:` trong `mod.yaml`.

```yaml
map:
  base: map                 # thư mục trong gói (mặc định `map`)
  seaRoutes:                # tùy: thay hẳn bảng tuyến thuyền
    qua_song: { ten: Qua Sông, ben: [dd.ben_a, dd.ben_b] }
  seaBorderX: 1040          # tùy: ranh x giữa Tây / Đông Thổ; null = theo trường tho của slot / địa danh
  kindAlias: { tien_thanh: thanh }               # tùy: loại địa danh của mod mượn luật của loại gốc
  tierAlias: { tong_mon_ha: mon_phai }           # tùy: tầng tông / nhà của mod mượn luật của tầng gốc
```

- JS (pha `boot`): `mod.setMap({ base: '/mods/<id>/map', seaRoutes, seaBorderX, kindAlias, tierAlias })`. `base` nhận `/mods/<id>/…` (gói cài trong game) hoặc `https://…`. Gói cài trong game phục vụ file `map/` từ IndexedDB như ảnh `img/`, nên cần service worker (cùng điều kiện `main.js` import file khác trong gói); chưa có thì khối `map:` bị bỏ kèm cảnh báo.
- Một bộ mod chỉ một bản đồ. Mod thứ hai gọi `setMap` bị bỏ phần bản đồ (ghi nhật ký mod, mod vẫn chạy phần khác).
- `setMap` là **mod đổi luật** (khóa Tỉ thí). Kiếp chơi trên bản đồ khác bị cất như kiếp của mod thiếu (`quarantineRun`, không mất); `World.id` băm từ id và tọa độ slot nên cùng bản đồ mod thì F5 giữ kiếp.
- Game tải bộ gốc song song như cũ (chưa biết có mod bản đồ trước pha `boot`), xong pha `boot` mà có `setMap` thì bỏ bộ gốc và đọc bản đồ từ `base`; chỉ tốn thêm một lượt tải. Đọc `base` hỏng thì màn lỗi khởi động nêu tên mod.

**`seaRoutes`** thay ruột `TUYEN_THUYEN` (`core/world/bien.ts`) trước khi dựng thế giới: khóa tuyến → `{ ten, ben: [id địa danh, id địa danh] }`, bến đầu ở Tây Thổ. Không khai thì giữ bảng gốc, và bến gốc không có trên bản đồ mod thì validator báo. Nội dung nhắc tuyến (`haven.tuyen`, hiệu ứng `vuot_bien`) dùng khóa này.

**Ranh hai Thổ: `seaBorderX`.** Không khai thì 1040 như bản đồ gốc (`x < seaBorderX` là Tây Thổ, còn lại Đông Thổ). `null` là không phân theo tọa độ: Thổ của slot lấy trường `tho: 'tay' | 'dong'` trong `slot.json`, không có thì lấy `tho` của địa danh (`dia-danh.json`), thiếu nữa thì Tây Thổ (bản đồ một Thổ không cần ghi gì). `World.tho(slotId)`, `World.thoAt(x, y)` (ranh `null`: Thổ của slot gần điểm nhất) và `World.thoOfPlace(địa danh)` đọc ranh này; vượt biển, hải tộc, tộc yêu, thổ phỉ, khách tộc đều đi qua đó. Đổi luật (nằm trong `setMap`).

**Loại nơi và tầng mượn luật: `kindAlias`, `tierAlias`.** Game không mở tầng thật mới (tên tầng rải khắp nội dung và save). Mod gọi loại / tầng riêng của mình bằng bí danh trỏ tới cái có sẵn: lúc nạp bản đồ mod, địa danh có `loai` trong `kindAlias` được ghi `loai` = loại gốc, loại của mod giữ ở `loaiMod`; tương tự `tang` trong `tierAlias` → `tang` gốc, `tangMod`. Mọi luật (tier chợ, trang viên, thế lực, chiến dịch, sức thủ, thăng giáng) chạy theo loại / tầng gốc. Chỗ hiển thị hỏi loại mod trước: nhãn bản đồ (`ui.mapStyle({ labels })` khai theo loại mod) và bảng loại nơi (`NoiChonDef.loai` chứa loại mod thì thắng, không có thì theo loại gốc), nên Tiên Thành có tên, ấn, tiện ích riêng. Đích phải là loại địa danh gốc có thật, tầng thuộc `mon_phai` / `tong_mon` / `dai_tong_mon` / `hao_toc` / `tieu_gia_toc` / `gia_toc` / `the_gia`, sai thì `setMap` ném lỗi. Tầng chỉ là bí danh lúc sinh: tầng đổi trong kiếp theo thang gốc, tên tầng hiển thị là tên gốc (muốn gọi "Hạ tông / Trung tông / Thượng tông" thì đổi chữ qua mod ngôn ngữ / `patch` bản dịch).

**Chỗ code gắn cứng vào bản đồ gốc** (game không bảo đảm mọi hệ chạy đúng trên bản đồ lạ; nhà làm bản đồ cần biết để đặt dữ liệu cho khớp):

- `RANH_HAI_THO_X = 1040` (`core/world/world.ts`) là ranh mặc định giữa hai Thổ; bản đồ mod đổi bằng `setMap({ seaBorderX })` (số, hoặc `null` + trường `tho` của slot / địa danh), bốn chỗ đọc ranh (`world.ts`, `phong_tho.ts`, `tribe_data.ts`) đã đi qua `World.tho` / `thoAt` / `thoOfPlace`. Bản đồ một Thổ để `seaBorderX: null` và không ghi `tho`.
- Id địa danh dạng `azgaar:burg:<n>` / `azgaar:island:<n>`: thế gia (`loai: gia_toc` kèm `burg`), tuyến thuyền, điều kiện `dia_danh`, nội dung gắn tay vào thành cụ thể (`dia_danh: [azgaar:burg:835]`). Id địa danh khác dạng vẫn dùng được, nhưng nội dung gốc nhắc id cũ sẽ không khớp.
- Nước (`quoc.*`), thế lực địa danh (`the_luc`), điểm xuất phát (`slot.xuat_phat`), slot cố định (`co_dinh`), sào huyệt có `toc`: nội dung gốc nhắc id của bản đồ gốc. Khi dùng bản đồ mod, lỗi validator thuộc **nội dung gốc** (mục không mod nào thêm / thay / patch) hạ thành cảnh báo ghi ở nhật ký mod bản đồ, không đổ lỗi cho mod nào và không bỏ nội dung mod. Mục mod tự `patch` / thay thì vẫn phải đúng.
- `cap_nen` (lưới `cap-nen.json`) là nguồn độ hiểm và linh khí; ô hoang dã, linh mạch đọc trường linh khí từ đó.

**Ấn và nhãn cho loại nơi mới: `ui.mapStyle`** (pha `boot`, không đổi luật).

```js
tt.ui.mapStyle({
  icons: { '仙': { seal: '/mods/tien_thanh/an/tien.webp', color: '#4a2f7a', scale: 1.2 } },   // khóa = icon của nơi chốn mới
  labels: { tien_thanh: { minZoom: 1.5, size: 12, color: '#4a2f7a', mark: 'big_dot', priority: 5 } }, // khóa = loại địa danh (loai)
});
tt.assets.set('seal', '仙', '/mods/tien_thanh/an/tien.webp');   // bí danh của icons[icon].seal; assets.get('seal', icon) trả URL
```

- Ấn là ảnh **trắng** trên nền trong (như `app/public/img/node/`); game tô màu `color` rồi vẽ lòng khắc lộ nền kem. Bảng mod được hỏi trước bảng gốc, đè được icon gốc (mod sau thắng, từng trường), chú giải bản đồ đọc cùng bảng.
- `labels`: các trường `minZoom`, `maxZoom`, `size`, `color`, `bold`, `italic`, `spacing`, `alpha`, `mark` (`dot`, `big_dot`, `square`, `big_square`, `diamond`, `small_diamond`, `ring`, `null`), `priority` (nhỏ = đặt trước), `padding`. Khai cho loại gốc thì chỉ đè các trường khai. Loại lạ không ai khai dùng kiểu mặc định `{ minZoom: 2.5, size: 10, color: mực, mark: 'dot', priority: 10, padding: 6 }` (không vẽ thì mất tên).

**Chín modifier cho bản đồ riêng** (bảng đủ ở [Móc đổi luật](#móc-đổi-luật)): `travelDistance` (quãng đường giữa hai nơi, vd đường bộ vòng vịnh: giá trị ≥ 0, số âm / không phải số thì giữ giá trị vào; HUD gọi khi rê chuột nên giữ hàm thuần; không đổi phí truyền tống, đò ngang, NPC đi mời), `mapTooltip` (dòng chữ thêm vào thẻ rê bản đồ, chỉ hiển thị, không khóa Tỉ thí), `placeActivities` (thêm / bỏ / khóa việc ở một nơi), `fogRadius`, `fogReveal` (cắt vòng mở sương), `spiritQi`, `travelBlock` (chặn đi bộ / truyền tống), `teleportTargets` (bỏ đích, đổi phí), `shopShelf` (kệ cửa hàng). Chưa mod nào móc thì không tốn gì.

Ví dụ **quan ải** (đi tới Tiên Thành phải qua quan ải Hắc Thủy; chưa có lệnh bài thì mở sự kiện trả lời lính gác thay vì đi):

```js
mod.modify('travelBlock', ({ from, to, kind, value }, h) => {
  const nv = window.tuTien.state().run?.nhanVat;
  const needPass = to === 'slot.tien_thanh' && from !== 'slot.quan_ai_hac_thuy';
  if (!needPass || nv?.tuiDo['item.mymod_lenh_bai']) return value;      // đi được
  return kind === 'walk' ? { encounter: 'ev.mymod_linh_gac' } : 'Trận không đưa thẳng vào Tiên Thành, phải qua quan ải';
});
```

`{ encounter }` không đi: game mở sự kiện đó tại chỗ (sự kiện tự gọi hiệu ứng đi / truyền tống khi xong; sự kiện tự mở được từ `ev.*` có sẵn). Truyền tống chỉ nhận lý do chữ ở danh sách đích; xác nhận truyền tống mà gặp `{ encounter }` thì đóng bảng và mở sự kiện. Modifier phải thuần: game gọi cả khi HUD hỏi `game.travelBlockReason(slot)` (chỉ đọc, trả lý do chữ hoặc `undefined`).

Ví dụ **đổi hàng lấy vật** (không có cơ chế chợ riêng; dùng lựa chọn sự kiện có điều kiện và hiệu ứng lấy / cho vật):

```yaml
- id: ev.mymod_doi_hang
  ten: Quầy đổi hàng
  tags: { noi: [mymod_hac_thi] }          # loại nơi mới của mod
  choices:
    - text: Đổi một Hồi Xuân Đan lấy một Thiết Kiếm
      requires: { co_item: item.hoi_xuan_dan }
      effects:
        - remove_item: item.hoi_xuan_dan
        - add_item: item.thiet_kiem
```

Loại nơi mới cần tier / tồn riêng: `setBalance({ 'economy.PLACE_TIER.mymod_hac_thi': 2, 'economy.STOCK_BY_PLACE.mymod_hac_thi': 1 })` (khóa `PLACE_TIER`, `STOCK_BY_PLACE`, `HE_SO_CO_HANG` nhận khóa mới; khóa tên ngắn của `noi.*`).

## Lỗi

- **Nội dung lỗi** (kiểm lúc vào game): lỗi ở mục mod thêm / thay / patch thì chỉ bỏ mục đó (mục dùng tới mục đó lỗi theo, bị bỏ ở vòng sau); không đoán được mục nào thì bỏ phần nội dung của mod nạp sau cùng; kiểm nhiều vòng vẫn lỗi mới bỏ hết. Save đang giữ vật của mục bị bỏ thì dọn đúng vật đó. Cảnh báo của validator ở mục của mod cũng ghi vào nhật ký mod: mở thư mục đang làm (màn Mods) rồi "Nạp lại" là cách kiểm gói trên đúng bản game đang chạy, hiệu ứng mod tự đăng ký đã được tính.
- Modifier / listener sự kiện ném lỗi: bỏ kết quả lần đó, hành động chạy tiếp, **mọi móc của mod tạm tắt tới lần tải lại**, cuối màn hình báo "Mod … gặp lỗi, đã tạm tắt".
- Hành động / hiệu ứng / điều kiện / tick / finish ném lỗi: hoàn tác cả hành động và tắt mod như trên (trừ `LoiNguoiChoi`). Mod đã tắt thì hiệu ứng của nó bỏ qua, điều kiện coi như không thỏa, Đạo Diễn thôi rút sự kiện dùng hiệu ứng / điều kiện của nó.
- Báo lỗi / góp ý trong game tự kèm danh sách mod đang nạp.

## Kiểu cho TypeScript / gợi ý trong trình soạn

Mỗi bản build có `/mod/tu-tien.d.ts` (vd. `https://van-kiep-tu-tien.vuhaiquan2k1.workers.dev/mod/tu-tien.d.ts`): kiểu `TuTienApi`, `Game`, `GameState`, `Content` và từng module của lõi. Tải về cạnh file mod rồi:

```js
/// <reference path="./tu-tien.d.ts" />
/** @type {TuTienCore} */
const core = window.tuTien.core;   // gợi ý đủ tên hàm, tham số
```

So hai bản `tu-tien.d.ts` là biết bản game mới đổi gì.

## Mở rộng ngoài bảng

Thiếu API thì đừng chờ: phần lớn đã với tới được, chỉ không cam kết ổn định.

- **Hàm nội bộ của lõi**: `tuTien.core['<module>']` có cả hàm / hằng cấp đầu không `export` của file đó (vd. hàm phụ trong `progress/dot_pha`). Tên theo mã nguồn; hàm mới tự có. Biến `let` đọc qua getter nên luôn là giá trị hiện tại. Không có kiểu trong `tu-tien.d.ts`, không ghi `surface.txt` / `doi-api.md`: đổi bất cứ bản nào.
- **Giao diện game**: `tuTien.hud` là store zustand của HUD (`app/src/store.ts`, kiểu `UiState` trong `tu-tien.d.ts`): `tuTien.hud.getState().panels`, `.togglePanel('nhanVat')`, `.dongPanel(…)`, `tuTien.hud.subscribe(fn)`. Có từ pha `ready`. Mở / đóng panel thì `ui.gamePanel` vẫn là đường có cam kết.
- **`tuTien.game`**: mọi phương thức của `Game`, kể cả phương thức TS `private` (chỉ là chú thích kiểu), gọi được nhưng không cam kết.
- Thứ cần **chen vào giữa** logic game (đổi kết quả, chặn hành động) thì vẫn qua móc / modifier / sự kiện: báo ở góp ý để game thêm điểm móc.

## Ổn định giữa các bản

- Thứ trong bảng "Bản này có gì" giữ theo `apiVersion`: đổi / bỏ thì `apiVersion` tăng và ghi [doi-api.md](doi-api.md). Mod khai `apiVersion` cao hơn game thì không nạp.
- Hàm nội bộ của `core`, `tuTien.hud`: không cam kết, không báo khi đổi.
- `game.*`, state, `core` (phần export): không cam kết, nhưng đổi tên / bỏ thì ghi [doi-api.md](doi-api.md) và một dòng trong nhật ký cập nhật. Danh sách đầy đủ hiện có ở [surface.txt](surface.txt) (game tự kiểm mỗi lần sửa).

## Chuyển Tool Trợ Lý sang `tuTien.core`

Tool Trợ Lý 6.14.2 dò ~70 hàm / hằng trong bundle bằng regex, vá chỗ khởi động rồi nạp bản sao thứ hai của game. Thay bằng bảng dưới: không còn tải `index-[hash].js`, không regex, không vá. Dò lại ngày 2026-11-04 từ mã nguồn; khóa là tên Tool đang đặt.

### Hàm

| Khóa Tool | Việc | Thay bằng | Ghi chú |
|---|---|---|---|
| eJ | mô phỏng trận | `core['combat/autoCombat'].tinhTocChien(ta, dich, req)` | trả `{ thang, nHiep, khiHuyetThapNhat, stTa, … }`; trận đang mở thì có `game.duKienTran()` |
| Vr | chỉ số nhân vật khi đánh | `core['combat/setup'].taoBenTa(nv, content)` | |
| Ga | dựng quái | `core['combat/setup'].taoBenDich(def, content, { muc })` | |
| Rt | tính kinh mạch | `core['character/kinh_mach'].tinhKinhMach(nv, content)` | bản có cache (Tool đang dò lại hàm bọc này) |
| Tp | khuôn kinh mạch | `core['character/kinh_mach'].docKhuon` | |
| xo | lưới kinh mạch | `core['character/kinh_mach'].khuonCua(content, nv)` | chú ý thứ tự tham số |
| al | ô của mảnh | `core['character/kinh_mach'].oCuaManh(k, m, it)` | |
| Jh | kiểm tra chỗ đặt | `core['character/kinh_mach'].kiemTraDat(nv, content, m, boQua = -1)` | |
| kR | tỉ lệ đột phá | `core['progress/dot_pha'].chuanBiDotPha` | hoặc `game.chuanBiDotPha(lc)` |
| Hon | Tàng Kinh Các | `core['progress/tong_mon'].hangTong` | |
| wr | điều kiện thăng cấp | `core['progress/tong_mon'].thieuDeThangCap` | |
| Kn | sư môn | `core['progress/tong_mon'].tongMonCua` | |
| ke | thọ nguyên | `core['character/character'].thoNguyenToiDa(nv)` | |
| Rsn | đối thủ khảo hạch | `core['progress/tournament'].trialOpponent(ctx, slot, nextRank)` | mới export ở bản này |
| ko | quái từ nhân vật | `core['character/npc'].timDich(ctx, id)` | |
| Qn | tên cảnh giới | `core['kernel/realms'].tenCanhGioi(cg, tieu)` | |
| mf | thời gian đi đường | `core['world/travel'].travelYears(ctx, to)` | |
| Nin | tiện ích ở một nơi | `core['encounter/director'].placeActivities(ctx, slot)` | trả `{ id, loai }[]`, lấy `.map((h) => h.id)`; chưa chắc khớp hẳn cách Tool dùng, thử trước |
| H1 | hàng trong tiệm | `core['encounter/shop/market'].shelfStock(ctx, encounterId, slotId)` | |
| rn | bảng cảnh giới | `core['kernel/realms'].canhGioi` | |
| fn | bộ số ngẫu nhiên | `core['kernel/rng'].Rng` | class, có `Rng.fromSeed` |
| No | tên cấp bậc tông môn | `core['balance/sect'].CAP_BAC` | |
| E1 | giá mua | `core['world/phong_tho'].giaMua(ctx, itemId, goc?, extra = 0)` | |
| IP | giá bán | `core['world/phong_tho'].giaBan(ctx, itemId, goc?, banThem = 0)` | |
| gP | vùng đã khám phá | `core['world/suong'].slotDaMo(ctx, slot)` | |
| jd | điểm luân hồi khi hết kiếp | `core['progress/luan_hoi'].tinhDiemKiep` | |
| vx | bảng Thiên Kiêu | `core['character/nhan_vat'].xepBang` | |
| to | thông tin bế quan | `core['progress/be_quan'].chuanBiBeQuan(ctx, rieng, formation)` | |
| qw | tu vi còn thiếu | `core['progress/be_quan'].retreatTargetGain(ctx, lc)` | mới export ở bản này |
| Nb | tu vi theo số năm | `core['progress/be_quan'].retreatGain(ctx, cb, lc, years)` | mới export ở bản này |
| Di | tốc độ tu luyện | `core['character/character'].tocDoTuLuyen(nv, content)` | |
| sy | năm lĩnh ngộ | `core['character/kinh_mach'].namLinhNgo(it, ngoTinh = 0)` | |
| xl | hệ số lĩnh ngộ | `core['character/kinh_mach'].masteryMult(nv, itemId)` | |
| lt | chỉ số nhân vật (ngộ tính) | `core['character/stats'].effectiveStat(nv, key, content, meridian?)` | |
| qo | hệ số phẩm theo cảnh giới | `core['character/pham'].gradeMult(it, realm)` | |
| jan | thi nghề | `core['progress/luyen_che'].phanBoKhaoHach` | |
| bb | điều kiện thi nghề | `core['progress/luyen_che'].thieuDeKhaoHach` | |
| Lu | luyện chế | `core['progress/luyen_che'].chuanBiLuyen` | hoặc `game.chuanBiLuyen(lc)` |
| Pw | điểm luyện chế | `core['progress/luyen_che'].nguonDiemGoc` | mới export ở bản này |
| Rrn | bảng treo thưởng | `core['world/bounty'].bangTreoThuong(ctx, bang?, loai?)` | |
| KI | bổng lộc | `core['progress/tong_mon'].bongLoc` | |
| KS | tiến cử | `core['progress/tong_mon'].tienCuDuoc(ctx)` | mới export ở bản này |
| Uen | ước lượng trận (mức hiểm) | `core['encounter/choice_risk'].revealedCombatRisk(ctx, v, e)` | trả mức hiểm thật kèm `hidden: true` khi thần thức không dò ra (thay cho việc vá thêm cờ `an`); HUD vẫn chỉ báo `unknown` |
| c2n | tạo kiếp mới | `core['kernel/run'].createRun(env, meta, opts)` | hoặc `game.newRun(opts)` |
| lF | chợ ngập hàng | `core['world/market_glut'].glutRoom(ctx, item)` | |
| ua | độ nguy hiểm: chênh cấp | `core['encounter/do_hiem'].doChenh(env, run, slot)` | |
| is | độ nguy hiểm: mức | `core['encounter/do_hiem'].mucHiem(chenh)` | |
| bmGv | chi phí tế luyện bản mệnh | `core['character/natal'].refineQuote(nv, item)` | |
| bmUp | chi phí nâng giai | `core['character/natal'].ascendQuote(nv, n)` | |
| bmChk | kiểm tra tế luyện | `core['character/natal'].refineBlock(nv, item)` | |
| bmHl | món làm bản mệnh | `core['character/natal'].natalItemError` | |
| bmUpChk | kiểm tra nâng giai | `core['character/natal'].ascendBlock(nv)` | |
| bmTmp | kiểm tra huyết luyện | `core['character/natal'].temperBlock(nv)` | |
| bmDev | ứng viên văn khi nuốt | `core['progress/natal_act'].devourCandidates(ctx, itemId)` | trả `string[]` hoặc lý do chặn |
| bmDevChk | kiểm tra nuốt món | `core['progress/natal_act'].devourItemError(ctx, itemId)` | mới export ở bản này |
| bmIn | văn bẩm sinh của món | `core['character/natalRunes'].innateRuneOf(item)` | |

### Hằng

| Khóa Tool | Việc | Thay bằng |
|---|---|---|
| PO | ngưỡng chặn giữa đường | `core['balance/encounter'].AMBUSH_MIN_DISTANCE` |
| rare.dH | tỉ lệ rơi hiếm theo phẩm | `core['balance/combat'].RARE_DROP_CHANCE` |
| rare.rank | hệ số theo mức quái | `core['balance/combat'].RARE_DROP_RANK_FACTOR` |
| săn cạn: số lần | | `core['balance/encounter'].HUNTS_PER_SLOT` |
| săn cạn: năm hồi một lần | | `core['balance/encounter'].HUNT_RECOVERY_YEARS` |
| `K.bmRune` | trị số văn bản mệnh | `core['balance/natal'].NATAL_RUNE_VALUE` |

`K.bm` (đọc theo thứ tự trong `readBmConsts`) thay bằng tên hằng trong `core['balance/natal']`:

- `realmMin` `NATAL_MIN_REALM`, `gradeMin` `NATAL_MIN_GRADE`, `gradeMax` `NATAL_MAX_GRADE`, `pickMax` `NATAL_MAX_BASE_GRADE`
- `teYears` `NATAL_REFINE_YEARS`, `teEss` `NATAL_ESSENCE_YEARS`, `upEss` `NATAL_ASCEND_YEARS`, `hoaYears` `NATAL_RELEASE_YEARS`, `tempEss` `NATAL_TEMPER_YEARS`
- `stone` `NATAL_REFINE_COST`, `runeStone` `NATAL_ENGRAVE_COST`, `reserve` `NATAL_LIFESPAN_GUARD`
- `ess` `NATAL_CRAFT_ESSENCE_MULT`, `fail` `NATAL_CRAFT_FAIL`, `byp` `NATAL_CRAFT_BYPRODUCT`, `failEss` `NATAL_FAIL_ESSENCE_RATIO`
- `tier` `NATAL_TIER_EXP`, `mult` `NATAL_GRID_MULT`, `slotT` `NATAL_SLOTS_BY_TIER`, `slotMax` `NATAL_MAX_SLOTS`
- `winExp` `NATAL_EXP_WIN`, `winGap` `NATAL_WIN_REALM_GAP`, `seatRate` `NATAL_EXP_YEAR`, `seatCap` `NATAL_EXP_YEAR_CAP`, `breakExp` `NATAL_EXP_BREAKTHROUGH`, `tempExp` `NATAL_EXP_TEMPER`, `tempMax` `NATAL_TEMPER_PER_REALM`, `loseKeep` `NATAL_LOSS_RATIO`, `upCap` `NATAL_GRADE_CAP`, `upExp` `NATAL_ASCEND_EXP`
- `runeLv` `NATAL_RUNE_LEVEL_POINTS`
- `devourMax` `NATAL_DEVOUR_PER_YEAR`, `weakGap` `NATAL_DEVOUR_LOW_GAP`, `weakMul` `NATAL_DEVOUR_LOW_RATIO`, `newGap` `NATAL_LEARN_GAP`, `cand` `NATAL_RUNE_CANDIDATES`

`rare.nhanHo` (0,4) Tool đang ghi cứng, không đọc từ game.

### Bỏ được

- Tải `index-[hash].js`, ~70 regex, `patchBoot`, `import(blob:)` bản sao: không cần nữa. Bản sao thứ hai chạy song song từng là chỗ dễ lệch với game thật (hai bộ nội dung, hai bộ hằng).
- Bấm thẳng nút `.hud-xac-nhan-nut` để qua hộp xác nhận: tạm vẫn phải làm; cờ bỏ qua hộp xác nhận cho lệnh từ mod ở đợt sau (gdd 60 §9).
