import React from 'react';
import { RekapBulanan } from '../types';
import { formatRupiah } from '../data/mockData';
import { Wallet, TrendingUp, Info, CheckCircle2, ShieldAlert } from 'lucide-react';

interface SummaryCardsProps {
  rekap: RekapBulanan;
  onCardClick?: (type: 'bruto' | 'potongan' | 'bersih') => void;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ rekap, onCardClick }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Bruto */}
      <div 
        onClick={() => onCardClick?.('bruto')}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col relative overflow-hidden group cursor-pointer hover:shadow-lg hover:border-indigo-200 transition-all duration-300"
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-50 rounded-full group-hover:scale-125 transition-transform duration-550 ease-out"></div>
        <div className="flex items-center gap-3 mb-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm">
            <Wallet className="w-5 h-5" />
          </div>
          <span className="text-sm font-semibold text-slate-500">Total Gaji Bruto</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 relative z-10 mt-auto tracking-tight">
          {formatRupiah(rekap.totalGajiBruto)}
        </h3>
        <p className="text-xs text-emerald-600 mt-1.5 flex items-center gap-1 relative z-10 font-bold bg-emerald-50 px-2 py-0.5 rounded-md w-fit border border-emerald-100/50">
          <TrendingUp className="w-3.5 h-3.5" />
          +{rekap.persentasePerubahanBruto}% bulan lalu
        </p>
      </div>

      {/* Total Potongan */}
      <div 
        onClick={() => onCardClick?.('potongan')}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col relative overflow-hidden group cursor-pointer hover:shadow-lg hover:border-rose-200 transition-all duration-300"
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-rose-50 rounded-full group-hover:scale-125 transition-transform duration-550 ease-out"></div>
        <div className="flex items-center gap-3 mb-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-sm">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <span className="text-sm font-semibold text-slate-500">Total Potongan Wajib</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 relative z-10 mt-auto tracking-tight">
          {formatRupiah(rekap.totalPotongan)}
        </h3>
        <p className="text-xs text-rose-700 mt-1.5 flex items-center gap-1 relative z-10 font-bold bg-rose-50 px-2 py-0.5 rounded-md w-fit border border-rose-100/50">
          <Info className="w-3.5 h-3.5" />
          {rekap.keteranganPotongan}
        </p>
      </div>

      {/* Total Bersih (Highlighted in Premium Indigo Gradient) */}
      <div 
        onClick={() => onCardClick?.('bersih')}
        className="bg-gradient-to-br from-indigo-700 to-indigo-900 text-white rounded-2xl border border-indigo-700 p-6 flex flex-col shadow-xl shadow-indigo-700/10 relative overflow-hidden group cursor-pointer hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
      >
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-indigo-500/15 rounded-full group-hover:scale-125 transition-transform duration-550 ease-out"></div>
        <div className="flex items-center gap-3 mb-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/10 shadow-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="text-sm font-semibold text-indigo-100">Total Gaji Bersih</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-white relative z-10 mt-auto tracking-tight font-sans">
          {formatRupiah(rekap.totalGajiBersih)}
        </h3>
        <p className="text-xs text-emerald-200 mt-1.5 relative z-10 font-bold bg-white/10 backdrop-blur-sm px-2.5 py-0.5 rounded-md w-fit border border-white/5">
          Telah ditransfer ke {rekap.jumlahPegawaiDitransfer} Pegawai
        </p>
      </div>
    </section>
  );
};
