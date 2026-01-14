import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.COPPERX_API_KEY;
  
  const diagnostics = {
    timestamp: new Date().toISOString(),
    apiKeyConfigured: !!apiKey,
    apiKeyPrefix: apiKey ? apiKey.substring(0, 10) + '...' : 'Not set',
    apiKeyLength: apiKey?.length || 0,
  };

  // Test connection to CopperX API
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    const startTime = Date.now();
    const response = await fetch('https://api.copperx.dev/api/v1/invoices?limit=1', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      ...diagnostics,
      connection: {
        status: 'success',
        statusCode: response.status,
        responseTime: `${responseTime}ms`,
        apiAccessible: response.ok,
        message: response.ok 
          ? '✅ API connection working' 
          : `⚠️ API returned ${response.status} - Check your API key`,
      },
    });
  } catch (error: any) {
    clearTimeout(timeoutId);
    
    let errorDetails = {
      status: 'failed',
      errorType: error.name,
      message: error.message,
    };

    if (error.name === 'AbortError') {
      errorDetails.message = '❌ Connection timeout - CopperX API is not responding';
    } else if (error.message.includes('ENOTFOUND')) {
      errorDetails.message = '❌ DNS resolution failed - Cannot find CopperX API';
    } else if (error.message.includes('ECONNREFUSED')) {
      errorDetails.message = '❌ Connection refused - CopperX API is not accepting connections';
    }

    return NextResponse.json({
      ...diagnostics,
      connection: errorDetails,
    }, { status: 500 });
  }
}
