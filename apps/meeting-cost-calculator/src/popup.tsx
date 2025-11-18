import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { storage } from '@repo/chrome-extension-utils/utils';

function Popup() {
  const [hourlyRate, setHourlyRate] = useState(50);
  const [currency, setCurrency] = useState('USD');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    const data = await storage.get(['settings']);
    if (data.settings) {
      setHourlyRate(data.settings.defaultHourlyRate);
      setCurrency(data.settings.currency);
    }
  }

  async function saveSettings() {
    await storage.set({
      settings: {
        defaultHourlyRate: hourlyRate,
        currency,
      },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div style={{ width: '350px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
        💰 Meeting Cost Calculator
      </h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#666' }}>
        Track the real cost of your meetings
      </p>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
          Default Hourly Rate
        </label>
        <input
          type="number"
          value={hourlyRate}
          onChange={(e) => setHourlyRate(Number(e.target.value))}
          style={{
            width: '100%',
            padding: '10px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
          Currency
        </label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
            boxSizing: 'border-box',
            background: 'white',
          }}
        >
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
          <option value="JPY">JPY (¥)</option>
          <option value="INR">INR (₹)</option>
        </select>
      </div>

      <button
        onClick={saveSettings}
        style={{
          width: '100%',
          padding: '12px',
          background: saved ? '#10b981' : '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
      >
        {saved ? '✓ Saved!' : 'Save Settings'}
      </button>

      <div style={{ marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', color: '#475569' }}>
        <strong style={{ display: 'block', marginBottom: '8px', color: '#0f172a' }}>How it works:</strong>
        <ol style={{ margin: 0, paddingLeft: '20px' }}>
          <li style={{ marginBottom: '4px' }}>Join a Google Meet or Zoom meeting</li>
          <li style={{ marginBottom: '4px' }}>See real-time cost in the top-right corner</li>
          <li>Cost = Time × Attendees × Hourly Rate</li>
        </ol>
      </div>

      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e2e8f0', fontSize: '11px', color: '#94a3b8', textAlign: 'center' }}>
        <strong>Premium Features:</strong><br />
        • Individual rates per attendee<br />
        • Department cost allocation<br />
        • Meeting analytics dashboard
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
