# Vẽ yêu thú kiểu thuỷ mặc bằng ComfyUI local (Krea 2 Turbo int8), tách nền trắng thành alpha.
# Chạy: python -I -X utf8 tools/ve_yeu_thu.py [id ...]   (không ghi id = vẽ những loài chưa có ảnh)
# Cần ComfyUI ở 127.0.0.1:8188. Ảnh gốc giữ ở D:\AI\tienlo_yeu_thu, ảnh game ở public/thu/<id>.webp.
import json, sys, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

API = "http://127.0.0.1:8188"
OUT = Path("E:/Project/FairyRoad/public/thu")  # không để trong public/tran: tach_tranh.py xoá sạch thư mục đó
RAW = Path("D:/AI/tienlo_yeu_thu")
STYLE = ("Chinese ink wash painting, expressive black ink brushwork on pure white paper, dry brush streaks, splashed ink and soft grey ink washes, "
         "strong readable silhouette, {d}. Accent: {a}. Single creature only, full body completely inside the frame with margin, "
         "three-quarter side view, facing left, isolated on a plain pure white background, no ground, no scenery, no text, no calligraphy, no seal stamp, no border, no frame")
# id: (hạt giống, dáng và đặc điểm riêng, chấm màu theo hệ)
BEASTS = {
    "hac_lang": (101, "a lean black wolf running low into the wind, ragged fur streaming backwards like torn smoke, ears flat", "faint teal wind streaks along the fur"),
    "thiet_tru": (102, "a massive wild boar with overlapping iron plates on its arched back, short legs, huge tusks, head lowered to charge", "faint ochre dust at the hooves"),
    "xich_ho": (303, "a red fire fox trotting to the left, long snout pointing left, pointed ears, its three bushy tails streaming behind to the right and turning into living flames", "large vermilion red and orange washes on the tails, back and ears"),
    "thanh_mang": (204, "a thick serpent coiled in loops with the upper body rearing up and head striking to the left, mouth open with fangs, rows of clearly drawn scales", "strong jade green washes over the scales along the whole body"),
    "ngo_cong": (205, "one giant centipede rearing up, a single head with pincers and long antennae at the upper left, long segmented armored body with many legs tapering to a thin pointed tail at the lower right", "shining gold washes on the armor plates"),
    "tuyet_ho": (306, "a white arctic fox standing alert in profile, snout pointing left, thick fluffy fur drawn with sparse pale grey dry-brush strokes, very long white bushy tail, a few drifting snow flakes", "pale ice blue washes on the legs, belly and tail"),
    "lang_vuong": (107, "a large wolf king standing tall with head raised howling, thick silver mane around the neck, scar over one eye", "cold silver grey highlights on the mane"),
    "thuy_te": (308, "an Indian one-horned rhinoceros in strict side profile, only one single long curved horn on the nose, plated armor skin folds, water pouring off its back, standing firm", "deep blue water washes along the back and belly"),
    "sa_hat": (109, "a huge scorpion with tail curled high over the back, thick pincers open, sand grains falling from the shell", "ochre yellow on the sting"),
    "liet_su": (110, "a male lion prowling, mane made of burning brush strokes flaring upward, muscular shoulders, snarling", "vermilion and orange in the mane"),
    "bang_hung": (111, "a giant bear standing upright on hind legs with paws raised, frost spikes growing from shoulders and back", "pale ice blue on the frost spikes"),
    "tu_dieu": (112, "a great eagle diving with wings swept back, talons forward, feathers as sharp ink slashes", "violet lightning threads between feathers"),
    "phe_kim": (313, "small in the frame with wide empty margins on all sides, a monstrous pangolin beast in strict side profile, jagged metal blade scales, oversized iron-toothed jaw biting an ore chunk, clawed forelegs, whole long armored tail visible", "gold washes on the scales and the ore"),
    "hai_giao": (114, "a sea serpent dragon without horns, long whiskered head, finned sinuous body emerging from a curl of waves", "deep blue in the fins and waves"),
    "loi_thu": (215, "a ferocious panther-like thunder beast with tusks, two swept-back horns, bristling electrified mane along the spine, body low and ready to pounce, jagged lightning bolts crackling from its back", "vivid violet lightning"),
    "thu_yeu": (116, "an ancient tree spirit, twisted trunk with a brooding face in the bark, root legs and long branch arms reaching out, hanging vines", "moss green on the leaves"),
    "ma_anh": (117, "a drifting phantom beast of black smoke, hollow pale eyes, tattered cloak-like body trailing off to nothing, thin clawed arms", "faint teal glow in the eyes"),
    "khong_trung": (118, "a giant floating beetle-like insect with cracked carapace showing starry void inside, translucent wings, long mandibles", "violet glow in the cracks"),
    "vien": (119, "a powerful long-armed ape sitting on its haunches, one immensely long arm reaching forward, weathered face, shaggy fur", "faint ochre on the face"),
}


def post(path, data):
    req = urllib.request.Request(API + path, json.dumps(data).encode(), {"Content-Type": "application/json"})
    return json.loads(urllib.request.urlopen(req, timeout=60).read())


