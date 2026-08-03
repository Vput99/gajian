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
        className="bg-[#f8f9fa] rounded-xl border border-[#c6c5d4] p-6 flex flex-col relative overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300"
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#1a237e] rounded-full opacity-20 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="flex items-center gap-2 mb-2 relative z-10">
          <div className="w-8 h-8 rounded-full bg-[#1a237e] flex items-center justify-center text-[#8690ee]">
            <Wallet className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-[#454652]">Total Gaji Bruto</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-[#191c1d] relative z-10 mt-auto tracking-tight">
          {formatRupiah(rekap.totalGajiBruto)}
        </h3>
        <p className="text-xs text-[#1b6d24] mt-1 flex items-center gap-1 relative z-10 font-medium">
          <TrendingUp className="w-4 h-4" /> 
          +{rekap.persentasePerubahanBruto}% bulan lalu
        </p>
      </div>

      {/* Total Potongan */}
      <div 
        onClick={() => onCardClick?.('potongan')}
        className="bg-[#f8f9fa] rounded-xl border border-[#c6c5d4] p-6 flex flex-col relative overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300"
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#ffdad6] rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="flex items-center gap-2 mb-2 relative z-10">
          <div className="w-8 h-8 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#93000a]">
            <ShieldAlert className="w-4 h-4 text-[#ba1a1a]" />
          </div>
          <span className="text-sm font-medium text-[#454652]">Total Potongan</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-[#191c1d] relative z-10 mt-auto tracking-tight">
          {formatRupiah(rekap.totalPotongan)}
        </h3>
        <p className="text-xs text-[#ba1a1a] mt-1 flex items-center gap-1 relative z-10 font-medium">
          <Info className="w-4 h-4" /> 
          {rekap.keteranganPotongan}
        </p>
      </div>

      {/* Total Bersih (Highlighted in Deep Navy) */}
      <div 
        onClick={() => onCardClick?.('bersih')}
        className="bg-[#000666] text-white rounded-xl border border-[#000666] p-6 flex flex-col shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300"
      >
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="flex items-center gap-2 mb-2 relative z-10">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-white/90">Total Gaji Bersih</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white relative z-10 mt-auto tracking-tight">
          {formatRupiah(rekap.totalGajiBersih)}
        </h3>
        <p className="text-xs text-white/80 mt-1 relative z-10">
          Telah ditransfer ke {rekap.jumlahPegawaiDitransfer} Pegawai
        </p>
      </div>
    </section>
  );
};
