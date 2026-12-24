import { QRCodeSVG } from 'qrcode.react';

// Play Store link for the DukaanLocker app.
// The QR code and the click link both use this value.
const DOWNLOAD_URL =
  'https://play.google.com/store/apps/details?id=com.iadv.dukaanlocker&pcampaignid=web_share';

export default function DownloadQrWidget() {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download DukaanLocker"
      className="dl-qr-widget"
    >
      <span className="dl-qr-box">
        <QRCodeSVG
          value={DOWNLOAD_URL}
          size={96}
          bgColor="transparent"
          fgColor="#ffffff"
          level="M"
          marginSize={0}
        />
      </span>
      <span className="dl-qr-text">
        <span className="dl-qr-line1">download</span>
        <span className="dl-qr-line2">DukaanLocker</span>
      </span>
    </a>
  );
}
