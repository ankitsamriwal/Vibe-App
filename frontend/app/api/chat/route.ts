import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message, session_id } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!n8nWebhookUrl) {
      // Fallback response when n8n is not configured
      return NextResponse.json({
        response: "I'm a UAE Payroll Assistant. To fully enable me, please configure the n8n webhook URL. In the meantime, I can help you understand that UAE payroll involves WPS compliance, gratuity calculations, and freezone-specific regulations.",
        ad: null,
        session_id: session_id || crypto.randomUUID()
      });
    }

    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, session_id })
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to process message',
        response: "I'm sorry, I'm having trouble processing your request right now. Please try again.",
        ad: null,
        session_id: null
      },
      { status: 500 }
    );
  }
}
