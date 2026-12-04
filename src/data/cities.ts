// Kota untuk jadwal salat. Tambahkan kota baru di sini.
export type City = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  zone: "Asia/Jakarta" | "Asia/Makassar" | "Asia/Jayapura";
  label: "WIB" | "WITA" | "WIT";
};

const WIB = { zone: "Asia/Jakarta", label: "WIB" } as const;
const WITA = { zone: "Asia/Makassar", label: "WITA" } as const;
const WIT = { zone: "Asia/Jayapura", label: "WIT" } as const;

export const CITIES: City[] = [
  { id: "jakarta", name: "Jakarta", latitude: -6.2088, longitude: 106.8456, ...WIB },
  { id: "bogor", name: "Bogor", latitude: -6.5971, longitude: 106.806, ...WIB },
  { id: "depok", name: "Depok", latitude: -6.4025, longitude: 106.7942, ...WIB },
  { id: "tangerang", name: "Tangerang", latitude: -6.1783, longitude: 106.6319, ...WIB },
  { id: "bekasi", name: "Bekasi", latitude: -6.2383, longitude: 106.9756, ...WIB },
  { id: "serang", name: "Serang", latitude: -6.1204, longitude: 106.1503, ...WIB },
  { id: "bandung", name: "Bandung", latitude: -6.9175, longitude: 107.6191, ...WIB },
  { id: "cirebon", name: "Cirebon", latitude: -6.732, longitude: 108.5523, ...WIB },
  { id: "tasikmalaya", name: "Tasikmalaya", latitude: -7.3274, longitude: 108.2207, ...WIB },
  { id: "semarang", name: "Semarang", latitude: -6.9667, longitude: 110.4167, ...WIB },
  { id: "solo", name: "Surakarta", latitude: -7.5755, longitude: 110.8243, ...WIB },
  { id: "yogyakarta", name: "Yogyakarta", latitude: -7.7956, longitude: 110.3695, ...WIB },
  { id: "surabaya", name: "Surabaya", latitude: -7.2575, longitude: 112.7521, ...WIB },
  { id: "malang", name: "Malang", latitude: -7.9666, longitude: 112.6326, ...WIB },
  { id: "kediri", name: "Kediri", latitude: -7.848, longitude: 112.0178, ...WIB },
  { id: "jember", name: "Jember", latitude: -8.1724, longitude: 113.6995, ...WIB },
  { id: "banda-aceh", name: "Banda Aceh", latitude: 5.5483, longitude: 95.3238, ...WIB },
  { id: "medan", name: "Medan", latitude: 3.5952, longitude: 98.6722, ...WIB },
  { id: "padang", name: "Padang", latitude: -0.9471, longitude: 100.4172, ...WIB },
  { id: "pekanbaru", name: "Pekanbaru", latitude: 0.5071, longitude: 101.4478, ...WIB },
  { id: "jambi", name: "Jambi", latitude: -1.6101, longitude: 103.6131, ...WIB },
  { id: "palembang", name: "Palembang", latitude: -2.9761, longitude: 104.7754, ...WIB },
  { id: "bengkulu", name: "Bengkulu", latitude: -3.7928, longitude: 102.2608, ...WIB },
  { id: "bandar-lampung", name: "Bandar Lampung", latitude: -5.3971, longitude: 105.2668, ...WIB },
  { id: "batam", name: "Batam", latitude: 1.0456, longitude: 104.0305, ...WIB },
  { id: "pontianak", name: "Pontianak", latitude: -0.0263, longitude: 109.3425, ...WIB },
  { id: "palangka-raya", name: "Palangka Raya", latitude: -2.2161, longitude: 113.914, ...WIB },
  { id: "banjarmasin", name: "Banjarmasin", latitude: -3.3194, longitude: 114.5908, ...WITA },
  { id: "balikpapan", name: "Balikpapan", latitude: -1.2379, longitude: 116.8529, ...WITA },
  { id: "samarinda", name: "Samarinda", latitude: -0.5022, longitude: 117.1536, ...WITA },
  { id: "denpasar", name: "Denpasar", latitude: -8.65, longitude: 115.2167, ...WITA },
  { id: "mataram", name: "Mataram", latitude: -8.5833, longitude: 116.1167, ...WITA },
  { id: "kupang", name: "Kupang", latitude: -10.1772, longitude: 123.607, ...WITA },
  { id: "makassar", name: "Makassar", latitude: -5.1477, longitude: 119.4327, ...WITA },
  { id: "palu", name: "Palu", latitude: -0.8917, longitude: 119.8707, ...WITA },
  { id: "kendari", name: "Kendari", latitude: -3.9985, longitude: 122.5129, ...WITA },
  { id: "manado", name: "Manado", latitude: 1.4748, longitude: 124.8421, ...WITA },
  { id: "gorontalo", name: "Gorontalo", latitude: 0.5435, longitude: 123.0568, ...WITA },
  { id: "ambon", name: "Ambon", latitude: -3.6954, longitude: 128.1814, ...WIT },
  { id: "ternate", name: "Ternate", latitude: 0.7833, longitude: 127.3667, ...WIT },
  { id: "sorong", name: "Sorong", latitude: -0.8762, longitude: 131.2558, ...WIT },
  { id: "jayapura", name: "Jayapura", latitude: -2.5337, longitude: 140.7181, ...WIT },
];
