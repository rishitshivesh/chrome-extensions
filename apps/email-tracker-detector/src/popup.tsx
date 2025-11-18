import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { storage } from '@repo/chrome-extension-utils/utils';

function Popup() {
  const [blockedCount, setBlockedCount] = useState(0);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 1000);
    return () => clearInterval(interval);
  }, []);

  async function loadData() {
    const data = await storage.get(['blockedCount']);
    setBlockedCount(data.blockedCount || 0);
  }

  return (
    <div style={{ width: '300px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
        🛡️ Email Tracker Detector
      </h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#666' }}>
        Protecting your email privacy
      </p>

      <div style={{ background: '#fee2e2', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#dc2626' }}>
          {blockedCount}
        </div>
        <div style={{ fontSize: '14px', color: '#991b1b', marginTop: '4px' }}>
          Trackers Blocked
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '12px', background: '#fef3c7', borderRadius: '8px', fontSize: '12px', color: '#92400e' }}>
        <strong>🔒 Protected:</strong> Email tracking pixels are automatically blocked across all websites.
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
