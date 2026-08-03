import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle, Building2, Calendar } from 'lucide-react';

interface ExportModalProps {
  periode: string;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ periode, onClose }) => {
  const [jenisLaporan, setJenisLaporan] = useState<'rekap' | 'unit' | 'slip'>('rekap');
  const [isExporting, setIsExporting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setIsDone(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#c6c5d4] overflow-hidden">
        {/* Header */}
        <div className="bg-[#000666] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold">Ekspor Laporan PDF</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-[#191c1d]">
          <div className="flex items-center gap-2 text-sm text-[#454652] bg-[#f8f9fa] p-3 rounded-lg border border-[#e1e3e4]">
            <Calendar className="w-4 h-4 text-[#000666]" />
            <span>Periode Terpilih: <strong className="text-[#191c1d]">{periode}</strong></span>
          </div>

          <p className="text-sm font-medium text-[#191c1d]">
            Pilih format dokumen laporan yang ingin diunduh:
          </p>

          <div className="space-y-2.5">
            <label
              onClick={() => setJenisLaporan('rekap')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'rekap'
                  ? 'border-[#000666] bg-[#e0e0ff]/30 shadow-xs'
                  : 'border-[#c6c5d4] hover:bg-[#f8f9fa]'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'rekap'}
                onChange={() => setJenisLaporan('rekap')}
                className="mt-0.5 text-[#000666] focus:ring-[#000666]"
              />
              <div>
                <p className="text-sm font-bold text-[#191c1d]">Rekap Gaji Bulanan Instansi</p>
                <p className="text-xs text-[#454652]">Ringkasan bruto, potongan, dan bersih seluruh pegawai</p>
              </div>
            </label>

            <label
              onClick={() => setJenisLaporan('unit')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'unit'
                  ? 'border-[#000666] bg-[#e0e0ff]/30 shadow-xs'
                  : 'border-[#c6c5d4] hover:bg-[#f8f9fa]'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'unit'}
                onChange={() => setJenisLaporan('unit')}
                className="mt-0.5 text-[#000666] focus:ring-[#000666]"
              />
              <div>
                <p className="text-sm font-bold text-[#191c1d]">Laporan per Unit Kerja</p>
                <p className="text-xs text-[#454652]">Rincian pengeluaran tiap SDN / Dinas / Bidang</p>
              </div>
            </label>

            <label
              onClick={() => setJenisLaporan('slip')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'slip'
                  ? 'border-[#000666] bg-[#e0e0ff]/30 shadow-xs'
                  : 'border-[#c6c5d4] hover:bg-[#f8f9fa]'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'slip'}
                onChange={() => setJenisLaporan('slip')}
                className="mt-0.5 text-[#000666] focus:ring-[#000666]"
              />
              <div>
                <p className="text-sm font-bold text-[#191c1d]">Bundel Semua Slip Gaji (ZIP/PDF)</p>
                <p className="text-xs text-[#454652]">145 lembar slip gaji elektronik siap cetak</p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f3f4f5] border-t border-[#c6c5d4] px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-[#c6c5d4] text-[#191c1d] rounded-lg font-semibold text-sm hover:bg-[#e1e3e4] transition-colors"
          >
            Batal
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting || isDone}
            className="px-5 py-2 bg-[#000666] text-white rounded-lg font-semibold text-sm hover:bg-[#1a237e] transition-colors flex items-center gap-2 disabled:opacity-70"
          >
            {isDone ? (
              <>
                <CheckCircle className="w-4 h-4 text-[#a0f399]" />
                <span>Berhasil diunduh!</span>
              </>
            ) : isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Menyiapkan PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Unduh Sekarang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
