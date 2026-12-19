import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { AlertTriangle, Download, Printer, QrCode } from 'lucide-react';
import { BRAND } from '../data/moyumee';
import { BrandLogo } from '../components/BrandLogo';
import { buildSignedTableUrl } from '../utils/security';

function QRCard({ url, label, sublabel }) {
  const [svgMarkup, setSvgMarkup] = useState('');
  const [pngUrl, setPngUrl] = useState('');

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'H',
      color: { dark: '#1e1a17', light: '#fffdfb' },
    }).then((svg) => {
      if (active) setSvgMarkup(svg);
    });
    QRCode.toDataURL(url, {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: { dark: '#1e1a17', light: '#ffffff' },
    }).then((dataUrl) => {
      if (active) setPngUrl(dataUrl);
    });
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className="bg-[#fffdfb] rounded-[24px] border border-[#e6dfd2] p-7 text-center shadow-[0_12px_32px_rgba(34,24,16,0.06)] flex flex-col items-center break-inside-avoid">
      <div className="mb-3 scale-90">
        <BrandLogo variant="dark" showTagline={false} />
      </div>

      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff3300] mb-4">
        {label}
      </p>

      <div
        className="w-[210px] h-[210px] p-3 rounded-2xl bg-white border border-[#e6dfd2] shadow-inner flex items-center justify-center [&_svg]:w-full [&_svg]:h-full"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />

      <p className="font-display font-bold text-[#323246] text-[18px] mt-4">
        Scan for Menu &amp; Quick Order
      </p>
      <p className="text-[12px] text-[#5e646a] mt-1">{sublabel}</p>
      <p className="text-[10px] text-[#5e646a]/70 mt-2 break-all max-w-[240px]">{url}</p>

      {pngUrl && (
        <a
          href={pngUrl}
          download={`moyumee-${label.toLowerCase().replace(/\s+/g, '-')}-qr.png`}
          className="no-print glass-btn-dark mt-5 px-5 py-2.5 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.06em]"
        >
          <Download size={14} />
          <span>Download PNG</span>
        </a>
      )}
    </div>
  );
}

export function QRGeneratorPage() {
  const defaultOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://moyumee.vercel.app';
  const [baseUrl, setBaseUrl] = useState(defaultOrigin);
  const [tableCount, setTableCount] = useState(6);
  const [mode, setMode] = useState('tables'); // 'single' | 'tables'

  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  const isLocal =
    /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.|10\.)/i.test(cleanBase);

  const qrEntries = useMemo(() => {
    if (!cleanBase) return [];
    if (mode === 'single') {
      return [
        {
          url: `${cleanBase}/menu`,
          label: 'Menu & Counter Order',
          sublabel: 'Fresh handmade momos • Order by name',
        },
      ];
    }
    return Array.from({ length: Math.max(1, Math.min(24, Number(tableCount) || 1)) }, (_, i) => ({
      url: buildSignedTableUrl(cleanBase, i + 1),
      label: `Table ${i + 1}`,
      sublabel: 'Verified Table QR • Order by name',
    }));
  }, [cleanBase, mode, tableCount]);

  return (
    <div className="paper-surface min-h-screen pt-32 pb-24">
      <div className="max-w-[1224px] w-[92%] mx-auto">
        {/* Controls (hidden when printing standees) */}
        <div className="no-print mb-10 rounded-[24px] bg-[#fffdfb] border border-[#e6dfd2] p-6 sm:p-8 shadow-[0_12px_34px_rgba(34,24,16,0.06)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-2 font-display italic text-[#ff3300] text-[15px]">
                <QrCode size={16} />
                <span>Owner / Print Tool</span>
              </p>
              <h1 className="font-display font-extrabold text-[#323246] text-[28px] sm:text-[34px]">
                Table QR Standee Generator
              </h1>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="glass-btn-accent self-start sm:self-center px-6 py-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
            >
              <Printer size={15} />
              <span>Print Standee Sheet</span>
            </button>
          </div>

          {isLocal && (
            <div className="mb-6 rounded-2xl bg-[#fff3e6] border border-[#ff3300]/35 p-4 flex items-start gap-3 text-[13px] text-[#7a2e00]">
              <AlertTriangle size={19} className="text-[#ff3300] shrink-0 mt-0.5" />
              <div>
                <strong>Don’t print this yet!</strong> You are currently using a local URL (
                <code>{cleanBase}</code>) which only works on this PC. Deploy to Vercel/Netlify
                first, then paste your live URL (e.g.{' '}
                <code>https://moyumee.vercel.app</code>) below to generate real scannable table
                QRs.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-6">
              <label
                htmlFor="qr-base-url"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#323246] mb-1.5"
              >
                Live Deployed Website URL
              </label>
              <input
                id="qr-base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://moyumee.vercel.app"
                className="w-full h-11 px-4 rounded-xl bg-[#faf7f2] border border-[#dfd7c8] text-[13.5px] text-[#222] focus:outline-none focus:border-[#ff3300]"
              />
            </div>

            <div className="md:col-span-4">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#323246] mb-1.5">
                QR Mode
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#f2ece1] border border-[#e7dfd1]">
                <button
                  type="button"
                  onClick={() => setMode('tables')}
                  className={`py-2 text-[11.5px] font-semibold uppercase rounded-full cursor-pointer ${
                    mode === 'tables' ? 'glass-btn-dark' : 'text-[#3b332b]'
                  }`}
                >
                  Tables (1–N)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('single')}
                  className={`py-2 text-[11.5px] font-semibold uppercase rounded-full cursor-pointer ${
                    mode === 'single' ? 'glass-btn-dark' : 'text-[#3b332b]'
                  }`}
                >
                  Single Counter
                </button>
              </div>
            </div>

            {mode === 'tables' && (
              <div className="md:col-span-2">
                <label
                  htmlFor="qr-table-count"
                  className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#323246] mb-1.5"
                >
                  Tables
                </label>
                <input
                  id="qr-table-count"
                  type="number"
                  min={1}
                  max={24}
                  value={tableCount}
                  onChange={(e) => setTableCount(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#faf7f2] border border-[#dfd7c8] text-[13.5px] text-[#222] focus:outline-none focus:border-[#ff3300] tabular-nums"
                />
              </div>
            )}
          </div>

          <p className="text-[12px] text-[#5e646a] mt-4">
            Store: <strong>{BRAND.addressFull}</strong> · WhatsApp Orders:{' '}
            <strong>{BRAND.whatsappDisplay}</strong>
          </p>
        </div>

        {/* Printable Standee Grid */}
        <div
          className={`grid gap-7 ${
            mode === 'single'
              ? 'grid-cols-1 max-w-sm mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {qrEntries.map((entry) => (
            <QRCard
              key={entry.url}
              url={entry.url}
              label={entry.label}
              sublabel={entry.sublabel}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
