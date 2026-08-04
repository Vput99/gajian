export type StatusPegawai = 'AKTIF' | 'PENSIUN' | 'CUTI' | 'MUTASI';

export interface RincianGaji {
  gajiPokok: number;
  tunjanganKeluarga: number;
  tunjanganJabatan: number;
  tunjanganKinerja: number;
  tunjanganBeras: number;
  potonganBpjs: number;
  potonganIwp: number;
  potonganPph21: number;
  potonganLain: number;
}

export interface Pegawai {
  id: string;
  nip: string;
  nama: string;
  jabatan: string;
  golongan: string;
  unitKerja: string;
  status: StatusPegawai;
  gajiBersih: number;
  gajiBruto: number;
  potonganTotal: number;
  rekening: {
    bank: string;
    nomor: string;
  };
  rincian: RincianGaji;
}

export interface UnitKerjaGroup {
  namaUnit: string;
  pegawai: Pegawai[];
  totalGajiBersihUnit: number;
}

export interface RekapBulanan {
  periode: string;
  totalGajiBruto: number;
  persentasePerubahanBruto: number; // e.g. 2.4
  totalPotongan: number;
  keteranganPotongan: string;
  totalGajiBersih: number;
  jumlahPegawaiDitransfer: number;
  unitKerjaList: UnitKerjaGroup[];
}

export type NavItem = 'dashboard' | 'riwayat' | 'tunjangan' | 'potongan' | 'laporan' | 'slip' | 'rekap-instansi';
