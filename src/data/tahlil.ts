// Susunan tahlil: teks Arab & Latin dari Quran NU Online (src/data/tahlil-nu.json,
// diperbarui lewat `npm run sync:tahlil`). Judul, bagian, jumlah bacaan, dan makna
// ringkas di bawah ini ditulis sendiri — bukan salinan terjemah NU Online.
import nu from "./tahlil-nu.json";

export const TAHLIL_SOURCE = {
  name: "Quran NU Online",
  url: nu.source,
  fetchedAt: nu.fetchedAt,
};

export type Section = { id: string; title: string; arabic: string; note: string };

export const SECTIONS: Section[] = [
  { id: "hadiah", title: "Hadiah Al-Fatihah", arabic: "الإهداء", note: "Mengawali dengan menghadiahkan Al-Fatihah kepada Rasulullah ﷺ, para kekasih Allah, dan ahli kubur." },
  { id: "qul", title: "Tiga Qul", arabic: "المعوّذات", note: "Al-Ikhlas, Al-Falaq, dan An-Nas, masing-masing ditutup dengan tahlil dan takbir." },
  { id: "ayat", title: "Al-Fatihah & ayat pilihan", arabic: "آيات مختارة", note: "Al-Fatihah, awal Al-Baqarah, ayat tauhid, Ayat Kursi, dan penutup Al-Baqarah." },
  { id: "rahmat", title: "Rahmat & shalawat", arabic: "الصلوات", note: "Memohon rahmat, lalu shalawat kepada Nabi ﷺ serta doa untuk ahlul bait dan sahabat." },
  { id: "dzikir", title: "Dzikir tahlil", arabic: "التهليل", note: "Inti tahlilan: istighfar, kalimat Lā ilāha illallāh, tasbih, dan shalawat." },
  { id: "doa", title: "Doa tahlil", arabic: "الدعاء", note: "Menghadiahkan pahala bacaan dan memohon ampunan bagi ahli kubur." },
];

type Meta = { section: string; title: string; count?: number; ref?: string; makna: string; names?: boolean };

