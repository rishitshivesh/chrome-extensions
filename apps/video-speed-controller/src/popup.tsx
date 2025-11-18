import React from 'react';
import { createRoot } from 'react-dom/client';

function Popup() {
  return (
    <div style={{ width: '320px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
        🎬 Video Speed Controller Pro
      </h1>
      <p style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#666' }}>
        Advanced playback controls for all video players with keyboard shortcuts
      </p>

      <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '16px' }}>
        <div style={{ fontSize: '13px', color: '#334155', marginBottom: '12px' }}>
          <strong>Status:</strong> Active
        </div>
        <div style={{ fontSize: '12px', color: '#64748b' }}>
          This extension is running and ready to help you!
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '16px', background: '#eff6ff', borderRadius: '8px', fontSize: '12px', color: '#1e40af' }}>
        <strong>💎 Premium: Per-site preferences, frame-by-frame navigation, video bookmarks</strong>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
