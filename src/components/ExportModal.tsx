import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle, Calendar, FileSpreadsheet } from 'lucide-react';
import { REKAP_PERIODE } from '../data/mockData';

interface ExportModalProps {
  periode: string;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ periode, onClose }) => {
  const [jenisLaporan, setJenisLaporan] = useState<'rekap' | 'unit' | 'slip' | 'csv_bank'>('rekap');
  const [isExporting, setIsExporting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Helper to trigger dummy file download
  const downloadDummyFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setIsDone(true);

      // Trigger standard dummy downloads based on choice
      if (jenisLaporan === 'csv_bank') {
        const csvContent = [
          'No,Nama Pegawai,NIP,Nama Bank,No Rekening,Nomor SPM,Nominal Transfer Gaji Bersih',
          '1,Agus Yudhoyono,198001011999031002,Bank Mandiri Taspen,121-00-9872631-0,SPM/2023/X/3820-B,7550000',
          '2,Rini Wulandari S.Pd,198305142005012003,Bank BRI,0182-01-029381-50-2,SPM/2023/X/3820-B,6420000',
          '3,Drs. Hendro Kusuma,197511201998021001,Bank Mandiri Taspen,121-00-4829102-1,SPM/2023/X/3820-B,8950000',
          '4,Bambang Hartono S.STP,198807092011011005,Bank BNI,0912837465,SPM/2023/X/3820-B,7850000',
          '5,Nadia Pratiwi S.Kom,199512012020012004,Bank Mandiri,121-00-5561728-1,SPM/2023/X/3820-B,5980000',
          '6,dr. Farah Lestari Sp.A,198504222010012002,Bank Mandiri,121-00-8819283-4,SPM/2023/X/3820-B,11450000',
          '7,Fajar Nugraha S.Kep,199002152015021003,Bank BRI,0182-01-098234-50-1,SPM/2023/X/3820-B,6150000',
        ].join('\n');

        downloadDummyFile(
          `KLIRING_TRANSFER_BANK_${periode.toUpperCase().replace(' ', '_')}.csv`,
          csvContent,
          'text/csv;charset=utf-8;'
        );
      } else {
        // Trigger a simple text file representing the selected report
        const reportContent = `LAPORAN RESMI BENDAHARA - GAJIAN BOS\nPeriode: ${periode}\nJenis Dokumen: ${jenisLaporan.toUpperCase()}\nStatus Dokumen: VERIFIED & APPROVED\n\nGenerated successfully.`;
        downloadDummyFile(
          `DOKUMEN_GAJI_${jenisLaporan.toUpperCase()}_${periode.toUpperCase().replace(' ', '_')}.txt`,
          reportContent,
          'text/plain;charset=utf-8;'
        );
      }

      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold">Ekspor Dokumen Gaji</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-slate-700">
          <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Periode Terpilih: <strong className="text-slate-900">{periode}</strong></span>
          </div>

          <p className="text-sm font-semibold text-slate-900">
            Pilih format dokumen laporan yang ingin diunduh:
          </p>

          <div className="space-y-2.5">
            <label
              onClick={() => setJenisLaporan('rekap')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'rekap'
                  ? 'border-indigo-600 bg-indigo-50/45 shadow-sm'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'rekap'}
                onChange={() => setJenisLaporan('rekap')}
                className="mt-0.5 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">Rekap Gaji Bulanan Instansi</p>
                <p className="text-xs text-slate-500 mt-0.5">Ringkasan bruto, potongan, dan bersih seluruh pegawai (PDF)</p>
              </div>
            </label>

            <label
              onClick={() => setJenisLaporan('unit')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'unit'
                  ? 'border-indigo-600 bg-indigo-50/45 shadow-sm'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'unit'}
                onChange={() => setJenisLaporan('unit')}
                className="mt-0.5 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">Laporan per Unit Kerja</p>
                <p className="text-xs text-slate-500 mt-0.5">Rincian pengeluaran tiap SDN / Dinas / Bidang (PDF)</p>
              </div>
            </label>

            <label
              onClick={() => setJenisLaporan('slip')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'slip'
                  ? 'border-indigo-600 bg-indigo-50/45 shadow-sm'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'slip'}
                onChange={() => setJenisLaporan('slip')}
                className="mt-0.5 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">Bundel Semua Slip Gaji</p>
                <p className="text-xs text-slate-500 mt-0.5">Semua lembar slip gaji elektronik siap cetak (ZIP/PDF)</p>
              </div>
            </label>

            {/* BARU: CSV BANK TRANSFER EXPORT FOR BENDAHARA */}
            <label
              onClick={() => setJenisLaporan('csv_bank')}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                jenisLaporan === 'csv_bank'
                  ? 'border-emerald-600 bg-emerald-50/45 shadow-sm'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                name="jenis"
                checked={jenisLaporan === 'csv_bank'}
                onChange={() => setJenisLaporan('csv_bank')}
                className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
              />
              <div>
                <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> File Transfer Kolektif Bank (CSV)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Format unggah kliring internet banking untuk transfer massal gaji bersih pegawai.</p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-100 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting || isDone}
            className="px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors flex items-center gap-2 disabled:opacity-70"
          >
            {isDone ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-400 animate-bounce" />
                <span>Berhasil diunduh!</span>
              </>
            ) : isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Menyiapkan Berkas...</span>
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
