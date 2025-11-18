import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { storage } from '@repo/chrome-extension-utils/utils';

function Popup() {
  const [analysisCount, setAnalysisCount] = useState(0);
  const [lastAnalysis, setLastAnalysis] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const data = await storage.get(['analysisCount', 'lastAnalysis']);
    setAnalysisCount(data.analysisCount || 0);
    setLastAnalysis(data.lastAnalysis);
  }

  return (
    <div style={{ width: '400px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
          🎯 LinkedIn Profile Analyzer
        </h1>
        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
          AI-powered profile insights and recommendations
        </p>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
        <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Analyses Performed</div>
        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a' }}>{analysisCount}</div>
      </div>

      {lastAnalysis ? (
        <div style={{ background: '#f0fdf4', borderRadius: '8px', padding: '16px', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#166534', marginBottom: '8px' }}>
            Last Analysis Result
          </div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#15803d', marginBottom: '4px' }}>
            {lastAnalysis.score}/100
          </div>
          <div style={{ fontSize: '12px', color: '#166534', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {lastAnalysis.competitiveness} Competitiveness
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '24px', color: '#94a3b8', fontSize: '14px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
          <div>Visit a LinkedIn profile and click "Analyze Profile" to get started</div>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '12px', background: '#eff6ff', borderRadius: '8px', fontSize: '12px', color: '#1e40af' }}>
        <strong>💡 Pro Tip:</strong> Navigate to any LinkedIn profile and click the floating "Analyze Profile" button to get instant insights!
      </div>

      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e2e8f0', fontSize: '11px', color: '#94a3b8', textAlign: 'center' }}>
        <div>
          <strong>Premium Features Coming Soon:</strong><br />
          • Industry benchmarking<br />
          • Keyword optimization<br />
          • A/B testing suggestions
        </div>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
