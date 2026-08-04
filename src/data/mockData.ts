import { RekapBulanan, Pegawai } from '../types';

export const PERIODE_LIST = [
  'Agustus 2026',
  'Juli 2026',
  'Juni 2026',
];

export const PEGAWAI_OKTOBER: Pegawai[] = [
  // PPPK Dinas Pendidikan
  {
    id: 'peg-pppk-1',
    nip: '196610102025211001',
    nama: 'KUWAT',
    jabatan: 'PPPK Guru',
    golongan: 'IX',
    unitKerja: 'PPPK Dinas Pendidikan',
    status: 'AKTIF',
    gajiBersih: 3823000,
    gajiBruto: 3836000,
    potonganTotal: 13000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067210081',
    },
    rincian: {
      gajiPokok: 3000000,
      tunjanganKeluarga: 300000,
      tunjanganJabatan: 200000,
      tunjanganKinerja: 150000,
      tunjanganBeras: 186000,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 13000,
    },
  },
  {
    id: 'peg-pppk-2',
    nip: '196805202025212003',
    nama: 'MAMIK SULISTIYOWATI',
    jabatan: 'PPPK Guru',
    golongan: 'IX',
    unitKerja: 'PPPK Dinas Pendidikan',
    status: 'AKTIF',
    gajiBersih: 3310100,
    gajiBruto: 3323100,
    potonganTotal: 13000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752030',
    },
    rincian: {
      gajiPokok: 2800000,
      tunjanganKeluarga: 120000,
      tunjanganJabatan: 150000,
      tunjanganKinerja: 100000,
      tunjanganBeras: 153100,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 13000,
    },
  },

  // PPPK Dinas Pendidikan tahun 2025
  {
    id: 'peg-pppk-3',
    nip: '197210012025211003',
    nama: "RIFA'I",
    jabatan: 'PPPK Teknis',
    golongan: 'IX',
    unitKerja: 'PPPK Dinas Pendidikan tahun 2025',
    status: 'AKTIF',
    gajiBersih: 3857555,
    gajiBruto: 3969800,
    potonganTotal: 112245,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067207661',
    },
    rincian: {
      gajiPokok: 3100000,
      tunjanganKeluarga: 220000,
      tunjanganJabatan: 250000,
      tunjanganKinerja: 200000,
      tunjanganBeras: 199800,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 112245,
    },
  },
  {
    id: 'peg-pppk-4',
    nip: '197402012025211009',
    nama: 'SUKIRNO',
    jabatan: 'PPPK Teknis',
    golongan: 'IX',
    unitKerja: 'PPPK Dinas Pendidikan tahun 2025',
    status: 'AKTIF',
    gajiBersih: 3310100,
    gajiBruto: 3323100,
    potonganTotal: 13000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067290246',
    },
    rincian: {
      gajiPokok: 2800000,
      tunjanganKeluarga: 120000,
      tunjanganJabatan: 150000,
      tunjanganKinerja: 100000,
      tunjanganBeras: 153100,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 13000,
    },
  },

  // PPPK SD Kec. Lowokwaru
  {
    id: 'peg-pppk-5',
    nip: '197503242025212005',
    nama: 'FARIDAYANI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Lowokwaru',
    status: 'AKTIF',
    gajiBersih: 3857555,
    gajiBruto: 3969800,
    potonganTotal: 112245,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752465',
    },
    rincian: {
      gajiPokok: 3100000,
      tunjanganKeluarga: 220000,
      tunjanganJabatan: 250000,
      tunjanganKinerja: 200000,
      tunjanganBeras: 199800,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 112245,
    },
  },
  {
    id: 'peg-pppk-6',
    nip: '197607152025211007',
    nama: 'MUSTAJIB ARIF',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Lowokwaru',
    status: 'AKTIF',
    gajiBersih: 3727100,
    gajiBruto: 3836000,
    potonganTotal: 108900,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0062909409',
    },
    rincian: {
      gajiPokok: 3000000,
      tunjanganKeluarga: 200000,
      tunjanganJabatan: 230000,
      tunjanganKinerja: 180000,
      tunjanganBeras: 226000,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 108900,
    },
  },

  // PPPK SD Kec. Klojen
  {
    id: 'peg-pppk-7',
    nip: '197709292025211006',
    nama: 'YUSAK WIBOWO',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Klojen',
    status: 'AKTIF',
    gajiBersih: 1927200,
    gajiBruto: 3702200,
    potonganTotal: 1775000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067753003',
    },
    rincian: {
      gajiPokok: 2900000,
      tunjanganKeluarga: 180000,
      tunjanganJabatan: 210000,
      tunjanganKinerja: 160000,
      tunjanganBeras: 252200,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 1775000,
    },
  },
  {
    id: 'peg-pppk-8',
    nip: '197710042025212007',
    nama: 'RINAWATI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Klojen',
    status: 'AKTIF',
    gajiBersih: 3068000,
    gajiBruto: 3836000,
    potonganTotal: 768000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752759',
    },
    rincian: {
      gajiPokok: 3000000,
      tunjanganKeluarga: 200000,
      tunjanganJabatan: 230000,
      tunjanganKinerja: 180000,
      tunjanganBeras: 226000,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 768000,
    },
  },

  // PPPK SD Kec. Blimbing
  {
    id: 'peg-pppk-9',
    nip: '197712012025211007',
    nama: 'DAMIANUS AGUNG WIBOWO',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Blimbing',
    status: 'AKTIF',
    gajiBersih: 3310100,
    gajiBruto: 3323100,
    potonganTotal: 13000,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067005171',
    },
    rincian: {
      gajiPokok: 2800000,
      tunjanganKeluarga: 120000,
      tunjanganJabatan: 150000,
      tunjanganKinerja: 100000,
      tunjanganBeras: 153100,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 13000,
    },
  },
  {
    id: 'peg-pppk-10',
    nip: '197805042025212010',
    nama: 'HERMINIRAWATI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Blimbing',
    status: 'AKTIF',
    gajiBersih: 3727100,
    gajiBruto: 3836000,
    potonganTotal: 108900,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067753038',
    },
    rincian: {
      gajiPokok: 3000000,
      tunjanganKeluarga: 200000,
      tunjanganJabatan: 230000,
      tunjanganKinerja: 180000,
      tunjanganBeras: 226000,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 108900,
    },
  },

  // PPPK SD Kec. Kedungkandang
  {
    id: 'peg-pppk-11',
    nip: '197805272025212007',
    nama: 'ANY MEFIANA',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Kedungkandang',
    status: 'AKTIF',
    gajiBersih: 1225023,
    gajiBruto: 3323100,
    potonganTotal: 2098077,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752806',
    },
    rincian: {
      gajiPokok: 2800000,
      tunjanganKeluarga: 120000,
      tunjanganJabatan: 150000,
      tunjanganKinerja: 100000,
      tunjanganBeras: 153100,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 2098077,
    },
  },
  {
    id: 'peg-pppk-12',
    nip: '197806102025212009',
    nama: 'RINDAWATI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Kedungkandang',
    status: 'AKTIF',
    gajiBersih: 1322500,
    gajiBruto: 3836000,
    potonganTotal: 2513500,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752601',
    },
    rincian: {
      gajiPokok: 3000000,
      tunjanganKeluarga: 200000,
      tunjanganJabatan: 230000,
      tunjanganKinerja: 180000,
      tunjanganBeras: 226000,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 2513500,
    },
  },

  // PPPK SD Kec. Sukun
  {
    id: 'peg-pppk-13',
    nip: '197403252025212007',
    nama: 'ERMAWATI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Sukun',
    status: 'AKTIF',
    gajiBersih: 3652555,
    gajiBruto: 3969800,
    potonganTotal: 317245,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0060030030',
    },
    rincian: {
      gajiPokok: 3100000,
      tunjanganKeluarga: 220000,
      tunjanganJabatan: 250000,
      tunjanganKinerja: 200000,
      tunjanganBeras: 199800,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 317245,
    },
  },
  {
    id: 'peg-pppk-14',
    nip: '197810152025212010',
    nama: 'WIDYA ARDHINI',
    jabatan: 'PPPK Guru SD',
    golongan: 'IX',
    unitKerja: 'PPPK SD Kec. Sukun',
    status: 'AKTIF',
    gajiBersih: 3580555,
    gajiBruto: 3969800,
    potonganTotal: 389245,
    rekening: {
      bank: 'Bank Jatim',
      nomor: '0067752309',
    },
    rincian: {
      gajiPokok: 3100000,
      tunjanganKeluarga: 220000,
      tunjanganJabatan: 250000,
      tunjanganKinerja: 200000,
      tunjanganBeras: 199800,
      potonganBpjs: 0,
      potonganIwp: 0,
      potonganPph21: 0,
      potonganLain: 389245,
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

// Calculate dynamic totals for the periods so everything matches perfectly!
const buildRekapPeriode = (periode: string, pegawaiList: Pegawai[], percentage: number): RekapBulanan => {
  const totalGajiBruto = pegawaiList.reduce((acc, curr) => acc + curr.gajiBruto, 0);
  const totalPotongan = pegawaiList.reduce((acc, curr) => acc + curr.potonganTotal, 0);
  const totalGajiBersih = pegawaiList.reduce((acc, curr) => acc + curr.gajiBersih, 0);
  const jumlahPegawaiDitransfer = pegawaiList.filter(p => p.status === 'AKTIF').length;

  return {
    periode,
    totalGajiBruto,
    persentasePerubahanBruto: percentage,
    totalPotongan,
    keteranganPotongan: 'KORPRI, SOSIAL, ZEKAT, DLL',
    totalGajiBersih,
    jumlahPegawaiDitransfer,
    unitKerjaList: groupPegawaiByUnit(pegawaiList),
  };
};

export const REKAP_PERIODE: Record<string, RekapBulanan> = {
  'Agustus 2026': buildRekapPeriode('Agustus 2026', PEGAWAI_OKTOBER, 2.4),
  'Juli 2026': buildRekapPeriode('Juli 2026', PEGAWAI_SEPTEMBER, 1.8),
  'Juni 2026': buildRekapPeriode('Juni 2026', PEGAWAI_AGUSTUS, 0.9),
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
