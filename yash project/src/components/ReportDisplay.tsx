import { FileText } from 'lucide-react';

interface ReportDisplayProps {
  data: Record<string, string | number> | null;
  source: 'saved' | 'scanned' | null;
}

const FIELD_LABELS: Record<string, string> = {
  Name: 'Patient Name',
  Age: 'Age',
  'Blood Pressure': 'Blood Pressure',
  'Sugar Level': 'Sugar Level',
  'Blood Group': 'Blood Group',
  'Past Surgeries': 'Past Surgeries',
};

export default function ReportDisplay({ data, source }: ReportDisplayProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="bg-blue-100 p-2 rounded-lg">
          <FileText size={20} className="text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800">Report Details</h2>
        {source && (
          <span className={`ml-auto text-xs font-medium px-2 py-1 rounded-full ${
            source === 'scanned'
              ? 'bg-green-100 text-green-700'
              : 'bg-blue-100 text-blue-700'
          }`}>
            {source === 'scanned' ? 'Scanned via QR' : 'Saved Record'}
          </span>
        )}
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <FileText size={48} className="text-gray-300 mb-3" />
          <p className="text-sm text-gray-400">No report to display yet.</p>
          <p className="text-xs text-gray-400 mt-1">Save a medical form or scan a QR code to view details here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="bg-blue-50 rounded-xl px-4 py-3 border border-blue-100">
              <p className="text-xs text-blue-500 font-medium uppercase tracking-wide mb-1">
                {FIELD_LABELS[key] || key}
              </p>
              <p className="text-sm font-semibold text-gray-800 break-words">
                {String(value) || '—'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
