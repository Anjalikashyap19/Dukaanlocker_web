import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';

// Play Store link for the DukaanLocker app.
// The QR code and the click link both use this value.
const DOWNLOAD_URL =
  'https://play.google.com/store/apps/details?id=com.iadv.dukaanlocker&pcampaignid=web_share';

export default function DownloadQrWidget() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);

  // Hide the widget while the footer is on screen.
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') {
      setHidden(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(entries[0].isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download DukaanLocker"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={'dl-qr-widget' + (hidden ? ' is-hidden' : '')}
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
