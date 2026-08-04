import React, { useState, useEffect } from 'react';
import { Pegawai, RincianGaji } from '../types';
import { X, Save, Calculator, Plus, UserPlus, Edit3 } from 'lucide-react';
import { formatRupiah } from '../data/mockData';

interface ManageEmployeeModalProps {
  pegawai?: Pegawai | null; // If null, we are adding new employee
  onClose: () => void;
  onSave: (pegawai: Pegawai) => void;
  unitOptions: string[];
}

export const ManageEmployeeModal: React.FC<ManageEmployeeModalProps> = ({
  pegawai,
  onClose,
  onSave,
  unitOptions,
}) => {
  const isEdit = !!pegawai;

  // Basic Info States
  const [nama, setNama] = useState('');
  const [nip, setNip] = useState('');
  const [jabatan, setJabatan] = useState('');
  const [golongan, setGolongan] = useState('III/a');
  const [unitKerja, setUnitKerja] = useState('');
  const [newUnitKerja, setNewUnitKerja] = useState('');
  const [status, setStatus] = useState<'AKTIF' | 'PENSIUN' | 'CUTI' | 'MUTASI'>('AKTIF');

  // Bank Info States
  const [bank, setBank] = useState('Bank Mandiri Taspen');
  const [nomorRekening, setNomorRekening] = useState('');

  // Rincian Gaji States (Numbers)
  const [gajiPokok, setGajiPokok] = useState(0);
  const [tunjanganKeluarga, setTunjanganKeluarga] = useState(0);
  const [tunjanganJabatan, setTunjanganJabatan] = useState(0);
  const [tunjanganKinerja, setTunjanganKinerja] = useState(0);
  const [tunjanganBeras, setTunjanganBeras] = useState(0);
  const [potonganBpjs, setPotonganBpjs] = useState(0);
  const [potonganIwp, setPotonganIwp] = useState(0);
  const [potonganPph21, setPotonganPph21] = useState(0);
  const [potonganLain, setPotonganLain] = useState(0);

  // Initialize with employee data if edit mode
  useEffect(() => {
    if (pegawai) {
      setNama(pegawai.nama);
      setNip(pegawai.nip);
      setJabatan(pegawai.jabatan);
      setGolongan(pegawai.golongan);
      setUnitKerja(pegawai.unitKerja);
      setStatus(pegawai.status);
      setBank(pegawai.rekening?.bank || 'Bank Mandiri Taspen');
      setNomorRekening(pegawai.rekening?.nomor || '');

      const r = pegawai.rincian;
      setGajiPokok(r.gajiPokok);
      setTunjanganKeluarga(r.tunjanganKeluarga);
      setTunjanganJabatan(r.tunjanganJabatan);
      setTunjanganKinerja(r.tunjanganKinerja);
      setTunjanganBeras(r.tunjanganBeras);
      setPotonganBpjs(r.potonganBpjs);
      setPotonganIwp(r.potonganIwp);
      setPotonganPph21(r.potonganPph21);
      setPotonganLain(r.potonganLain || 0);
    } else {
      // Default placeholder values for a new employee
      setNama('');
      setNip('');
      setJabatan('');
      setGolongan('III/a');
      setUnitKerja(unitOptions[0] || 'SDN 01 MERDEKA');
      setStatus('AKTIF');
      setBank('Bank Mandiri Taspen');
      setNomorRekening('');

      setGajiPokok(3500000);
      setTunjanganKeluarga(350000);
      setTunjanganJabatan(850000);
      setTunjanganKinerja(1500000);
      setTunjanganBeras(400000);
      setPotonganBpjs(300000);
      setPotonganIwp(280000);
      setPotonganPph21(250000);
      setPotonganLain(0);
    }
  }, [pegawai, unitOptions]);

  // Real-time calculations
  const totalTunjangan = tunjanganKeluarga + tunjanganJabatan + tunjanganKinerja + tunjanganBeras;
  const gajiBruto = gajiPokok + totalTunjangan;
  const potonganTotal = potonganBpjs + iuranIwpCalc() + potonganPph21 + potonganLain;
  const gajiBersih = gajiBruto - potonganTotal;

  // Real-time recommendation or custom calculator helpers
  function iuranIwpCalc() {
    // Standard Taspen is 10% of (Gaji Pokok + Tunjangan Keluarga)
    return potonganIwp;
  }

  const handleRecommendTaspen = () => {
    // Set Taspen IWP to exactly 10% of GP + TK
    const calculated = Math.round((gajiPokok + tunjanganKeluarga) * 0.1);
    setPotonganIwp(calculated);
  };

  const handleRecommendBPJS = () => {
    // Set BPJS standard 1% of GP + TK
    const calculated = Math.round((gajiPokok + tunjanganKeluarga) * 0.01);
    setPotonganBpjs(calculated);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !nip.trim() || !jabatan.trim()) {
      alert('Harap isi Nama, NIP, dan Jabatan pegawai.');
      return;
    }

    const finalUnit = unitKerja === 'BARU' ? (newUnitKerja.trim() || 'SDN 01 MERDEKA') : unitKerja;

    const rincian: RincianGaji = {
      gajiPokok,
      tunjanganKeluarga,
      tunjanganJabatan,
      tunjanganKinerja,
      tunjanganBeras,
      potonganBpjs,
      potonganIwp,
      potonganPph21,
      potonganLain,
    };

    const updatedPegawai: Pegawai = {
      id: pegawai?.id || `peg-${Date.now()}`,
      nama,
      nip,
      jabatan,
      golongan,
      unitKerja: finalUnit,
      status,
      gajiBruto,
      potonganTotal,
      gajiBersih,
      rekening: {
        bank,
        nomor: nomorRekening || '-',
      },
      rincian,
    };

    onSave(updatedPegawai);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[95vh] animate-fadeIn">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              {isEdit ? <Edit3 className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold">{isEdit ? 'Ubah Rincian Gaji & Identitas' : 'Tambah Pegawai Baru'}</h3>
              <p className="text-xs text-slate-400">
                {isEdit ? `Mengubah data ${nama}` : 'Kalkulasi otomatis gaji pokok, tunjangan, dan potongan ASN'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content - Form */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-700">

          {/* Section 1: Identitas Pegawai */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span> Identitas & Informasi Kerja
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  placeholder="Nama Lengkap & Gelar"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">NIP (Nomor Induk Pegawai)</label>
                <input
                  type="text"
                  required
                  value={nip}
                  onChange={(e) => setNip(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 font-mono"
                  placeholder="19xxxxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Status Pegawai</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  <option value="AKTIF">AKTIF</option>
                  <option value="PENSIUN">PENSIUN</option>
                  <option value="CUTI">CUTI</option>
                  <option value="MUTASI">MUTASI</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Jabatan</label>
                <input
                  type="text"
                  required
                  value={jabatan}
                  onChange={(e) => setJabatan(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  placeholder="contoh: Guru Ahli Madya"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Golongan / Ruang</label>
                <select
                  value={golongan}
                  onChange={(e) => setGolongan(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  <option value="IV/e">IV/e</option>
                  <option value="IV/d">IV/d</option>
                  <option value="IV/c">IV/c</option>
                  <option value="IV/b">IV/b</option>
                  <option value="IV/a">IV/a</option>
                  <option value="III/d">III/d</option>
                  <option value="III/c">III/c</option>
                  <option value="III/b">III/b</option>
                  <option value="III/a">III/a</option>
                  <option value="II/d">II/d</option>
                  <option value="II/c">II/c</option>
                  <option value="II/b">II/b</option>
                  <option value="II/a">II/a</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Unit Kerja</label>
                <select
                  value={unitKerja}
                  onChange={(e) => setUnitKerja(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  {unitOptions.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                  <option value="BARU">+ Tulis Unit Kerja Baru...</option>
                </select>
                {unitKerja === 'BARU' && (
                  <input
                    type="text"
                    required
                    value={newUnitKerja}
                    onChange={(e) => setNewUnitKerja(e.target.value)}
                    placeholder="Ketik Nama Unit Baru"
                    className="mt-2 w-full px-3.5 py-2 border border-orange-200 bg-orange-50/25 text-slate-700 rounded-xl text-sm focus:outline-none focus:border-indigo-600 focus:ring-2"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Informasi Rekening Bank */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span> Informasi Bank Penerima Gaji
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Bank Pengelola</label>
                <select
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  <option value="Bank Mandiri Taspen">Bank Mandiri Taspen (Mantap)</option>
                  <option value="Bank Mandiri">Bank Mandiri</option>
                  <option value="Bank BRI">Bank BRI</option>
                  <option value="Bank BNI">Bank BNI</option>
                  <option value="Bank BJB">Bank BJB</option>
                  <option value="Bank Jateng">Bank Jateng</option>
                  <option value="Bank Jatim">Bank Jatim</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Nomor Rekening</label>
                <input
                  type="text"
                  required
                  value={nomorRekening}
                  onChange={(e) => setNomorRekening(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 font-mono"
                  placeholder="Rekening Bank Penerima"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Rincian Keuangan & Kalkulator Real-time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">

            {/* Kolom Kiri: Pendapatan */}
            <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60 space-y-4">
              <h5 className="text-sm font-bold text-slate-900 flex justify-between items-center pb-2 border-b border-slate-200">
                <span>1. Komponen Pendapatan (Bruto)</span>
                <span className="text-indigo-600 font-mono text-xs">Total: {formatRupiah(gajiBruto)}</span>
              </h5>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Gaji Pokok (GP)</label>
                  <input
                    type="number"
                    value={gajiPokok}
                    onChange={(e) => setGajiPokok(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Tunjangan Keluarga</label>
                  <input
                    type="number"
                    value={tunjanganKeluarga}
                    onChange={(e) => setTunjanganKeluarga(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                  <span className="text-[10px] text-slate-400">Pemerintah: Max 10% GP (Istri) + 2% per Anak</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Tunjangan Jabatan</label>
                  <input
                    type="number"
                    value={tunjanganJabatan}
                    onChange={(e) => setTunjanganJabatan(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Tunjangan Kinerja (Tukin)</label>
                  <input
                    type="number"
                    value={tunjanganKinerja}
                    onChange={(e) => setTunjanganKinerja(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Tunjangan Beras</label>
                  <input
                    type="number"
                    value={tunjanganBeras}
                    onChange={(e) => setTunjanganBeras(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Potongan */}
            <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60 space-y-4">
              <h5 className="text-sm font-bold text-slate-900 flex justify-between items-center pb-2 border-b border-slate-200">
                <span>2. Potongan Wajib Bendahara</span>
                <span className="text-rose-600 font-mono text-xs">Total: -{formatRupiah(potonganTotal)}</span>
              </h5>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-500">Iuran BPJS Kesehatan (1%)</label>
                    <button
                      type="button"
                      onClick={handleRecommendBPJS}
                      className="text-[10px] text-indigo-600 font-semibold hover:underline flex items-center gap-0.5"
                    >
                      <Calculator className="w-3 h-3" /> Set Standar
                    </button>
                  </div>
                  <input
                    type="number"
                    value={potonganBpjs}
                    onChange={(e) => setPotonganBpjs(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-500">IWP Taspen (10%)</label>
                    <button
                      type="button"
                      onClick={handleRecommendTaspen}
                      className="text-[10px] text-indigo-600 font-semibold hover:underline flex items-center gap-0.5"
                    >
                      <Calculator className="w-3 h-3" /> Set Standar
                    </button>
                  </div>
                  <input
                    type="number"
                    value={potonganIwp}
                    onChange={(e) => setPotonganIwp(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500">PPh 21 Pajak Penghasilan</label>
                  <input
                    type="number"
                    value={potonganPph21}
                    onChange={(e) => setPotonganPph21(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500">Iuran/Potongan Lainnya</label>
                  <input
                    type="number"
                    value={potonganLain}
                    onChange={(e) => setPotonganLain(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3.5 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Banner Hasil Perhitungan */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
            <div>
              <span className="text-[10px] font-bold text-indigo-400 tracking-wider uppercase block">
                Kalkulasi Bersih Bendahara
              </span>
              <p className="text-xs text-slate-400 mt-1 max-w-md">
                Gaji Bersih = Bruto ({formatRupiah(gajiBruto)}) - Potongan ({formatRupiah(potonganTotal)})
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block font-semibold">Take Home Pay</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                {formatRupiah(gajiBersih)}
              </span>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-100 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-md shadow-indigo-600/10"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
