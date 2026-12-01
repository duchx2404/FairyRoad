// Kiểu dữ liệu chung của trận đánh. Toàn bộ BattleState là JSON, nằm trong RunState.battle nên tải lại trang vẫn tiếp trận.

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
  | 'phan_than'; // né đòn kế tiếp; turns = số lần né còn lại

export interface UnitState {
  id: StateId;
  turns: number;
  v: number;
}

export type SkillKind = 'danh' | 'lien' | 'doc' | 'hoi' | 'khien' | 'trang_thai';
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
  cooldown?: number; // số hiệp nghỉ
  /** Tuyệt kỹ: giao diện diễn cảnh riêng. */
  ult?: boolean;
  /** Bộ hiệu ứng hình, xem src/data/art.ts. */
  fx: string;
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
  beast?: string; // id loài yêu thú
  npc?: string; // id NPC thật (luận bàn)
  player?: boolean;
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
  | { by: 'san' } // dò sào huyệt, săn yêu
  | { by: 'duong' } // bị chặn giữa đường
  | { by: 'luan'; npc: string } // luận bàn, không chết
  | { by: 'tong'; job: 'san' | 'gac'; place: string; cong: number } // việc tông, thắng mới có công
  | { by: 'su_kien'; event: string; choice: number; npc?: string; npc2?: string; from?: string };

export interface BattleState {
  cause: BattleCause;
  place: string;
  lethal: boolean; // sinh tử hay luận bàn
  noFlee?: boolean;
  round: number;
  units: Unit[];
  used: string[]; // chiêu đã dùng trong hiệp này
  itemUsed?: boolean;
  guard?: boolean; // đang thủ thế điều tức
  burns: number; // số lần đốt thọ
  burnYears: number;
  uy: number; // chênh cảnh giới: địch mạnh nhất trừ người chơi
  beats: BattleBeat[]; // diễn biến (giữ 400 mục mới nhất)
  base: number; // số beat cũ đã cắt; chỉ số tuyệt đối của beats[i] là base + i
  acted: string[]; // địch đã ra tay trước người chơi trong hiệp này
  /** Giá đã trả lúc vào trận sự kiện, kể lại khi trận đóng. */
  paid?: { changes: string[]; items: [string, number][] };
  end?: BattleEnd;
  /** Phần thưởng đã định khi thắng, hiện ở màn kết. */
  spoils?: { stones: number; exp: number; items: [string, number][] };
}

/** Thao tác của người chơi trong trận. */
export type BattleAct =
  | { do: 'chieu'; id: string; target?: string } // id 'thuong' = đòn thường
  | { do: 'vat'; id: string }
  | { do: 'dieu_tuc' }
  | { do: 'dot_tho' }
  | { do: 'uy_ap' }
  | { do: 'thoat' }
  | { do: 'het_luot' }
  | { do: 'may' } // máy đánh giúp một hiệp
  | { do: 'nhanh' } // đánh nhanh tới hết trận
  | { do: 'dong' }; // đóng màn kết, áp kết quả
