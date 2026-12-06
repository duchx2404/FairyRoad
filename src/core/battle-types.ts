// Kiểu dữ liệu chung của trận đánh. Toàn bộ BattleState là JSON, nằm trong RunState.battle nên tải lại trang vẫn tiếp trận.
import type { Huong } from '../data/hon_su/kieu.ts';
import type { Cot } from './hon_cot.ts';

export type El = 'kim' | 'moc' | 'thuy' | 'hoa' | 'tho' | 'loi' | 'phong' | 'bang';
/** Lối tu. Trùng tên với bảng sprite. */
export type PathId = 'kiem' | 'the' | 'phu' | 'dan' | 'huyet' | 'quy' | 'doc' | 'anh';
export type Side = 'ta' | 'dich';

/** Trạng thái trên người: turns = số lượt còn lại của người mang. */
export type StateId =
  | 'doc' // trúng độc: cuối lượt mất v khí huyết
  | 'chay_mau' // chảy máu: cuối lượt mất v khí huyết
  | 'choang' // mất lượt
  | 'so' // hoảng sợ: sát thương gây ra giảm v phần trăm
  | 'cam' // câm lặng: chỉ dùng được đòn thường
  | 'cham' // làm chậm: đi sau cùng, né 0
  | 'me' // mê hoặc: có thể đánh nhầm đồng bọn hoặc bỏ lượt
  | 'pha_giap' // thủ giảm v phần trăm
  | 'cuong' // công tăng v phần trăm
  | 'hoi' // cuối lượt hồi v khí huyết
  | 'phan_than' // né đòn kế tiếp; turns = số lần né còn lại
  | 'giap' // thủ tăng v phần trăm
  | 'toc' // tốc tăng v phần trăm, né thêm
  | 'phan_don' // trúng đòn thì dội lại v phần trăm khí huyết vừa mất cho kẻ đánh
  | 'thon_luc' // đỡ v phần trăm sức đòn, mỗi đòn hứng vào hóa thành công (cuồng)
  | 'tai_sinh' // gục trong thời gian còn lại thì đứng dậy với v phần trăm khí huyết
  | 'ky_sinh' // cuối lượt mất v khí huyết, người gieo (by) hồi bằng ấy
  | 'thieu'; // thiêu đốt: cuối lượt mất v khí huyết, khí huyết hồi chỉ được một nửa; Giải Độc Tán không gỡ

export interface UnitState {
  id: StateId;
  turns: number;
  v: number;
  /** Người gieo (ký sinh). */
  by?: string;
}

/** ho_tro: gỡ trạng thái xấu, hồi sinh, hồi hồn lực. linh_vuc: mở lĩnh vực nhiều hiệp. */
export type SkillKind = 'danh' | 'lien' | 'doc' | 'hoi' | 'khien' | 'trang_thai' | 'ho_tro' | 'linh_vuc';
/** v xem đầu src/data/skills.ts. */
export interface SkillState {
  id: StateId;
  turns: number;
  v: number;
  chance: number;
  self?: boolean;
}
export interface SkillDef {
  id: string;
  name: string;
  about: string;
  kind: SkillKind;
  el?: El; // không ghi = theo hệ người dùng
  mult: number; // hệ số sát thương / hồi / khiên
  hits?: number; // liên kích
  cost: number; // linh lực
  aoe?: boolean;
  state?: SkillState;
  state2?: SkillState; // trạng thái thứ hai
  /** Lên bản thân, tính theo phần khí huyết tối đa: dựng khiên, hồi, trả máu. */
  self?: { shield?: number; heal?: number; pay?: number };
  leech?: number; // hút máu: phần sát thương
  pierce?: number; // bỏ qua phần thủ
  /** Phe mình nhận hồi, khiên, trạng thái tự thân (state.self), gỡ trạng thái, hồi hồn lực:
   *  không ghi = chỉ người ra chiêu; ally = người phe mình yếu máu nhất (kể cả mình); team = cả phe mình còn đứng. */
  target?: 'ally' | 'team';
  /** Gỡ hết trạng thái xấu trên người nhận. */
  cleanse?: boolean;
  /** Hồi hồn lực / linh lực cho người nhận: phần tối đa. */
  mp?: number;
  /** Hồi sinh: đồng đội đã gục đứng dậy với phần khí huyết này; không ai gục thì người yếu nhất được tai_sinh 3 lượt. */
  revive?: number;
  /** Dồn hết hồn lực còn lại vào chiêu (cost là mức tối thiểu). */
  allMp?: boolean;
  /** Lĩnh vực: mở ngay và giữ thêm turns hiệp; đầu mỗi hiệp gieo lại trạng thái (thường turns 1) lên từng bên. */
  field?: SkillField;
  cooldown?: number; // số hiệp nghỉ
  /** Tuyệt kỹ: giao diện diễn cảnh riêng. */
  ult?: boolean;
  /** Bộ hiệu ứng hình, xem src/data/art.ts. */
  fx: string;
}

