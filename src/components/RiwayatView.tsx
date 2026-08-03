import React from 'react';
import { REKAP_PERIODE, formatRupiah } from '../data/mockData';
import { Calendar, Download, TrendingUp, Users, CheckCircle2 } from 'lucide-react';

interface RiwayatViewProps {
  onSelectPeriode: (periode: string) => void;
}

export const RiwayatView: React.FC<RiwayatViewProps> = ({ onSelectPeriode }) => {
  const listPeriode = Object.values(REKAP_PERIODE);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#191c1d]">Riwayat Rekapitulasi Gaji</h2>
          <p className="text-sm text-[#454652] mt-1">
            Arsip pembayaran gaji bulanan dan bukti transfer seluruh pegawai instansi dari periode sebelumnya.
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#c6c5d4] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#f3f4f5] border-b border-[#c6c5d4]">
              <tr>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652]">Periode</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-right">Total Bruto</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-right">Total Potongan</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-right">Total Bersih</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-center">Pegawai</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-center">Status</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c6c5d4]">
              {listPeriode.map((item) => (
                <tr key={item.periode} className="hover:bg-[#f8f9fa] transition-colors">
                  <td className="p-4 font-bold text-sm text-[#000666]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#454652]" />
                      <span>{item.periode}</span>
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono text-sm font-medium text-[#191c1d]">
                    {formatRupiah(item.totalGajiBruto)}
                  </td>
                  <td className="p-4 text-right font-mono text-sm font-medium text-[#ba1a1a]">
                    - {formatRupiah(item.totalPotongan)}
                  </td>
                  <td className="p-4 text-right font-mono text-sm font-bold text-[#000666]">
                    {formatRupiah(item.totalGajiBersih)}
                  </td>
                  <td className="p-4 text-center text-sm font-medium text-[#454652]">
                    <div className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{item.jumlahPegawaiDitransfer}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#a0f399]/40 text-[#1b6d24] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Selesai Ditransfer</span>
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onSelectPeriode(item.periode)}
                      className="px-3 py-1.5 bg-[#000666] text-white rounded-lg text-xs font-semibold hover:bg-[#1a237e] transition-colors shadow-xs"
                    >
                      Lihat Rekap
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
