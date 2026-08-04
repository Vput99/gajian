import React from 'react';
import { Pegawai } from '../types';
import { formatRupiah } from '../data/mockData';
import { Building2, Landmark } from 'lucide-react';

interface BankClearingSummaryProps {
  pegawaiList: Pegawai[];
}

export const BankClearingSummary: React.FC<BankClearingSummaryProps> = ({ pegawaiList }) => {
  // Group only active employees as they are the ones receiving transfer
  const activePegawai = pegawaiList.filter(p => p.status === 'AKTIF');

  const bankGroups: Record<string, { count: number; total: number }> = {};

  activePegawai.forEach((peg) => {
    const bankName = peg.rekening?.bank || 'Lainnya';
    if (!bankGroups[bankName]) {
      bankGroups[bankName] = { count: 0, total: 0 };
    }
    bankGroups[bankName].count += 1;
    bankGroups[bankName].total += peg.gajiBersih;
  });

  const totalTransferKeseluruhan = Object.values(bankGroups).reduce((acc, curr) => acc + curr.total, 0);

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-3 gap-2">
        <div>
          <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Landmark className="w-4 h-4 text-indigo-600" /> Kebutuhan Kliring & Likuiditas Transfer Bank
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Ringkasan total dana yang perlu disiapkan bendahara di tiap-tiap rekening bank operasional pembayar.
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Kliring Aktif</span>
          <span className="text-sm font-extrabold text-indigo-600 font-mono">
            {formatRupiah(totalTransferKeseluruhan)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(bankGroups).map(([bankName, info]) => (
          <div key={bankName} className="bg-slate-50/50 hover:bg-slate-50 rounded-xl p-3.5 border border-slate-200/60 transition-colors flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex-shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-slate-900 block truncate">{bankName}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">{info.count} Pegawai</span>
              <span className="text-xs font-extrabold text-indigo-600 font-mono mt-0.5 block">
                {formatRupiah(info.total)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
