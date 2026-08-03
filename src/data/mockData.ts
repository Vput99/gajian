import { RekapBulanan, Pegawai } from '../types';

export const PERIODE_LIST = [
  'Oktober 2023',
  'September 2023',
  'Agustus 2023',
];

export const PEGAWAI_OKTOBER: Pegawai[] = [
  // SDN 01 MERDEKA
  {
    id: 'peg-101',
    nip: '198001011999031002',
    nama: 'Agus Yudhoyono',
    jabatan: 'Guru Madya',
    golongan: 'IV/a',
    unitKerja: 'SDN 01 MERDEKA',
    status: 'AKTIF',
    gajiBersih: 7550000,
    gajiBruto: 8650000,
    potonganTotal: 1100000,
    rekening: {
      bank: 'Bank Mandiri Taspen',
      nomor: '121-00-9872631-0',
    },
    rincian: {
      gajiPokok: 4500000,
      tunjanganKeluarga: 450000,
      tunjanganJabatan: 1200000,
      tunjanganKinerja: 2000000,
      tunjanganBeras: 500000,
      potonganBpjs: 400000,
      potonganIwp: 350000,
      potonganPph21: 350000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-102',
    nip: '198305142005012003',
    nama: 'Rini Wulandari, S.Pd',
    jabatan: 'Guru Ahli Muda',
    golongan: 'III/c',
    unitKerja: 'SDN 01 MERDEKA',
    status: 'AKTIF',
    gajiBersih: 6420000,
    gajiBruto: 7350000,
    potonganTotal: 930000,
    rekening: {
      bank: 'Bank BRI',
      nomor: '0182-01-029381-50-2',
    },
    rincian: {
      gajiPokok: 3900000,
      tunjanganKeluarga: 390000,
      tunjanganJabatan: 860000,
      tunjanganKinerja: 1800000,
      tunjanganBeras: 400000,
      potonganBpjs: 330000,
      potonganIwp: 300000,
      potonganPph21: 300000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-103',
    nip: '197511201998021001',
    nama: 'Drs. Hendro Kusuma',
    jabatan: 'Kepala Sekolah',
    golongan: 'IV/b',
    unitKerja: 'SDN 01 MERDEKA',
    status: 'AKTIF',
    gajiBersih: 8950000,
    gajiBruto: 10250000,
    potonganTotal: 1300000,
    rekening: {
      bank: 'Bank Mandiri Taspen',
      nomor: '121-00-4829102-1',
    },
    rincian: {
      gajiPokok: 5200000,
      tunjanganKeluarga: 520000,
      tunjanganJabatan: 1800000,
      tunjanganKinerja: 2330000,
      tunjanganBeras: 400000,
      potonganBpjs: 450000,
      potonganIwp: 450000,
      potonganPph21: 400000,
      potonganLain: 0,
    },
  },
  // BIDANG KEPEGAWAIAN
  {
    id: 'peg-201',
    nip: '199205122018012001',
    nama: 'Siti Aminah',
    jabatan: 'Analis SDM Aparatur',
    golongan: 'III/a',
    unitKerja: 'BIDANG KEPEGAWAIAN',
    status: 'PENSIUN',
    gajiBersih: 5580000,
    gajiBruto: 6380000,
    potonganTotal: 800000,
    rekening: {
      bank: 'Bank Mandiri Taspen',
      nomor: '121-00-3349182-9',
    },
    rincian: {
      gajiPokok: 3400000,
      tunjanganKeluarga: 340000,
      tunjanganJabatan: 740000,
      tunjanganKinerja: 1500000,
      tunjanganBeras: 400000,
      potonganBpjs: 280000,
      potonganIwp: 270000,
      potonganPph21: 250000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-202',
    nip: '198807092011011005',
    nama: 'Bambang Hartono, S.STP',
    jabatan: 'Kepala Sub Bidang Mutasi',
    golongan: 'III/d',
    unitKerja: 'BIDANG KEPEGAWAIAN',
    status: 'AKTIF',
    gajiBersih: 7850000,
    gajiBruto: 8980000,
    potonganTotal: 1130000,
    rekening: {
      bank: 'Bank BNI',
      nomor: '0912837465',
    },
    rincian: {
      gajiPokok: 4300000,
      tunjanganKeluarga: 430000,
      tunjanganJabatan: 1500000,
      tunjanganKinerja: 2300000,
      tunjanganBeras: 450000,
      potonganBpjs: 380000,
      potonganIwp: 400000,
      potonganPph21: 350000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-203',
    nip: '199512012020012004',
    nama: 'Nadia Pratiwi, S.Kom',
    jabatan: 'Pranata Komputer Ahli Pertama',
    golongan: 'III/a',
    unitKerja: 'BIDANG KEPEGAWAIAN',
    status: 'AKTIF',
    gajiBersih: 5980000,
    gajiBruto: 6850000,
    potonganTotal: 870000,
    rekening: {
      bank: 'Bank Mandiri',
      nomor: '121-00-5561728-1',
    },
    rincian: {
      gajiPokok: 3500000,
      tunjanganKeluarga: 0,
      tunjanganJabatan: 850000,
      tunjanganKinerja: 2100000,
      tunjanganBeras: 400000,
      potonganBpjs: 300000,
      potonganIwp: 280000,
      potonganPph21: 290000,
      potonganLain: 0,
    },
  },
  // DINAS KESEHATAN (tambahan untuk fitur muat lebih banyak / pencarian)
  {
    id: 'peg-301',
    nip: '198504222010012002',
    nama: 'dr. Farah Lestari, Sp.A',
    jabatan: 'Dokter Spesialis Madya',
    golongan: 'IV/b',
    unitKerja: 'DINAS KESEHATAN',
    status: 'AKTIF',
    gajiBersih: 11450000,
    gajiBruto: 13100000,
    potonganTotal: 1650000,
    rekening: {
      bank: 'Bank Mandiri',
      nomor: '121-00-8819283-4',
    },
    rincian: {
      gajiPokok: 5500000,
      tunjanganKeluarga: 550000,
      tunjanganJabatan: 3100000,
      tunjanganKinerja: 3500000,
      tunjanganBeras: 450000,
      potonganBpjs: 550000,
      potonganIwp: 550000,
      potonganPph21: 550000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-302',
    nip: '199002152015021003',
    nama: 'Fajar Nugraha, S.Kep',
    jabatan: 'Perawat Ahli Muda',
    golongan: 'III/b',
    unitKerja: 'DINAS KESEHATAN',
    status: 'AKTIF',
    gajiBersih: 6150000,
    gajiBruto: 7050000,
    potonganTotal: 900000,
    rekening: {
      bank: 'Bank BRI',
      nomor: '0182-01-098234-50-1',
    },
    rincian: {
      gajiPokok: 3700000,
      tunjanganKeluarga: 370000,
      tunjanganJabatan: 980000,
      tunjanganKinerja: 1600000,
      tunjanganBeras: 400000,
      potonganBpjs: 310000,
      potonganIwp: 290000,
      potonganPph21: 300000,
      potonganLain: 0,
    },
  },
  {
    id: 'peg-303',
    nip: '198710102014032001',
    nama: 'Indah Permatasari, M.Si',
    jabatan: 'Analis Kesehatan',
    golongan: 'III/c',
    unitKerja: 'DINAS KESEHATAN',
    status: 'CUTI',
    gajiBersih: 6850000,
    gajiBruto: 7850000,
    potonganTotal: 1000000,
    rekening: {
      bank: 'Bank BNI',
      nomor: '0812938475',
    },
    rincian: {
      gajiPokok: 4100000,
      tunjanganKeluarga: 410000,
      tunjanganJabatan: 1040000,
      tunjanganKinerja: 1900000,
      tunjanganBeras: 400000,
      potonganBpjs: 350000,
      potonganIwp: 330000,
      potonganPph21: 320000,
      potonganLain: 0,
    },
  },
];

export const PEGAWAI_SEPTEMBER: Pegawai[] = PEGAWAI_OKTOBER.map((peg) => ({
  ...peg,
  gajiBersih: Math.round(peg.gajiBersih * 0.98),
  gajiBruto: Math.round(peg.gajiBruto * 0.98),
  potonganTotal: Math.round(peg.potonganTotal * 0.98),
}));

export const PEGAWAI_AGUSTUS: Pegawai[] = PEGAWAI_OKTOBER.map((peg) => ({
  ...peg,
  gajiBersih: Math.round(peg.gajiBersih * 0.96),
  gajiBruto: Math.round(peg.gajiBruto * 0.96),
  potonganTotal: Math.round(peg.potonganTotal * 0.96),
}));

export const REKAP_PERIODE: Record<string, RekapBulanan> = {
  'Oktober 2023': {
    periode: 'Oktober 2023',
    totalGajiBruto: 1450230000,
    persentasePerubahanBruto: 2.4,
    totalPotongan: 185500000,
    keteranganPotongan: 'BPJS, IWP, PPh21',
    totalGajiBersih: 1264730000,
    jumlahPegawaiDitransfer: 145,
    unitKerjaList: groupPegawaiByUnit(PEGAWAI_OKTOBER),
  },
  'September 2023': {
    periode: 'September 2023',
    totalGajiBruto: 1416240000,
    persentasePerubahanBruto: 1.8,
    totalPotongan: 181800000,
    keteranganPotongan: 'BPJS, IWP, PPh21',
    totalGajiBersih: 1234440000,
    jumlahPegawaiDitransfer: 144,
    unitKerjaList: groupPegawaiByUnit(PEGAWAI_SEPTEMBER),
  },
  'Agustus 2023': {
    periode: 'Agustus 2023',
    totalGajiBruto: 1391190000,
    persentasePerubahanBruto: 0.9,
    totalPotongan: 178500000,
    keteranganPotongan: 'BPJS, IWP, PPh21',
    totalGajiBersih: 1212690000,
    jumlahPegawaiDitransfer: 142,
    unitKerjaList: groupPegawaiByUnit(PEGAWAI_AGUSTUS),
  },
};

export function groupPegawaiByUnit(pegawaiList: Pegawai[]) {
  const map: Record<string, Pegawai[]> = {};
  for (const p of pegawaiList) {
    if (!map[p.unitKerja]) {
      map[p.unitKerja] = [];
    }
    map[p.unitKerja].push(p);
  }
  return Object.entries(map).map(([namaUnit, pegawai]) => {
    const totalGajiBersihUnit = pegawai.reduce((acc, curr) => acc + curr.gajiBersih, 0);
    return {
      namaUnit,
      pegawai,
      totalGajiBersihUnit,
    };
  });
}

export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp ${formatted}`;
}