def graph(text, seed):
    n = lambda t, **i: {"class_type": t, "inputs": i}
    return {
        "1": n("UNETLoader", unet_name="krea2_turbo_int8_convrot.safetensors", weight_dtype="default"),
        "2": n("CLIPLoader", clip_name="qwen3vl_4b_fp8_scaled.safetensors", type="krea2", device="default"),
        "3": n("VAELoader", vae_name="qwen_image_vae.safetensors"),
        "4": n("CLIPTextEncode", clip=["2", 0], text=text),
        "5": n("ConditioningZeroOut", conditioning=["4", 0]),
        "6": n("EmptyLatentImage", width=1024, height=1024, batch_size=1),
        "7": n("KSampler", model=["1", 0], positive=["4", 0], negative=["5", 0], latent_image=["6", 0], seed=seed, steps=8, cfg=1, sampler_name="euler", scheduler="simple", denoise=1),
        "8": n("VAEDecode", samples=["7", 0], vae=["3", 0]),
        "9": n("SaveImage", images=["8", 0], filename_prefix="tienlo/thu"),
    }


def draw(bid):
    seed, d, a = BEASTS[bid]
    pid = post("/prompt", {"prompt": graph(STYLE.format(d=d, a=a), seed)})["prompt_id"]
    t0 = time.time()
    while time.time() - t0 < 900:
        time.sleep(2)
        h = json.loads(urllib.request.urlopen(f"{API}/history/{pid}", timeout=60).read())
        if pid not in h:
            continue
        if h[pid]["status"].get("status_str") == "error":
            raise SystemExit(json.dumps(h[pid]["status"])[:1500])
        for o in h[pid]["outputs"].values():
            for im in o.get("images", []):
                q = urllib.parse.urlencode({k: im[k] for k in ("filename", "subfolder", "type")})
                return Image.open(BytesIO(urllib.request.urlopen(f"{API}/view?{q}", timeout=60).read())).convert("RGB")
    raise SystemExit("Quá 15 phút chưa xong một hình")


def cutout(im):
    """Mực trên giấy trắng: alpha = phần tối hoặc có màu; màu gốc được tính ngược để đặt lên giấy nào cũng hợp."""
    a = np.asarray(im).astype(np.float32) / 255
    edge = np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3), a[:, :12].reshape(-1, 3), a[:, -12:].reshape(-1, 3)])
    paper = np.median(edge, 0)
    d = np.clip((paper - a) / np.maximum(paper, 1e-3), 0, 1)
    alpha = np.clip((d.max(2) - 0.045) / 0.955, 0, 1) ** 0.85
    # Giữ khối hình lớn nhất và các vệt gần nó, bỏ đốm lẻ.
    mask = ndi.binary_dilation(alpha > 0.12, iterations=10)
    lab, n = ndi.label(mask)
    if n > 1:
        size = ndi.sum(alpha, lab, range(1, n + 1))
        keep = np.isin(lab, 1 + np.flatnonzero(size > size.max() * 0.06))
        alpha = alpha * ndi.gaussian_filter(keep.astype(np.float32), 2)
    rgb = np.where(alpha[..., None] > 0.01, (a - paper * (1 - alpha[..., None])) / np.maximum(alpha[..., None], 0.01), 0)
    out = np.dstack([np.clip(rgb, 0, 1), alpha])
    # Lót giấy mờ trong thân để con thú không trong suốt hẳn trên nền có núi rừng.
    body = ndi.binary_fill_holes(ndi.binary_closing(alpha > 0.25, iterations=6))
    fill = np.clip(ndi.gaussian_filter(body.astype(np.float32), 3), 0, 1) * 0.72
    under = np.array([0.955, 0.925, 0.855])
    A = out[..., 3] + fill * (1 - out[..., 3])
    C = (out[..., :3] * out[..., 3:4] + under * (fill * (1 - out[..., 3]))[..., None]) / np.maximum(A, 1e-3)[..., None]
    img = Image.fromarray((np.dstack([C, A]).clip(0, 1) * 255).astype(np.uint8), "RGBA")
    box = Image.fromarray(((A > 0.06) * 255).astype(np.uint8)).getbbox()
    img = img.crop(box)
    img.thumbnail((640, 640), Image.LANCZOS)
    return img


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    RAW.mkdir(parents=True, exist_ok=True)
    args = sys.argv[1:]
    redo = "--cat" in args  # chỉ tách nền lại từ ảnh gốc
    ids = [x for x in args if x in BEASTS] or [b for b in BEASTS if redo or not (OUT / f"{b}.webp").exists()]
    for k, bid in enumerate(ids, 1):
        t = time.time()
        raw = RAW / f"{bid}.png"
        if not redo:
            draw(bid).save(raw)
        cutout(Image.open(raw).convert("RGB")).save(OUT / f"{bid}.webp", quality=88, method=6)
        print(f"{k}/{len(ids)} {bid}: {time.time() - t:.0f} giây", flush=True)
    # Cỡ từng hình cho giao diện xếp chỗ.
    size = {f.stem: Image.open(f).size for f in sorted(OUT.glob("*.webp"))}
    body = "".join(f"  {k}: [{w}, {h}],\n" for k, (w, h) in size.items())
    Path("E:/Project/FairyRoad/src/data/beast-img.ts").write_text(
        "// Sinh bởi tools/ve_yeu_thu.py: cỡ hình yêu thú trong public/thu.\nexport const BEAST_IMG: Record<string, [number, number]> = {\n" + body + "};\n", encoding="utf-8", newline="\n")
