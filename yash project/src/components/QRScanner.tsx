import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { ScanLine, StopCircle } from 'lucide-react';

interface QRScannerProps {
  onScanned: (data: string) => void;
}

export default function QRScanner({ onScanned }: QRScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [lastScanned, setLastScanned] = useState('');

  const startScanning = async () => {
    setError('');
    setLastScanned('');

    try {
      const html5QrCode = new Html5Qrcode('qr-reader');
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 200, height: 200 } },
        (decodedText) => {
          setLastScanned(decodedText);
          onScanned(decodedText);
          stopScanning();
        },
        () => {}
      );

      setScanning(true);
    } catch {
      setError('Camera not available or permission denied.');
    }
  };

  const stopScanning = () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      scannerRef.current.stop().then(() => {
        setScanning(false);
      }).catch(() => {
        setScanning(false);
      });
    } else {
      setScanning(false);
    }
  };

  useEffect(() => {
    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="bg-blue-100 p-2 rounded-lg">
          <ScanLine size={20} className="text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800">QR Scanner</h2>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div id="qr-reader" className="w-full max-w-xs rounded-xl overflow-hidden border border-gray-200" />

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-3 py-2 w-full text-center">
            {error}
          </p>
        )}

        {!scanning ? (
          <button
            onClick={startScanning}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-5 rounded-lg transition"
          >
            <ScanLine size={15} />
            Start Scanning
          </button>
        ) : (
          <button
            onClick={stopScanning}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 px-5 rounded-lg transition"
          >
            <StopCircle size={15} />
            Stop Scanning
          </button>
        )}

        {scanning && (
          <p className="text-sm text-blue-600 animate-pulse">Scanning... Point camera at QR code</p>
        )}

        {lastScanned && (
          <p className="text-xs text-green-600 bg-green-50 border border-green-200 rounded px-3 py-2 text-center">
            QR code scanned successfully!
          </p>
        )}
      </div>
    </div>
  );
}