/** Lĩnh vực: tăng phúc phe mình, suy yếu hoặc khống chế phe địch. */
export interface SkillField {
  turns: number;
  /** Lên người mở lĩnh vực. */
  own?: SkillState[];
  /** Lên đồng đội (không kể người mở). */
  ally?: SkillState[];
  /** Lên kẻ địch: vẫn xét tỉ lệ trúng như chiêu thường. */
  foe?: SkillState[];
  /** Mỗi hiệp dựng khiên / hồi máu cho cả phe mình, hệ số như chiêu khien / hoi. */
  shield?: number;
  heal?: number;
}
/** Lĩnh vực đang mở trên sân. */
export interface ActiveField {
  who: string; // key người mở
  skill: string;
  turns: number; // số hiệp còn lại
}

export interface Intent {
  skill: string; // id chiêu; 'thuong' = đòn thường
  target?: string; // key đơn vị
}

export interface Unit {
  key: string; // duy nhất trong trận
  side: Side;
  kind: 'nguoi' | 'thu'; // người hoặc yêu thú
  name: string;
  gender?: 'nam' | 'nu';
  path?: PathId; // lối đang theo; người chơi chưa thành lối thì không có
  look?: PathId; // dáng vẽ khi chưa có lối
  /** Bộ hình anime riêng (hồn sư, src/data/art_hon_su.ts); có thì dùng thay hình pixel theo lối. */
  hinh?: string;
  /** Hồn sư: id võ hồn chính và niên hạn từng hồn hoàn của dãy chính (vẽ vòng quanh người trong trận). */
  vh?: string;
  vong?: number[];
  /** Hướng phát triển (định vị) của võ hồn: chọn hình thái võ hồn trong trận. */
  huong?: Huong;
  /** Hồn kỹ nào thuộc vòng thứ mấy (1..9), để vòng ấy sáng khi ra chiêu. */
  kyVong?: Record<string, number>;
  beast?: string; // id loài yêu thú (hồn sư: loài mượn hình)
  /** Định vị hồn sư trong đội: 0 hàng trước (cường công, phòng ngự, tự cường), 1 hàng giữa (mẫn công, khống chế, độc), 2 hàng sau (phụ trợ, trị liệu). */
  row?: 0 | 1 | 2;
  /** Tên riêng của chiêu với người này (hồn sư: Đệ nhất hồn kỹ…); không có thì dùng tên chiêu. */
  names?: Record<string, string>;
  /** Hồn thú của thế giới hồn sư: id loài, niên hạn, hướng hồn hoàn rơi ra. */
  hon?: { loai: string; ten: string; nam: number; huong: string; named?: string };
  /** Tinh thần lực (chỉ thế giới hồn sư): đọ nhau khi trúng mê hoặc, hoảng sợ, phong ấn. */
  ttl?: number;
  /** Hồn cốt trên người hồn sư khác (7 vị trí); giết chết thì thu được. */
  cot?: (Cot | null)[];
  npc?: string; // id NPC thật (luận bàn)
  player?: boolean;
  /** Sát thương nhận vào giảm phần này (tiên thảo Kỳ Nhung Thông Thiên Cúc). */
  giam?: number;
  /** Trạng thái không dính (tiên thảo: bách độc bất xâm, băng hỏa bất xâm; người mang lửa không bị thiêu). */
  mien?: StateId[];
  /** Mang lửa (võ hồn, hồn thú): đòn trúng có thể gây thiêu đốt. */
  lua?: boolean;
  /** Đạo lữ của người chơi đánh cùng: còn đứng thì người chơi dùng được Võ Hồn Dung Hợp Kỹ. */
  daoLu?: boolean;
  realm: number;
  stage: number;
  el?: El;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  regen: number;
  atk: number;
  def: number;
  speed: number;
  crit: number; // 0..1
  shield: number;
  skills: string[];
  /** Uy từng chiêu (độ thuần, hợp hệ, trần ấn bản); thiếu thì coi là 1. */
  power?: Record<string, number>;
  /** Chiêu vừa dùng gần nhất, không kể đòn thường: tu sĩ bại trận rơi đúng sách này. */
  last?: string;
  states: UnitState[];
  cd: Record<string, number>; // hồi chiêu còn lại
  /** Đòn địch sắp ra, tính sẵn từ đầu hiệp để người chơi thấy trước. */
  intent?: Intent;
  fled?: boolean;
}

/** Một việc xảy ra, đủ dữ kiện để giao diện diễn lại và ghi nhật ký. */
export interface BattleBeat {
  t: 'hiep' | 'chieu' | 'mat' | 'hoi' | 'khien' | 'trang_thai' | 'ne' | 'guc' | 'chay' | 'loi' | 'het';
  who?: string; // key người làm
  to?: string; // key người chịu
  skill?: string;
  v?: number;
  crit?: boolean;
  em?: number; // hệ số khắc: >1 khắc, <1 bị khắc
  state?: StateId;
  text: string; // câu nhật ký hoàn chỉnh
}

