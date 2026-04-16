import { useState } from 'react';
import { ShieldPlus, LogOut } from 'lucide-react';
import MedicalForm from './MedicalForm';
import QRCodeSection from './QRCodeSection';
import QRScanner from './QRScanner';
import ReportDisplay from './ReportDisplay';
import { MedicalRecord } from '../types';

interface DashboardProps {
  username: string;
  onLogout: () => void;
}

export default function Dashboard({ username, onLogout }: DashboardProps) {
  const [savedRecord, setSavedRecord] = useState<MedicalRecord | null>(null);
  const [reportData, setReportData] = useState<Record<string, string | number> | null>(null);
  const [reportSource, setReportSource] = useState<'saved' | 'scanned' | null>(null);

  const handleRecordSaved = (record: MedicalRecord) => {
    setSavedRecord(record);
    setReportData({
      Name: record.name,
      Age: record.age,
      'Blood Pressure': record.blood_pressure,
      'Sugar Level': record.sugar_level,
      'Blood Group': record.blood_group,
      'Past Surgeries': record.past_surgeries,
    });
    setReportSource('saved');
  };

  const handleQRScanned = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Record<string, string | number>;
      setReportData(parsed);
      setReportSource('scanned');
    } catch {
      setReportData({ 'Raw Data': raw });
      setReportSource('scanned');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 p-1.5 rounded-lg">
              <ShieldPlus size={20} className="text-blue-600" />
            </div>
            <span className="font-bold text-gray-800 text-lg">MediVault</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              Logged in as <span className="font-medium text-gray-700">{username}</span>
            </span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-lg transition"
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-700 mb-1">Dashboard</h2>
          <p className="text-sm text-gray-400">Manage your medical records and QR codes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <QRCodeSection record={savedRecord} />
          </div>
          <div className="lg:col-span-1">
            <QRScanner onScanned={handleQRScanned} />
          </div>
          <div className="lg:col-span-1 lg:row-span-2">
            <MedicalForm username={username} onSaved={handleRecordSaved} />
          </div>
        </div>

        <ReportDisplay data={reportData} source={reportSource} />
      </main>

      <footer className="text-center text-xs text-gray-400 py-6">
        MediVault &mdash; College Mini Project
      </footer>
    </div>
  );
}
