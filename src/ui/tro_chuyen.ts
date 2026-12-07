// Hộp trò chuyện với một NPC (core/tro_chuyen.ts, core/tro_chuyen_ai.ts): lịch sử các câu, ô gõ, NPC trả lời qua Gemini (có API key,
// core/gemini.ts) hoặc Ollama trên máy; nút "Cài AI" để dán key.
import type { Game } from '../core/game.ts';
import { A_NGAN, bacHaoCam, DAI_NHAT, tenNguoiNoi } from '../core/tro_chuyen.ts';
import { hoiNv } from '../core/tro_chuyen_ai.ts';
import { cauHinhGemini, GEMINI_MAC_DINH, luuGemini } from '../core/gemini.ts';
import { hinhNv, hinhTa } from '../core/truyen.ts';
import { npcPath } from '../data/paths.ts';
import { matAnimeHtml, portraitHtml } from './battle.ts';
import { esc } from './html.ts';

export class ChatBox {
  private readonly box: HTMLDialogElement;
  private readonly game: Game;
  private id = '';
  private cho = false;
  private bao = '';
  /** Đang mở ô cài AI (Gemini). */
  private caiAi = false;

  constructor(box: HTMLDialogElement, game: Game) {
    this.box = box;
    this.game = game;
    box.addEventListener('submit', (e) => { e.preventDefault(); void this.noi(); });
    box.addEventListener('click', (e) => {
      const nut = (e.target as HTMLElement).closest<HTMLElement>('[data-chat]')?.dataset.chat;
      if (nut === 'dong') box.close();
      // Cài AI: dán API key Gemini (lưu ở trình duyệt), đổi model; xoá key thì về Ollama.
      else if (nut === 'cai') { this.caiAi = !this.caiAi; this.ve(this.o()?.value ?? ''); }
      else if (nut === 'luu' || nut === 'xoa') {
        const v = (k: string) => box.querySelector<HTMLInputElement>(`[name=${k}]`)?.value ?? '';
        luuGemini(nut === 'luu' ? { key: v('gem_key'), model: v('gem_model') } : undefined);
        this.caiAi = false;
        this.bao = cauHinhGemini() ? 'Đã lưu: NPC trả lời bằng Gemini.' : 'Đã xoá key: NPC trả lời bằng Ollama trên máy.';
        this.ve(this.o()?.value ?? '');
      }
    });
    box.addEventListener('keydown', (e) => {
      // Enter gửi, Shift+Enter xuống dòng.
      const t = e.target as HTMLElement;
      if (t.matches('textarea') && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void this.noi(); }
    });
  }

  /** loi: lời gõ sẵn từ ô lệnh ("trò chuyện với X: …") thì nói luôn. */
  open(id: string, loi = ''): void {
    this.id = id;
    this.bao = '';
    this.ve(loi);
    if (!this.box.open) this.box.showModal();
    this.o()?.focus();
    if (loi) void this.noi();
  }

  private o(): HTMLTextAreaElement | null { return this.box.querySelector('textarea'); }

  private mat(ai: 'ta' | 'nv'): string {
    const run = this.game.run!, w = this.game.world;
    if (ai === 'ta') { const p = run.player; return matAnimeHtml(hinhTa(p, run.year)) || portraitHtml(p.path, p.gender, p.realm); }
    const n = run.npcs[this.id];
    // Hồn A Ngân chưa hồi sinh: mặt là khóm Lam Ngân Thảo.
    if (!n) return '<img class="ch-hon" src="hs/vh/lam_ngan_thao_tri_lieu_1.webp" alt="">';
    return matAnimeHtml(hinhNv(n, run.year)) || portraitHtml(npcPath(run.seed, n, w), n.gender, n.realm);
  }