export type BattleEnd = 'thang' | 'thua' | 'thoat' | 'hoa';

/** Kết quả trận quay lại chuyện đã gây ra nó. */
export type BattleCause =
  | { by: 'san'; ket?: string } // dò sào huyệt, săn yêu; ket: nhân vật truyện cùng đánh (cơ duyên kết giao, H6b)
  | { by: 'duong' } // bị chặn giữa đường
  | { by: 'luan'; npc: string } // luận bàn, không chết
  | { by: 'tong'; job: 'san' | 'gac'; place: string; cong: number } // việc tông, thắng mới có công
  | { by: 'su_kien'; event: string; choice: number; npc?: string; npc2?: string; from?: string }
  | { by: 'thay'; thay: string } // hồn sư: thầy học viện dẫn đi săn, không chết
  | { by: 'dai_tai'; vong: number } // hồn sư: Đại tái tinh anh, đánh cùng chiến đội
  // hồn sư: đấu hồn trường; cuoc = kim tự cược vào mình, doi = đấu đôi, nhom = đấu đội (số người), thach = khiêu chiến người trên bảng
  | { by: 'dau_hon'; cuoc: number; doi?: boolean; nhom?: number; thach?: string }
  // hồn sư: tông môn / Võ Hồn Điện; viec = khao (khảo hạch), san, gac, truy, tran; cong = cống hiến và công tích khi thắng
  | { by: 'tong_hs'; viec: string; cong: number; fac: string }
  | { by: 'phuc_kich' } // hồn sư: Võ Hồn Điện phục kích Tiểu Vũ ở Tinh Đấu năm 1014, người chơi ra tay (hoa_hinh.ts)
  | { by: 'truy_sat' } // hồn sư: người chơi hóa hình đã lộ, Võ Hồn Điện truy sát (hoa_hinh.ts)
  | { by: 'khao'; so: number } // hồn sư: khảo thứ `so` của Hải Thần Cửu Khảo (hai_than.ts)
  | { by: 'song_than'; tran: 1 | 2 } // hồn sư: Song Thần Chi Chiến của người chơi, trận 1 Thiên Sứ, trận 2 Giáo Hoàng (hai_than.ts)
  | { by: 'la_sat' } // hồn sư: vào thức hải Bỉ Bỉ Đông đánh La Sát thần niệm (la_sat.ts)
  | { by: 'ho_gia' }; // hồn sư: Song Thần, đứng về phía Giáo Hoàng đánh Đường Tam (la_sat.ts)

export interface BattleState {
  cause: BattleCause;
  place: string;
  lethal: boolean; // sinh tử hay luận bàn
  noFlee?: boolean;
  /** Thua là chết chắc, không có may giữ được hơi thở (Song Thần Chi Chiến). */
  chet?: boolean;
  /** Trụ đủ số hiệp này mà người chơi còn đứng là thắng (khảo "một nén nhang"). */
  tru?: number;
  round: number;
  units: Unit[];
  used: string[]; // chiêu đã dùng trong hiệp này
  itemUsed?: boolean;
  /** Hồn đạo khí đã bắn trong trận này (mỗi món một phát). */
  sung?: string[];
  guard?: boolean; // đang thủ thế điều tức
  burns: number; // số lần đốt thọ
  burnYears: number;
  uy: number; // chênh cảnh giới: địch mạnh nhất trừ người chơi
  beats: BattleBeat[]; // diễn biến (giữ 400 mục mới nhất)
  base: number; // số beat cũ đã cắt; chỉ số tuyệt đối của beats[i] là base + i
  acted: string[]; // địch đã ra tay trước người chơi trong hiệp này
  /** Lĩnh vực đang mở; mỗi người một cái, mở cái mới thì thay cái cũ. */
  fields?: ActiveField[];
  /** Giá đã trả lúc vào trận sự kiện, kể lại khi trận đóng. */
  paid?: { changes: string[]; items: [string, number][] };
  end?: BattleEnd;
  /** Phần thưởng đã định khi thắng, hiện ở màn kết. */
  spoils?: { stones: number; exp: number; items: [string, number][] };
}

/** Thao tác của người chơi trong trận. */
export type BattleAct =
  | { do: 'chieu'; id: string; target?: string } // id 'thuong' = đòn thường
  | { do: 'vat'; id: string; target?: string } // target: kẻ nhận ám khí / phát bắn hồn đạo khí
  | { do: 'dieu_tuc' }
  | { do: 'dot_tho' }
  | { do: 'uy_ap' }
  | { do: 'thoat' }
  | { do: 'het_luot' }
  | { do: 'may' } // máy đánh giúp một hiệp
  | { do: 'nhanh' } // đánh nhanh tới hết trận
  | { do: 'dong' }; // đóng màn kết, áp kết quả