const META: Record<number, Meta> = {
  1: { section: "hadiah", title: "Kepada Rasulullah ﷺ", makna: "Al-Fatihah dihadiahkan kepada Nabi Muhammad ﷺ beserta keluarga, istri, anak, dan keturunan beliau." },
  2: { section: "hadiah", title: "Kepada para nabi, wali & ulama", makna: "Lalu kepada para nabi, rasul, wali, syuhada, orang saleh, sahabat, tabi’in, ulama, malaikat muqarrabin, Syekh Abdul Qadir al-Jilani, dan para pendiri NU." },
  3: { section: "hadiah", title: "Kepada seluruh ahli kubur", makna: "Kepada seluruh muslimin dan mukminin yang telah wafat di mana pun, khususnya orang tua, leluhur, para guru, dan siapa pun yang menjadi sebab kita berkumpul." },
  4: { section: "hadiah", title: "Kepada almarhum/almarhumah", names: true, makna: "Khusus kepada nama-nama yang disebut dalam majelis ini. Semoga Allah merahmati dan mengampuni mereka." },
  5: { section: "qul", title: "Surat Al-Ikhlas", count: 3, ref: "QS Al-Ikhlas 1–4", makna: "Penegasan keesaan Allah: Dia tempat bergantung, tidak beranak dan tidak diperanakkan, tiada yang setara dengan-Nya." },
  6: { section: "qul", title: "Tahlil & takbir", makna: "Tiada tuhan selain Allah, dan Allah Mahabesar." },
  7: { section: "qul", title: "Surat Al-Falaq", ref: "QS Al-Falaq 1–5", makna: "Berlindung kepada Tuhan waktu subuh dari kejahatan makhluk, gelap malam, tukang sihir, dan pendengki." },
  8: { section: "qul", title: "Tahlil & takbir", makna: "Tiada tuhan selain Allah, dan Allah Mahabesar." },
  9: { section: "qul", title: "Surat An-Nas", ref: "QS An-Nas 1–6", makna: "Berlindung kepada Tuhan, Raja, dan Sesembahan manusia dari bisikan yang bersembunyi, dari jin dan manusia." },
  10: { section: "qul", title: "Tahlil & takbir", makna: "Tiada tuhan selain Allah, dan Allah Mahabesar." },
  11: { section: "ayat", title: "Surat Al-Fatihah", ref: "QS Al-Fatihah 1–7", makna: "Pujian kepada Allah, pengakuan hanya kepada-Nya kita menyembah dan memohon, serta doa agar ditunjukkan jalan yang lurus." },
  12: { section: "ayat", title: "Awal Surat Al-Baqarah", ref: "QS Al-Baqarah 1–5", makna: "Al-Qur’an sebagai petunjuk bagi orang bertakwa: yang beriman kepada yang gaib, mendirikan salat, berinfak, dan yakin akan akhirat." },
  13: { section: "ayat", title: "Ayat tauhid", ref: "QS Al-Baqarah 163", makna: "Tuhan kalian adalah Tuhan Yang Esa; tiada tuhan selain Dia, Yang Maha Pengasih lagi Maha Penyayang." },
  14: { section: "ayat", title: "Ayat Kursi", ref: "QS Al-Baqarah 255", makna: "Keagungan Allah Yang Mahahidup dan terus mengurus makhluk-Nya; tak pernah mengantuk, ilmu dan kekuasaan-Nya meliputi langit dan bumi." },
  15: { section: "ayat", title: "Penutup Surat Al-Baqarah", ref: "QS Al-Baqarah 284–286", makna: "Segala yang ada milik Allah; iman para rasul dan orang beriman; Allah tidak membebani melebihi kemampuan. Ditutup doa memohon maaf, ampunan, dan rahmat (bagian akhirnya diulang 7×)." },
  16: { section: "rahmat", title: "Irhamna", count: 7, makna: "Rahmatilah kami, wahai Zat Yang Paling Penyayang di antara para penyayang." },
  17: { section: "rahmat", title: "Rahmat untuk ahlul bait", ref: "QS Hud 73", makna: "Rahmat dan berkah Allah tercurah atas kalian, wahai ahlul bait. Sungguh Dia Maha Terpuji lagi Mahamulia." },
  18: { section: "rahmat", title: "Kesucian ahlul bait", ref: "QS Al-Ahzab 33", makna: "Allah berkehendak menghilangkan noda dari ahlul bait dan menyucikan mereka sesuci-sucinya." },
  19: { section: "rahmat", title: "Perintah bershalawat", ref: "QS Al-Ahzab 56", makna: "Allah dan malaikat-Nya bershalawat kepada Nabi; wahai orang beriman, bershalawatlah dan ucapkan salam kepadanya." },
  20: { section: "rahmat", title: "Shalawat “Nūril hudā”", makna: "Shalawat terbaik bagi makhluk paling bahagia, sang cahaya petunjuk, sebanyak ilmu dan kalimat Allah." },
  21: { section: "rahmat", title: "Shalawat “Syamsid ḍuḥā”", makna: "Shalawat yang sama, menyebut Nabi ﷺ sebagai matahari waktu dhuha." },
  22: { section: "rahmat", title: "Shalawat “Badrid dujā”", makna: "Shalawat yang sama, menyebut Nabi ﷺ sebagai purnama di tengah gelap." },
  23: { section: "rahmat", title: "Taradhi sahabat", makna: "Salam dan semoga Allah meridai seluruh sahabat Rasulullah." },
  24: { section: "dzikir", title: "Hasbunallah", ref: "QS Ali Imran 173 · Al-Anfal 40", makna: "Cukuplah Allah bagi kami, sebaik-baik pelindung, sebaik-baik penolong." },
  25: { section: "dzikir", title: "Hauqalah", makna: "Tiada daya dan kekuatan kecuali dengan pertolongan Allah Yang Mahatinggi lagi Mahaagung." },
  26: { section: "dzikir", title: "Istighfar", count: 3, makna: "Aku memohon ampun kepada Allah Yang Mahaagung." },
  27: { section: "dzikir", title: "Afḍaluż żikri", makna: "Ketahuilah, dzikir paling utama adalah Lā ilāha illallāh — tiada tuhan selain Allah, Yang Mahahidup dan ada." },
  28: { section: "dzikir", title: "Ḥayyun ma‘būd", makna: "Tiada tuhan selain Allah, Yang Mahahidup dan disembah." },
  29: { section: "dzikir", title: "Ḥayyun bāqī", makna: "Tiada tuhan selain Allah, Yang Mahahidup dan kekal." },
  30: { section: "dzikir", title: "Tahlil", count: 100, makna: "Tiada tuhan selain Allah. Inti majelis — dari kalimat inilah nama “tahlilan” berasal." },
  31: { section: "dzikir", title: "Shalawat", count: 2, makna: "Ya Allah, limpahkan shalawat dan salam kepada junjungan kami, Nabi Muhammad." },
  32: { section: "dzikir", title: "Tasbih sebanyak makhluk", count: 7, makna: "Mahasuci Allah sebanyak seluruh makhluk yang Dia ciptakan." },
  33: { section: "dzikir", title: "Tasbih & tahmid", count: 33, makna: "Mahasuci Allah dengan segala puji-Nya; Mahasuci Allah Yang Mahaagung." },
  34: { section: "dzikir", title: "Shalawat untuk kekasih Allah", count: 2, makna: "Ya Allah, limpahkan shalawat dan salam kepada kekasih-Mu, Nabi Muhammad, beserta keluarga dan sahabatnya." },
  35: { section: "dzikir", title: "Shalawat penutup", makna: "Shalawat, berkah, dan salam bagi Nabi ﷺ, keluarga, dan seluruh sahabat." },
  36: { section: "doa", title: "Pembuka doa", makna: "Ta‘awudz, basmalah, dan pujian setinggi-tingginya kepada Allah atas nikmat-Nya, lalu shalawat." },
  37: { section: "doa", title: "Menghadiahkan pahala", makna: "Ya Allah, terimalah dan sampaikan pahala Al-Qur’an, tahlil, tasbih, istighfar, dan shalawat yang kami baca kepada Nabi ﷺ, para kekasih-Mu, seluruh ahli kubur, dan khususnya yang menjadi sebab majelis ini." },
  38: { section: "doa", title: "Ampunan bagi ahli kubur", makna: "Ya Allah, ampuni, rahmati, maafkan mereka, dan turunkan rahmat serta ampunan bagi ahli kubur ahli kalimat tauhid." },
  39: { section: "doa", title: "Doa penutup", makna: "Tunjukkan kami yang benar sebagai kebenaran dan yang batil sebagai kebatilan; berilah kebaikan dunia dan akhirat. Ditutup tasbih, salam kepada para rasul, hamdalah, dan Al-Fatihah." },
};

