import React, { useState } from 'react';
import { Pegawai, StatusPegawai } from '../types';
import { formatRupiah } from '../data/mockData';
import {
  X,
  Upload,
  Clipboard,
  AlertCircle,
  Check,
  HelpCircle,
  Trash2,
  Plus,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';

interface ImportExcelModalProps {
  onClose: () => void;
  onImport: (importedPegawai: Pegawai[], overwrite: boolean) => void;
}

export const ImportExcelModal: React.FC<ImportExcelModalProps> = ({ onClose, onImport }) => {
  const [activeTab, setActiveTab] = useState<'paste' | 'file'>('paste');
  const [pasteData, setPasteData] = useState<string>('');
  const [parsedPegawai, setParsedPegawai] = useState<Pegawai[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isOverwrite, setIsOverwrite] = useState<boolean>(false);

  // Template headers for the user's reference
  const expectedHeaders = [
    'NIP', 'Nama', 'Jabatan', 'Golongan', 'Unit Kerja',
    'Gaji Pokok', 'Tunj. Keluarga', 'Tunj. Jabatan',
    'Tunj. Kinerja', 'Tunj. Beras', 'Potongan', 'Bank', 'No. Rekening'
  ];

  // Helper to parse TSV or CSV rows into Pegawai objects
  const parseRows = (text: string) => {
    setErrorMsg(null);
    setParsedPegawai([]);

    if (!text.trim()) {
      setErrorMsg('Data kosong. Silakan tempel data dari Excel atau unggah berkas.');
      return;
    }

    const rows = text.split(/\r?\n/).map(r => r.trim()).filter(Boolean);
    const tempPegawai: Pegawai[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];

      // Determine separator (tab for Excel copy-paste, comma/semicolon for CSV)
      let cols: string[] = [];
      if (row.includes('\t')) {
        cols = row.split('\t');
      } else if (row.includes(';')) {
        cols = row.split(';');
      } else {
        cols = row.split(',');
      }

      // Clean up whitespace and quotes
      cols = cols.map(c => c.replace(/^["']|["']$/g, '').trim());

      // Skip header row if it contains NIP or Nama text
      if (i === 0 && (cols[0].toLowerCase().includes('nip') || cols[1].toLowerCase().includes('nama'))) {
        continue;
      }

      // Check minimum column requirements (we need at least 5 for basic info)
      if (cols.length < 5) {
        setErrorMsg(`Baris ${i + 1} memiliki kolom kurang dari 5. Format tidak valid.`);
        return;
      }

      const nip = cols[0] || '';
      const nama = cols[1] || '';
      const jabatan = cols[2] || '';
      const golongan = cols[3] || 'IX';
      const unitKerja = cols[4] || 'PPPK Dinas Pendidikan';

      const gp = Math.max(0, parseInt(cols[5]) || 0);
      const tk = Math.max(0, parseInt(cols[6]) || 0);
      const tj = Math.max(0, parseInt(cols[7]) || 0);
      const tkin = Math.max(0, parseInt(cols[8]) || 0);
      const tb = Math.max(0, parseInt(cols[9]) || 0);
      const pot = Math.max(0, parseInt(cols[10]) || 0);
      const bank = cols[11] || 'Bank Jatim';
      const norek = cols[12] || '';

      const totalBruto = gp + tk + tj + tkin + tb;
      const totalBersih = Math.max(0, totalBruto - pot);

      tempPegawai.push({
        id: `imported-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 4)}`,
        nip,
        nama,
        jabatan,
        golongan,
        unitKerja,
        status: 'AKTIF' as StatusPegawai,
        gajiBruto: totalBruto,
        potonganTotal: pot,
        gajiBersih: totalBersih,
        rekening: {
          bank,
          nomor: norek
        },
        rincian: {
          gajiPokok: gp,
          tunjanganKeluarga: tk,
          tunjanganJabatan: tj,
          tunjanganKinerja: tkin,
          tunjanganBeras: tb,
          potonganBpjs: 0,
          potonganIwp: 0,
          potonganPph21: 0,
          potonganLain: pot
        }
      });
    }

    if (tempPegawai.length === 0) {
      setErrorMsg('Tidak ada baris data valid yang berhasil diproses.');
    } else {
      setParsedPegawai(tempPegawai);
    }
  };

  const handlePasteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setPasteData(value);
    parseRows(value);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setPasteData(result);
      parseRows(result);
    };
    reader.readAsText(file);
  };

  const handleClear = () => {
    setPasteData('');
    setParsedPegawai([]);
    setErrorMsg(null);
  };

  const handleSave = () => {
    if (parsedPegawai.length === 0) return;
    onImport(parsedPegawai, isOverwrite);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">

        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 border border-indigo-100">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">Impor Payroll dari Excel / CSV</h3>
              <p className="text-xs text-slate-500 mt-0.5">Salin rekap langsung dari Excel Anda tanpa ketik ulang manual.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200 text-slate-400 hover:text-slate-600 rounded-lg transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Instructions Card */}
          <div className="bg-indigo-50/50 border border-indigo-100/80 rounded-2xl p-4 space-y-3">
            <div className="flex gap-2 items-center text-indigo-950 font-extrabold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4.5 h-4.5 text-indigo-600" /> Urutan Kolom Excel / Lembar Sebar
            </div>
            <p className="text-xs text-indigo-900">
              Pastikan urutan kolom di berkas Excel atau Copy-Paste Anda sesuai dengan urutan di bawah ini (baris header akan diabaikan secara otomatis):
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {expectedHeaders.map((header, idx) => (
                <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md bg-white border border-indigo-100 text-[11px] font-bold text-indigo-700">
                  <span className="text-[10px] text-indigo-400 mr-1">{idx + 1}.</span> {header}
                </span>
              ))}
            </div>
          </div>

          {/* Tab switches */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => { setActiveTab('paste'); handleClear(); }}
              className={`pb-3 px-5 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === 'paste'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Clipboard className="w-4 h-4" /> Salin & Tempel Langsung (Copy-Paste)
            </button>
            <button
              onClick={() => { setActiveTab('file'); handleClear(); }}
              className={`pb-3 px-5 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === 'file'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Upload className="w-4 h-4" /> Unggah Berkas (.csv, .txt)
            </button>
          </div>

          {/* Tab content */}
          {activeTab === 'paste' ? (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Tempel data sel Excel Anda di bawah ini:
              </label>
              <textarea
                value={pasteData}
                onChange={handlePasteChange}
                placeholder="Contoh:&#10;196610102025211001	KUWAT	PPPK Guru	IX	PPPK Dinas Pendidikan	3000000	300000	200000	150000	186000	13000	Bank Jatim	0067210081"
                className="w-full h-40 bg-slate-50 hover:bg-slate-100/50 border border-slate-200 rounded-2xl p-4 text-xs font-mono text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-none"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-700 block">
                Pilih Berkas CSV / Tab-Separated Text:
              </label>
              <div className="border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-slate-100/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative">
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="w-10 h-10 text-slate-400 mb-3" />
                <span className="text-xs font-bold text-slate-800">Klik atau seret berkas ke sini</span>
                <span className="text-[10px] text-slate-400 mt-1">Hanya mendukung berkas CSV atau TXT terpisah tab / koma</span>
              </div>
              {pasteData && (
                <div className="flex justify-between items-center text-xs text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
                  <span className="font-semibold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Berkas berhasil dimuat!
                  </span>
                  <button onClick={handleClear} className="text-slate-500 hover:text-slate-800 font-bold underline cursor-pointer">
                    Hapus
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Error Message */}
          {errorMsg && (
            <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-2xl text-xs font-semibold">
              <AlertCircle className="w-4.5 h-4.5 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <p>Kesalahan Pengolahan Data</p>
                <p className="text-[11px] text-rose-600 font-normal mt-0.5">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Live Preview Section */}
          {parsedPegawai.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-150">
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">Pratinjau Hasil Impor ({parsedPegawai.length} Baris)</span>
                <button
                  onClick={handleClear}
                  className="text-xs text-rose-600 hover:bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Bersihkan Pratinjau
                </button>
              </div>

              {/* Preview Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden max-h-60 overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                      <th className="p-2.5 pl-4">NIP / Nama</th>
                      <th className="p-2.5">Unit Kerja</th>
                      <th className="p-2.5 text-right">Gaji Pokok</th>
                      <th className="p-2.5 text-right">Bruto</th>
                      <th className="p-2.5 text-right">Potongan</th>
                      <th className="p-2.5 text-right bg-emerald-50/40">Gaji Bersih</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {parsedPegawai.map((peg, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="p-2.5 pl-4">
                          <span className="font-bold text-slate-800 block">{peg.nama}</span>
                          <span className="text-[10px] text-slate-400 font-mono">NIP: {peg.nip}</span>
                        </td>
                        <td className="p-2.5 text-slate-600 font-medium max-w-[150px] truncate">{peg.unitKerja}</td>
                        <td className="p-2.5 text-right font-mono text-slate-600">{formatRupiah(peg.rincian.gajiPokok)}</td>
                        <td className="p-2.5 text-right font-mono text-slate-600">{formatRupiah(peg.gajiBruto)}</td>
                        <td className="p-2.5 text-right font-mono text-rose-600">{formatRupiah(peg.potonganTotal)}</td>
                        <td className="p-2.5 text-right font-mono font-bold text-emerald-600 bg-emerald-50/10">{formatRupiah(peg.gajiBersih)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Overwrite or Merge toggle matching Excel workflows */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-slate-900 block">Metode Penggabungan Gaji</span>
                  <span className="text-[11px] text-slate-500 block">Tentukan apakah Anda ingin menimpa seluruh data bulan ini atau menggabungkannya dengan yang sudah ada.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsOverwrite(false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      !isOverwrite
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Gabung (Merge)
                  </button>
                  <button
                    onClick={() => setIsOverwrite(true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      isOverwrite
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Ganti Semua (Overwrite)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="p-6 border-t border-slate-200 flex justify-end gap-3 bg-slate-50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            disabled={parsedPegawai.length === 0}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
              parsedPegawai.length > 0
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/10 active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            <Check className="w-4 h-4" /> Impor Sekarang
          </button>
        </div>

      </div>
    </div>
  );
};
