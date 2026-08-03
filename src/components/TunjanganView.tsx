import React from 'react';
import { ShieldCheck, Award, Users, Utensils, ArrowUpRight } from 'lucide-react';
import { formatRupiah } from '../data/mockData';

export const TunjanganView: React.FC = () => {
  const tunjanganList = [
    {
      id: 'tukin',
      nama: 'Tunjangan Kinerja (Tukin)',
      deskripsi: 'Diberikan berdasarkan capaian Sasaran Kinerja Pegawai (SKP) dan absensi harian.',
      totalBulanIni: 485000000,
      icon: Award,
      color: 'bg-[#1a237e] text-white',
      badge: 'Berdasarkan Kelas Jabatan',
    },
    {
      id: 'keluarga',
      nama: 'Tunjangan Keluarga (Istri/Suami & Anak)',
      deskripsi: '10% untuk istri/suami dan 2% per anak (maksimal 2 anak) dari Gaji Pokok.',
      totalBulanIni: 142500000,
      icon: Users,
      color: 'bg-[#1b6d24] text-white',
      badge: 'Maksimal 2 Anak',
    },
    {
      id: 'jabatan',
      nama: 'Tunjangan Jabatan Struktural / Fungsional',
      deskripsi: 'Sesuai dengan jenjang jabatan struktural eselon atau jabatan fungsional ahli.',
      totalBulanIni: 215300000,
      icon: ShieldCheck,
      color: 'bg-[#000666] text-white',
      badge: 'Eselon & Fungsional',
    },
    {
      id: 'beras',
      nama: 'Tunjangan Beras (10 kg / jiwa)',
      deskripsi: 'Diberikan dalam bentuk uang setara harga beras resmi pemerintah per jiwa.',
      totalBulanIni: 62430000,
      icon: Utensils,
      color: 'bg-[#454652] text-white',
      badge: 'Rp 72.420 / jiwa',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#191c1d]">Rincian Tunjangan ASN</h2>
          <p className="text-sm text-[#454652] mt-1">
            Rekapitulasi tunjangan kinerja dan komponen tambahan yang dibayarkan bulan ini.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tunjanganList.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.id}
              className="bg-white border border-[#c6c5d4] rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${t.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#191c1d]">{t.nama}</h3>
                      <span className="inline-block px-2 py-0.5 rounded bg-[#f3f4f5] text-xs font-semibold text-[#454652] mt-1">
                        {t.badge}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#454652] mb-6">{t.deskripsi}</p>
              </div>

              <div className="pt-4 border-t border-[#e1e3e4] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#454652] uppercase tracking-wider">
                  Total Diberikan
                </span>
                <div className="flex items-center gap-1 font-mono text-lg font-bold text-[#000666]">
                  <span>{formatRupiah(t.totalBulanIni)}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1b6d24]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