export type TahlilItem = Meta & {
  number: number;
  ar: string;
  latin: string;
  fullOnly: boolean;
};

// Angka pengulangan ditampilkan sebagai lencana, jadi penanda “×٣” / “3x” di ujung teks dibuang.
const trimArCount = (s: string) => s.replace(/\s*×\s*[٠-٩0-9]+\s*$/, "");
const trimLatinCount = (s: string) => s.replace(/\s+\d+\s*x\.?\s*$/i, "");

export const TAHLIL: TahlilItem[] = nu.items.map((it) => {
  const meta = META[it.number];
  if (!meta) throw new Error(`Bacaan tahlil nomor ${it.number} belum punya metadata di tahlil.ts`);
  return {
    ...meta,
    number: it.number,
    fullOnly: it.fullOnly,
    ar: meta.count ? trimArCount(it.ar) : it.ar,
    latin: meta.count ? trimLatinCount(it.latin) : it.latin,
  };
});

// Daftar dzikir untuk tasbih digital (teks pendek, umum dibaca).
export const DZIKIR = [
  { id: "tahlil", label: "Tahlil", ar: "لَا إِلٰهَ إِلَّا اللهُ", latin: "Lā ilāha illallāh", target: 100 },
  { id: "tasbih", label: "Tasbih", ar: "سُبْحَانَ اللهِ", latin: "Subḥānallāh", target: 33 },
  { id: "tahmid", label: "Tahmid", ar: "اَلْحَمْدُ لِلّٰهِ", latin: "Alḥamdulillāh", target: 33 },
  { id: "takbir", label: "Takbir", ar: "اَللهُ أَكْبَرُ", latin: "Allāhu akbar", target: 33 },
  { id: "istighfar", label: "Istighfar", ar: "أَسْتَغْفِرُ اللهَ الْعَظِيْمَ", latin: "Astaghfirullāhal ‘aẓīm", target: 100 },
  { id: "shalawat", label: "Shalawat", ar: "اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ", latin: "Allāhumma ṣalli ‘alā sayyidinā Muḥammad", target: 100 },
  { id: "irhamna", label: "Irhamna", ar: "اِرْحَمْنَا يَا أَرْحَمَ الرَّاحِمِيْنَ", latin: "Irḥamnā yā arḥamar rāḥimīn", target: 7 },
  { id: "hauqalah", label: "Hauqalah", ar: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ", latin: "Lā ḥaula wa lā quwwata illā billāh", target: 33 },
];
