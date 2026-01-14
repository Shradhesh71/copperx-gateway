# CopperX Payment Gateway

A professional payment gateway built with Next.js and CopperX API for accepting crypto payments and generating invoices.

## Features

- ✅ Accept one-time crypto payments
- ✅ Generate invoices with multiple line items
- ✅ Webhook support for payment notifications
- ✅ Secure API integration
- ✅ Modern, responsive UI
- ✅ Success/Cancel pages
- ✅ Real-time payment status tracking

## Tech Stack

- **Framework**: Next.js 16.1.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: CopperX Payment API
- **Icons**: Lucide React

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
COPPERX_API_KEY=your_copperx_api_key_here
COPPERX_WEBHOOK_SECRET=your_webhook_secret_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**How to get your API key:**
1. Sign up at [CopperX Dashboard](https://dashboard.copperx.io/)
2. Navigate to Settings > API Keys
3. Generate a new API key
4. Copy and paste it into your `.env.local` file

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── checkout/route.ts      # Create checkout sessions
│   │   ├── invoice/route.ts       # Create and fetch invoices
│   │   ├── session/route.ts       # Get session status
│   │   └── webhook/route.ts       # Handle webhook events
│   ├── success/page.tsx           # Success page
│   ├── cancel/page.tsx            # Cancel page
│   └── page.tsx                   # Main page
├── components/
│   ├── PaymentForm.tsx            # Payment form component
│   └── InvoiceForm.tsx            # Invoice form component
└── lib/
    ├── types.ts                   # TypeScript types
    ├── constants.ts               # Constants and utilities
    └── utils.ts                   # Utility functions
```

## API Routes

### POST /api/checkout
Create a checkout session for one-time payments.

**Request:**
```json
{
  "productName": "Pro Plan",
  "description": "One-time access",
  "amount": "100000000"
}
```

**Response:**
```json
{
  "id": "session_id",
  "url": "https://buy.copperx.tech/payment/checkout-session/...",
  "status": "open"
}
```

### POST /api/invoice
Create an invoice.

**Request:**
```json
{
  "dueDate": "2026-02-15",
  "currency": "usdc",
  "lineItems": {
    "data": [
      {
        "priceData": {
          "currency": "usdc",
          "unitAmount": "50000000",
          "productData": {
            "name": "Consulting Service"
          }
        },
        "quantity": 1
      }
    ]
  }
}
```

### GET /api/session?id={sessionId}
Get checkout session status.

### POST /api/webhook
Receive webhook events from CopperX.

## Webhook Configuration

1. Go to [CopperX Dashboard](https://dashboard.copperx.io/)
2. Navigate to Settings > Webhooks
3. Add a new webhook endpoint: `https://yourdomain.com/api/webhook`
4. Copy the webhook secret and add it to your `.env.local` file
5. Select events to listen for:
   - `checkout_session.completed`
   - `checkout_session.expired`
   - `invoice.paid`
   - `invoice.payment_failed`

## Amount Format

CopperX uses the smallest unit for amounts:
- **1 USDC** = 1,000,000 units
- **$100 USDC** = 100,000,000 units
- **$0.50 USDC** = 500,000 units

Example in the UI:
```
Amount: 100000000
Display: $100.00 USDC
```

## Usage Examples

### Accept a Payment

1. Go to the "Accept Payment" tab
2. Enter product name: "Pro Plan"
3. Enter description: "Monthly subscription"
4. Enter amount: 50000000 (= $50 USDC)
5. Click "Proceed to Payment"
6. Customer is redirected to CopperX checkout page
7. After payment, customer is redirected to success page

### Create an Invoice

1. Go to the "Create Invoice" tab
2. Set due date (optional)
3. Add line items:
   - Product: "Web Design"
   - Amount: 500000000 (= $500 USDC)
   - Quantity: 1
4. Click "Create Invoice"
5. Share the generated invoice URL with your customer

## Testing

Use CopperX test mode and faucet for testing:
1. Enable test mode in CopperX dashboard
2. Use test API key in `.env.local`
3. Use CopperX faucet to get test tokens
4. Complete test payments

## Security

- API keys are stored in environment variables
- Webhook signatures are verified using HMAC-SHA256
- All API calls are server-side only
- HTTPS is required for production webhooks

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

1. Build the application: `npm run build`
2. Start production server: `npm start`
3. Configure environment variables
4. Set up webhook endpoint URL

## Support

For issues with CopperX API:
- Documentation: https://docs.copperx.io/
- API Reference: https://copperx.readme.io/reference
- Support: Contact CopperX support
