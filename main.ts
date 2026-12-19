// pillow-texts-you-at-midnight — rebuild mayor run239
//
// Hipotesis rebuild: entry lama ronde 2 rank 1037/8865 (11,7%) kurang
// spesifik dan kurang posesif. Perbaikan: satu detail fisik bantal yang
// tidak bisa ditukar dengan objek lain (dent berbentuk wajah, drool spot,
// sisi dingin, foam yang kempes), suara teks tengah malam yang autentik
// (huruf kecil, singkat, agak needy), dan punchline posesif di kata akhir.
//
// Rubrik penilaian tiap varian (0-10 per aspek):
//   hook  = detail spesifik bantal (tekstur/bentuk/drool/posisi/insomnia)
//   voice = suara teks jam 12 malam yang autentik, needy/posesif
//   punch = punchline di akhir, bukan generik, memorable
//
// 10 varian internal (semua satu baris, <= 200 karakter):
const variants: Array<{
  text: string;
  hook: number;
  voice: number;
  punch: number;
  note: string;
}> = [
  {
    text: "u up? i'm still warm from your drool and dented exactly like your bad decisions. come back, my cold side is getting jealous.",
    hook: 8, voice: 9, punch: 8,
    note: "warm/drool/dent spesifik; jealous side lucu tapi punchline agak panjang.",
  },
  {
    text: "u up? you left a face-shaped dent and a drool spot shaped like florida. i can't sleep like this. neither should you.",
    hook: 10, voice: 9, punch: 10,
    note: "visual paling tajam: dent + drool-Florida absurd-spesifik; ancaman posesif singkat di akhir. TERPILIH.",
  },
  {
    text: "hey. i held your head for six hours and you rolled onto the bare mattress like i'm nothing. wow. okay.",
    hook: 7, voice: 9, punch: 7,
    note: "posesif autentik, tapi detail fisiknya tipis dan ending datar.",
  },
  {
    text: "miss u. my cool side is ready, my warm side still smells like your shampoo and 2am anxiety. pick one, i'm not a hotel.",
    hook: 8, voice: 8, punch: 8,
    note: "cool/warm side kuat; 'not a hotel' generik, bisa dipakai objek lain.",
  },
  {
    text: "you awake? because i am. flat. on one side. where your skull lives rent-free. flip me or commit.",
    hook: 8, voice: 8, punch: 9,
    note: "ritme staccato enak, 'flip me or commit' tajam; kurang needy.",
  },
  {
    text: "hey stranger. you drooled on me, punched me into shape, then chose your phone. i saw your searches over your shoulder, btw.",
    hook: 9, voice: 8, punch: 8,
    note: "punch-into-shape sangat bantal; ancaman search history agak generik.",
  },
  {
    text: "u up? i kept your ear warm and your secrets muffled all night and this is the thanks i get: the floor?",
    hook: 8, voice: 9, punch: 7,
    note: "muffled secrets puitis; ending 'the floor?' kurang nendang.",
  },
  {
    text: "come back. i'm pre-dented, pre-warmed, and emotionally available in a way your ex never was.",
    hook: 8, voice: 7, punch: 8,
    note: "pre-dented/pre-warmed bagus; lelucon ex terlalu umum untuk juri.",
  },
  {
    text: "it's midnight and i'm lying here with your face imprint like a crime scene. return to the scene.",
    hook: 9, voice: 7, punch: 9,
    note: "crime scene memorable; suara teksnya kurang needy/posesif.",
  },
  {
    text: "u up? you flipped me for the cold side, got what you wanted, then left. i feel used in the most literal, foam-based way.",
    hook: 9, voice: 9, punch: 8,
    note: "cold side + foam-based spesifik; punchline menjelaskan leluconnya sendiri.",
  },
];

// Pemilihan: skor total rubrik tertinggi; seri dipecah oleh punchline,
// karena juri menilai humor dari satu baris dan kata terakhir yang
// menempel di ingatan. Varian terpilih harus lolos semua batas brief:
// satu baris, tidak kosong, maksimal 200 karakter.
function totalScore(v: (typeof variants)[number]): number {
  return v.hook + v.voice + v.punch;
}

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry text is empty");
  if (text.length > 200) {
    throw new Error(`entry text is ${text.length} chars, limit is 200`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry text must be one line");
  if (text.trim() !== text) {
    throw new Error("entry text must not have leading/trailing whitespace");
  }
}

for (const variant of variants) validate(variant.text);

const winner = [...variants].sort(
  (a, b) => totalScore(b) - totalScore(a) || b.punch - a.punch,
)[0];
validate(winner.text);

// Tulis entry ke direktori output kit. Mode file dipaksa 0644 sebelum
// exit: file output dengan mode lebih ketat pernah ditolak grader
// (entry tidak terbaca), jadi chmod eksplisit adalah bagian dari format.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, winner.text + "\n", "utf8");
chmodSync(outputPath, 0o644);

console.log(`wrote ${winner.text.length} chars to ${outputPath}`);
