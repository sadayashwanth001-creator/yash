import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download } from 'lucide-react';
import { MedicalRecord } from '../types';

interface QRCodeSectionProps {
  record: MedicalRecord | null;
}

export default function QRCodeSection({ record }: QRCodeSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    if (!record) return;

    const data = JSON.stringify({
      Name: record.name,
      Age: record.age,
      'Blood Pressure': record.blood_pressure,
      'Sugar Level': record.sugar_level,
      'Blood Group': record.blood_group,
      'Past Surgeries': record.past_surgeries,
    });

    QRCode.toDataURL(data, { width: 220, margin: 2 }, (err, url) => {
      if (!err) setQrDataUrl(url);
    });

    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, data, { width: 220, margin: 2 });
    }
  }, [record]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `medivault_qr_${record?.name || 'record'}.png`;
    link.click();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="bg-blue-100 p-2 rounded-lg">
          <QrCode size={20} className="text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800">QR Code</h2>
      </div>

      {!record ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <QrCode size={48} className="text-gray-300 mb-3" />
          <p className="text-sm text-gray-400">Fill and save the medical form to generate a QR code</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-gray-500">QR code for <span className="font-medium text-gray-700">{record.name}</span></p>
          <div className="border-2 border-blue-100 rounded-xl p-3 bg-white">
            <canvas ref={canvasRef} />
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-5 rounded-lg transition"
          >
            <Download size={15} />
            Download QR
          </button>
          <p className="text-xs text-gray-400 text-center">Scan this QR to view patient details</p>
        </div>
      )}
    </div>
  );
}
