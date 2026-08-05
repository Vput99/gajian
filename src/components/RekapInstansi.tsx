import React, { useState } from 'react';
import { Pegawai } from '../types';
import { formatRupiah } from '../data/mockData';
import {
  Building2,
  Users,
  Coins,
  PiggyBank,
  Wallet,
  TrendingUp,
  ArrowRightLeft,
  Check,
  Lock,
  LockOpen,
  Printer
} from 'lucide-react';

interface RekapInstansiProps {
  pegawaiList: Pegawai[];
  isLocked: boolean;
  onToggleLock: () => void;
  onApprove: () => void;
  isApproved: boolean;
}

export const RekapInstansi: React.FC<RekapInstansiProps> = ({
  pegawaiList,
  isLocked,
  onToggleLock,
  onApprove,
  isApproved
}) => {
  // Group metrics per instansi
  const instansiGroups: Record<string, {
    count: number;
    gajiPokok: number;
    tunjanganKeluarga: number;
    tunjanganJabatan: number;
    tunjanganKinerja: number;
    tunjanganBeras: number;
    gajiBruto: number;
    potonganTotal: number;
    gajiBersih: number;
  }> = {};

  pegawaiList.forEach((peg) => {
    const unit = peg.unitKerja || 'Belum Ditentukan';
    if (!instansiGroups[unit]) {
      instansiGroups[unit] = {
        count: 0,
        gajiPokok: 0,
        tunjanganKeluarga: 0,
        tunjanganJabatan: 0,
        tunjanganKinerja: 0,
        tunjanganBeras: 0,
        gajiBruto: 0,
        potonganTotal: 0,
        gajiBersih: 0,
      };
    }
    const group = instansiGroups[unit];
    group.count += 1;
    group.gajiPokok += peg.rincian.gajiPokok;
    group.tunjanganKeluarga += peg.rincian.tunjanganKeluarga;
    group.tunjanganJabatan += peg.rincian.tunjanganJabatan;
    group.tunjanganKinerja += peg.rincian.tunjanganKinerja;
    group.tunjanganBeras += peg.rincian.tunjanganBeras;
    group.gajiBruto += peg.gajiBruto;
    group.potonganTotal += peg.potonganTotal;
    group.gajiBersih += peg.gajiBersih;
  });

  const sortedInstansi = Object.entries(instansiGroups).sort((a, b) => a[0].localeCompare(b[0]));

  // Grand totals
  const totalCount = sortedInstansi.reduce((sum, [_, data]) => sum + data.count, 0);
  const totalGajiPokok = sortedInstansi.reduce((sum, [_, data]) => sum + data.gajiPokok, 0);
  const totalTunjanganKeluarga = sortedInstansi.reduce((sum, [_, data]) => sum + data.tunjanganKeluarga, 0);
  const totalTunjanganJabatan = sortedInstansi.reduce((sum, [_, data]) => sum + data.tunjanganJabatan, 0);
  const totalTunjanganKinerja = sortedInstansi.reduce((sum, [_, data]) => sum + data.tunjanganKinerja, 0);
  const totalTunjanganBeras = sortedInstansi.reduce((sum, [_, data]) => sum + data.tunjanganBeras, 0);
  const totalGajiBruto = sortedInstansi.reduce((sum, [_, data]) => sum + data.gajiBruto, 0);
  const totalPotonganTotal = sortedInstansi.reduce((sum, [_, data]) => sum + data.potonganTotal, 0);
  const totalGajiBersih = sortedInstansi.reduce((sum, [_, data]) => sum + data.gajiBersih, 0);

  // Search/Filter for Instansi
  const [searchQuery, setSearchQuery] = useState('');
  const filteredInstansi = sortedInstansi.filter(([namaUnit]) =>
    namaUnit.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Controls & Status */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-600" /> Rekapitulasi per Instansi / Unit Kerja
            </h3>
            <p className="text-xs text-slate-500">
              Menampilkan rincian akumulasi gaji pokok, seluruh tunjangan, bruto, potongan, dan nominal bersih terbayarkan berdasarkan kelompok instansi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Status Badge */}
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                isApproved
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                  : isLocked
                  ? 'bg-amber-50 text-amber-700 border border-amber-100'
                  : 'bg-slate-50 text-slate-600 border border-slate-200'
              }`}>
                {isApproved ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Approved
                  </>
                ) : isLocked ? (
                  <>
                    <Lock className="w-3.5 h-3.5" /> Locked
                  </>
                ) : (
                  <>
                    <LockOpen className="w-3.5 h-3.5" /> Draft
                  </>
                )}
              </span>
            </div>

            {/* Print button */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 active:scale-95 transition-all shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Cetak Rekap
            </button>

            {/* Lock / Unlock Toggle Button */}
            <button
              onClick={onToggleLock}
              disabled={isApproved}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all border active:scale-95 ${
                isApproved
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : isLocked
                  ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                  : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isLocked ? (
                <>
                  <LockOpen className="w-3.5 h-3.5" /> Buka Kunci
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" /> Kunci Data
                </>
              )}
            </button>

            {/* Approve Button */}
            <button
              onClick={onApprove}
              disabled={!isLocked || isApproved}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all border active:scale-95 ${
                isApproved
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-700 cursor-default'
                  : isLocked
                  ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Check className="w-3.5 h-3.5" /> {isApproved ? 'Selesai Disetujui' : 'Setujui & Tandatangan'}
            </button>
          </div>
        </div>

        {/* Instansi Filter Input */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center max-w-sm">
          <input
            type="text"
            placeholder="Cari nama instansi/unit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Main Table for Instansi Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider w-[50px] text-center">No</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider min-w-[200px]">Instansi / Unit Kerja</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider w-[80px] text-center">Pegawai</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right">Gaji Pokok</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right">Tunj. Keluarga</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right">Tunj. Jabatan</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right">Tunj. Kinerja</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right">Tunj. Beras</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right bg-indigo-50/20">Gaji Bruto</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right bg-rose-50/25">Potongan</th>
                <th className="py-3 px-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider text-right bg-emerald-50/25">Gaji Bersih</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInstansi.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-xs text-slate-400 font-medium">
                    Tidak ditemukan instansi yang cocok dengan pencarian Anda.
                  </td>
                </tr>
              ) : (
                filteredInstansi.map(([namaUnit, metrics], idx) => (
                  <tr key={namaUnit} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4 text-xs font-bold text-slate-400 text-center">{idx + 1}</td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-bold text-slate-800 block">{namaUnit}</span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {metrics.count}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      {formatRupiah(metrics.gajiPokok)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      {formatRupiah(metrics.tunjanganKeluarga)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      {formatRupiah(metrics.tunjanganJabatan)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      {formatRupiah(metrics.tunjanganKinerja)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      {formatRupiah(metrics.tunjanganBeras)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-slate-900 bg-indigo-50/10">
                      {formatRupiah(metrics.gajiBruto)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-rose-600 bg-rose-50/10">
                      {formatRupiah(metrics.potonganTotal)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-emerald-600 bg-emerald-50/10">
                      {formatRupiah(metrics.gajiBersih)}
                    </td>
                  </tr>
                ))
              )}

              {/* Grand Total Row */}
              <tr className="bg-slate-100/70 border-t border-slate-300 font-bold text-slate-900">
                <td className="py-4 px-4 text-center text-xs font-extrabold uppercase" colSpan={2}>
                  Total Pengajuan
                </td>
                <td className="py-4 px-4 text-center text-xs font-extrabold">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-900 text-white">
                    {totalCount}
                  </span>
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-extrabold">
                  {formatRupiah(totalGajiPokok)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-extrabold">
                  {formatRupiah(totalTunjanganKeluarga)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-extrabold">
                  {formatRupiah(totalTunjanganJabatan)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-extrabold">
                  {formatRupiah(totalTunjanganKinerja)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-extrabold">
                  {formatRupiah(totalTunjanganBeras)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-black text-slate-950 bg-indigo-50/30">
                  {formatRupiah(totalGajiBruto)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-black text-rose-700 bg-rose-50/20">
                  {formatRupiah(totalPotonganTotal)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-xs font-black text-emerald-700 bg-emerald-50/20">
                  {formatRupiah(totalGajiBersih)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Gaji Kotor Terbesar</span>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 truncate pr-2">
                {sortedInstansi.length > 0 ? sortedInstansi.reduce((max, curr) => curr[1].gajiBruto > max[1].gajiBruto ? curr : max)[0] : '-'}
              </span>
              <TrendingUp className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Jumlah Akumulasi</span>
            <span className="text-sm font-extrabold text-indigo-600 font-mono">
              {sortedInstansi.length > 0 ? formatRupiah(sortedInstansi.reduce((max, curr) => curr[1].gajiBruto > max[1].gajiBruto ? curr : max)[1].gajiBruto) : 'Rp 0'}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Total Potongan Terbesar</span>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 truncate pr-2">
                {sortedInstansi.length > 0 ? sortedInstansi.reduce((max, curr) => curr[1].potonganTotal > max[1].potonganTotal ? curr : max)[0] : '-'}
              </span>
              <ArrowRightLeft className="w-4 h-4 text-rose-500 flex-shrink-0" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Jumlah Akumulasi</span>
            <span className="text-sm font-extrabold text-rose-600 font-mono">
              {sortedInstansi.length > 0 ? formatRupiah(sortedInstansi.reduce((max, curr) => curr[1].potonganTotal > max[1].potonganTotal ? curr : max)[1].potonganTotal) : 'Rp 0'}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Gaji Bersih Tertinggi</span>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 truncate pr-2">
                {sortedInstansi.length > 0 ? sortedInstansi.reduce((max, curr) => curr[1].gajiBersih > max[1].gajiBersih ? curr : max)[0] : '-'}
              </span>
              <Coins className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Jumlah Akumulasi</span>
            <span className="text-sm font-extrabold text-emerald-600 font-mono">
              {sortedInstansi.length > 0 ? formatRupiah(sortedInstansi.reduce((max, curr) => curr[1].gajiBersih > max[1].gajiBersih ? curr : max)[1].gajiBersih) : 'Rp 0'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
