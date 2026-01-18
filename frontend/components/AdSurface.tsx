'use client';

interface AdSurfaceProps {
  ad: {
    type: string;
    partner: { id: string; name: string; cta_url?: string };
    intent_category?: string;
    commercial_score?: number;
  };
  sessionId: string | null;
}

export function AdSurface({ ad, sessionId }: AdSurfaceProps) {
  const trackClick = async () => {
    try {
      await fetch('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ partner_id: ad.partner.id, session_id: sessionId })
      });
    } catch (error) {
      console.error('Failed to track click:', error);
    }
  };

  if (ad.type === 'vendor_recommendation') {
    return (
      <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-sm text-gray-600 mb-1">💡 Recommended:</p>
        <p className="font-semibold text-teal-700">{ad.partner.name}</p>
        <a
          href={ad.partner.cta_url || '#'}
          onClick={trackClick}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-2 text-sm text-teal-600 hover:underline"
        >
          Book a demo →
        </a>
      </div>
    );
  }

  if (ad.type === 'tool_embed') {
    return (
      <div className="mt-3 p-4 bg-gray-50 border rounded-lg">
        <p className="text-sm text-gray-600">📊 Try our calculator</p>
        <button
          onClick={trackClick}
          className="mt-2 text-sm text-teal-600 hover:underline"
        >
          Calculate gratuity →
        </button>
      </div>
    );
  }

  return null;
}
