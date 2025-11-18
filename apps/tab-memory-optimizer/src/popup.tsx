import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { formatBytes } from '@repo/chrome-extension-utils/utils';

function Popup() {
  const [tabCount, setTabCount] = useState(0);
  const [suspendedCount, setSuspendedCount] = useState(0);

  useEffect(() => {
    loadTabInfo();
  }, []);

  async function loadTabInfo() {
    const tabs = await chrome.tabs.query({});
    setTabCount(tabs.length);
    setSuspendedCount(tabs.filter(t => t.discarded).length);
  }

  async function suspendAllInactive() {
    const tabs = await chrome.tabs.query({ active: false });
    for (const tab of tabs) {
      if (tab.id && !tab.pinned && !tab.url?.startsWith('chrome://')) {
        await chrome.tabs.discard(tab.id);
      }
    }
    loadTabInfo();
  }

  return (
    <div style={{ width: '300px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
        ⚡ Tab Memory Optimizer
      </h1>
      <p style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#666' }}>
        Reduce memory usage
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Total Tabs</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a' }}>{tabCount}</div>
        </div>
        <div style={{ background: '#ecfdf5', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '12px', color: '#059669', marginBottom: '4px' }}>Suspended</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#047857' }}>{suspendedCount}</div>
        </div>
      </div>

      <button
        onClick={suspendAllInactive}
        style={{
          width: '100%',
          padding: '12px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Suspend All Inactive Tabs
      </button>

      <div style={{ marginTop: '16px', fontSize: '11px', color: '#94a3b8', textAlign: 'center' }}>
        Tabs are auto-suspended after 30 minutes of inactivity
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