  private ve(giu = ''): void {
    const run = this.game.run, nv = run?.npcs[this.id];
    if (!run || (!nv && this.id !== A_NGAN)) { this.box.close(); return; }
    const n = { name: tenNguoiNoi(run, this.id) }, gem = cauHinhGemini();
    const ds = run.troChuyen?.[this.id] ?? [], why = this.game.troChuyenBlock(this.id), hc = Math.round(nv?.affinity ?? 0);
    const phu = nv ? `Hảo cảm ${hc} (${bacHaoCam(hc, nv.gender, run.player.gender)})` : 'Hồn Lam Ngân Hoàng trong bản thể, nói bằng thần niệm';
    const cau = ds.map((c) => `<li class="ch-${c.ai}"><i class="nguoi-mat">${this.mat(c.ai)}</i><div>${c.cu ? `<p class="ch-cu">${esc(c.cu)}</p>` : ''}<p>${esc(c.loi)}</p></div></li>`).join('');
    this.box.innerHTML = `<form><div class="ch-dau"><i class="nguoi-mat">${this.mat('nv')}</i><div><h2 id="chatt">${esc(n.name)}</h2><p class="sub">${esc(phu)}</p></div>
        <button type="button" data-chat="dong" aria-label="Đóng">Đóng</button></div>
      <ol class="ch-ds" aria-live="polite">${cau || `<li class="sub ch-trong">Chưa nói chuyện lần nào. Gõ lời muốn nói rồi Enter.</li>`}${this.cho ? `<li class="ch-nv ch-cho"><i class="nguoi-mat">${this.mat('nv')}</i><div><p class="sub">${esc(n.name)} đang nghĩ…</p></div></li>` : ''}</ol>
      ${this.bao ? `<p class="msg" role="status">${esc(this.bao)}</p>` : ''}
      ${why ? `<p class="msg">${esc(why)}</p>` : ''}
      <div class="ch-go"><textarea rows="2" maxlength="${DAI_NHAT}" placeholder="Nói với ${esc(n.name)}… (Enter gửi, Shift+Enter xuống dòng)" ${why || this.cho ? 'disabled' : ''}>${esc(giu)}</textarea>
        <button class="main" ${why || this.cho ? 'disabled' : ''}>Nói</button></div>
      <p class="sub">Lời NPC do AI viết theo hồ sơ trong game, đang dùng <b>${gem ? `Gemini (${esc(gem.model)})` : 'Ollama trên máy'}</b>. Hảo cảm qua trò chuyện tăng tối đa +3 mỗi câu, +6 mỗi năm. <button type="button" class="ch-cai-nut" data-chat="cai" aria-expanded="${this.caiAi}">Cài AI</button></p>
      ${this.caiAi ? `<fieldset class="ch-cai"><legend>Gemini (dùng tạm)</legend>
        <label>API key<input type="password" name="gem_key" autocomplete="off" spellcheck="false" placeholder="Dán API key Gemini" value="${esc(gem?.key ?? '')}"></label>
        <label>Model<input type="text" name="gem_model" autocomplete="off" spellcheck="false" value="${esc(gem?.model ?? GEMINI_MAC_DINH)}"></label>
        <div><button type="button" class="main" data-chat="luu">Lưu</button><button type="button" data-chat="xoa">Xoá key, dùng Ollama</button></div>
        <p class="sub">Key chỉ lưu trong trình duyệt này (không gửi đi đâu ngoài Google, không nằm trong mã game). Lời trò chuyện sẽ gửi tới Google để Gemini trả lời.</p></fieldset>` : ''}</form>`;
    const l = this.box.querySelector('.ch-ds');
    if (l) l.scrollTop = l.scrollHeight;
  }

  private async noi(): Promise<void> {
    const o = this.o(), cau = o?.value.trim() ?? '';
    if (!cau || this.cho || this.game.troChuyenBlock(this.id)) return;
    const run = this.game.run!, id = this.id;
    this.cho = true;
    this.bao = '';
    // Hiện ngay câu vừa nói trong lúc chờ (chưa ghi vào bản lưu).
    this.ve();
    const l = this.box.querySelector('.ch-ds')!;
    l.querySelector('.ch-trong')?.remove();
    l.querySelector('.ch-cho')?.insertAdjacentHTML('beforebegin', `<li class="ch-ta"><i class="nguoi-mat">${this.mat('ta')}</i><div><p>${esc(cau)}</p></div></li>`);
    l.scrollTop = l.scrollHeight;
    const tl = await hoiNv(run, this.game.world, id, cau);
    this.cho = false;
    if (this.id !== id) return;
    if (tl.loi === undefined) { this.bao = tl.why; this.ve(cau); this.o()?.focus(); return; }
    const doi = this.game.troChuyen(id, cau, tl);
    if (doi === undefined) { this.bao = this.game.message ?? 'Không ghi được lượt này.'; this.ve(cau); return; }
    this.bao = [tl.bao, doi ? `Hảo cảm ${doi > 0 ? '+' : ''}${doi}.` : ''].filter(Boolean).join(' ');
    this.ve();
    this.o()?.focus();
  }
}
