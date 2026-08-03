import React from 'react';
import { ShieldAlert, HeartPulse, Shield, FileText, Info } from 'lucide-react';
import { formatRupiah } from '../data/mockData';

export const PotonganView: React.FC = () => {
  const potonganList = [
    {
      id: 'bpjs',
      nama: 'BPJS Kesehatan & Ketenagakerjaan',
      deskripsi: 'Potongan 1% dari gaji dasar untuk jaminan kesehatan pegawai dan keluarga.',
      totalBulanIni: 48500000,
      icon: HeartPulse,
      persen: '1% Pegawai (4% Instansi)',
    },
    {
      id: 'iwp',
      nama: 'Iuran Wajib Pegawai (IWP Taspen)',
      deskripsi: 'Iuran pensiun dan tabungan hari tua sebesar 10% (3.25% THT + 4.75% Pensiun + 2% Askes).',
      totalBulanIni: 82500000,
      icon: Shield,
      persen: '10% Gaji Pokok + Tunjangan Keluarga',
    },
    {
      id: 'pph21',
      nama: 'PPh Pasal 21 (Ditanggung Pemerintah)',
      deskripsi: 'Pajak penghasilan atas gaji dan tunjangan yang disubsidi dan ditanggung penuh oleh negara.',
      totalBulanIni: 54500000,
      icon: FileText,
      persen: 'Sesuai Tarif TER PP 58/2023',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#191c1d]">Rincian Potongan Wajib</h2>
          <p className="text-sm text-[#454652] mt-1">
            Daftar pemotongan resmi BPJS, IWP Taspen, dan PPh 21 dari total gaji bruto instansi.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#ffdad6] text-[#93000a] px-4 py-2 rounded-xl text-xs font-semibold">
          <Info className="w-4 h-4" />
          <span>Total Potongan Bulan Ini: {formatRupiah(185500000)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {potonganList.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.id}
              className="bg-white border border-[#c6c5d4] rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-[#ffdad6] text-[#ba1a1a]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#191c1d]">{p.nama}</h3>
                    <span className="inline-block px-2 py-0.5 rounded bg-[#f3f4f5] text-xs font-semibold text-[#ba1a1a] mt-1">
                      {p.persen}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[#454652] mb-6">{p.deskripsi}</p>
              </div>

              <div className="pt-4 border-t border-[#e1e3e4] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#454652] uppercase tracking-wider">
                  Total Dipotong
                </span>
                <span className="font-mono text-base font-bold text-[#ba1a1a]">
                  {formatRupiah(p.totalBulanIni)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
