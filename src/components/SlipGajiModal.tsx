import React from 'react';
import { Pegawai } from '../types';
import { formatRupiah } from '../data/mockData';
import { X, Download, Printer, Building2, CheckCircle2, User, CreditCard } from 'lucide-react';

interface SlipGajiModalProps {
  pegawai: Pegawai | null;
  periode: string;
  onClose: () => void;
}

export const SlipGajiModal: React.FC<SlipGajiModalProps> = ({ pegawai, periode, onClose }) => {
  if (!pegawai) return null;

  const handlePrint = () => {
    window.print();
  };

  const totalTunjangan =
    pegawai.rincian.tunjanganKeluarga +
    pegawai.rincian.tunjanganJabatan +
    pegawai.rincian.tunjanganKinerja +
    pegawai.rincian.tunjanganBeras;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#c6c5d4] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#000666] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Slip Gaji Elektronik (ASN)</h3>
              <p className="text-xs text-white/80">Periode: {periode} • Gajian Bos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#191c1d]">
          {/* Employee Info Box */}
          <div className="bg-[#f8f9fa] border border-[#c6c5d4] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#454652] uppercase tracking-wider">
                <User className="w-3.5 h-3.5" />
                <span>Identitas Pegawai</span>
              </div>
              <p className="text-base font-bold text-[#191c1d]">{pegawai.nama}</p>
              <p className="text-xs text-[#454652]">NIP. {pegawai.nip}</p>
              <p className="text-xs text-[#454652]">
                {pegawai.jabatan} — <span className="font-semibold">{pegawai.golongan}</span>
              </p>
            </div>
            <div className="space-y-1 sm:text-right">
              <div className="flex items-center sm:justify-end gap-2 text-xs font-semibold text-[#454652] uppercase tracking-wider">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Rekening & Unit Kerja</span>
              </div>
              <p className="text-sm font-semibold text-[#191c1d]">{pegawai.unitKerja}</p>
              <p className="text-xs text-[#454652]">{pegawai.rekening.bank}</p>
              <p className="text-xs font-mono text-[#191c1d]">{pegawai.rekening.nomor}</p>
              <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-[#a0f399]/30 text-[#1b6d24] text-[11px] font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                <span>Status: {pegawai.status}</span>
              </div>
            </div>
          </div>

          {/* Breakdown Tables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Penghasilan (Bruto) */}
            <div className="border border-[#c6c5d4] rounded-xl p-4 bg-white">
              <h4 className="text-sm font-bold text-[#000666] uppercase tracking-wide border-b border-[#e1e3e4] pb-2 mb-3">
                Penghasilan
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span className="text-[#454652]">Gaji Pokok</span>
                  <span className="font-semibold font-mono">{formatRupiah(pegawai.rincian.gajiPokok)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">Tunjangan Keluarga</span>
                  <span className="font-mono">{formatRupiah(pegawai.rincian.tunjanganKeluarga)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">Tunjangan Jabatan</span>
                  <span className="font-mono">{formatRupiah(pegawai.rincian.tunjanganJabatan)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">Tunjangan Kinerja</span>
                  <span className="font-mono">{formatRupiah(pegawai.rincian.tunjanganKinerja)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">Tunjangan Beras</span>
                  <span className="font-mono">{formatRupiah(pegawai.rincian.tunjanganBeras)}</span>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-[#e1e3e4] flex justify-between font-bold text-[#000666]">
                <span>Total Bruto</span>
                <span className="font-mono">{formatRupiah(pegawai.gajiBruto)}</span>
              </div>
            </div>

            {/* Potongan */}
            <div className="border border-[#c6c5d4] rounded-xl p-4 bg-white">
              <h4 className="text-sm font-bold text-[#ba1a1a] uppercase tracking-wide border-b border-[#e1e3e4] pb-2 mb-3">
                Potongan Wajib
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span className="text-[#454652]">BPJS Kesehatan & Ketenagakerjaan</span>
                  <span className="font-mono text-[#ba1a1a]">- {formatRupiah(pegawai.rincian.potonganBpjs)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">IWP Taspen (10%)</span>
                  <span className="font-mono text-[#ba1a1a]">- {formatRupiah(pegawai.rincian.potonganIwp)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#454652]">PPh Pasal 21 (Ditanggung Pemerintah)</span>
                  <span className="font-mono text-[#ba1a1a]">- {formatRupiah(pegawai.rincian.potonganPph21)}</span>
                </li>
                {pegawai.rincian.potonganLain > 0 && (
                  <li className="flex justify-between">
                    <span className="text-[#454652]">Potongan Lainnya</span>
                    <span className="font-mono text-[#ba1a1a]">- {formatRupiah(pegawai.rincian.potonganLain)}</span>
                  </li>
                )}
              </ul>
              <div className="mt-4 pt-3 border-t border-[#e1e3e4] flex justify-between font-bold text-[#ba1a1a]">
                <span>Total Potongan</span>
                <span className="font-mono">- {formatRupiah(pegawai.potonganTotal)}</span>
              </div>
            </div>
          </div>

          {/* Gaji Bersih Banner */}
          <div className="bg-[#000666] text-white rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div>
              <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                Gaji Bersih Diterima (Take Home Pay)
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                Ditransfer ke {pegawai.rekening.bank} ({pegawai.rekening.nomor})
              </p>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
              {formatRupiah(pegawai.gajiBersih)}
            </div>
          </div>
        </div>

        {/* Modal Footer actions */}
        <div className="bg-[#f3f4f5] border-t border-[#c6c5d4] px-6 py-4 flex flex-wrap justify-end gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-white border border-[#c6c5d4] text-[#191c1d] rounded-lg font-semibold text-sm hover:bg-[#e1e3e4] transition-colors flex items-center gap-2 shadow-xs"
          >
            <Printer className="w-4 h-4" />
            Cetak Slip
          </button>
          <button
            onClick={() => {
              alert(`Slip gaji ${pegawai.nama} (${periode}) berhasil diunduh dalam format PDF.`);
            }}
            className="px-5 py-2 bg-[#000666] text-white rounded-lg font-semibold text-sm hover:bg-[#1a237e] transition-colors flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" />
            Unduh PDF
          </button>
        </div>
      </div>
    </div>
  );
};
