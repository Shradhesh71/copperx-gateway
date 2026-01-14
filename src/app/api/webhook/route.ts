import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-webhook-signature');

    // Verify webhook signature for security
    const webhookSecret = process.env.COPPERX_WEBHOOK_SECRET;
    if (webhookSecret && signature) {
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(body)
        .digest('hex');

      if (signature !== expectedSignature) {
        return NextResponse.json(
          { error: 'Invalid signature' },
          { status: 401 }
        );
      }
    }

    const event = JSON.parse(body);

    // Handle different webhook events
    switch (event.type) {
      case 'checkout_session.completed':
        console.log('Payment completed:', event.data.object.id);
        // Handle successful payment
        // Update database, send confirmation email, etc.
        break;

      case 'checkout_session.expired':
        console.log('Session expired:', event.data.object.id);
        // Handle expired session
        break;

      case 'invoice.paid':
        console.log('Invoice paid:', event.data.object.id);
        // Handle paid invoice
        break;

      case 'invoice.payment_failed':
        console.log('Invoice payment failed:', event.data.object.id);
        // Handle failed invoice payment
        break;

      default:
        console.log('Unhandled event type:', event.type);
    }

    // Always return 200 to acknowledge receipt
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}
