import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { amount, productName, description, successUrl, cancelUrl } = await request.json();

    if (!amount || !productName) {
      return NextResponse.json(
        { error: 'Amount and product name are required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.COPPERX_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    
    const response = await fetch('https://api.copperx.dev/api/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        successUrl: successUrl || `${baseUrl}/success`,
        cancelUrl: cancelUrl || `${baseUrl}/cancel`,
        lineItems: {
          data: [
            {
              priceData: {
                currency: 'usdc',
                unitAmount: amount,
                productData: {
                  name: productName,
                  description: description || '',
                },
              },
            },
          ],
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { error: 'Failed to create checkout session', details: error },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
