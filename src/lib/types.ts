export interface CheckoutSession {
  id: string;
  url: string;
  mode: string;
  status: string;
  paymentStatus: 'unpaid' | 'paid' | 'no_payment_required';
  currency: string;
  amountSubtotal: string;
  amountTotal: string;
  lineItems: {
    object: string;
    data: LineItem[];
  };
}

export interface LineItem {
  id: string;
  description?: string;
  quantity: number;
  price: Price;
  amountTotal: string;
  currency: string;
}

export interface Price {
  id: string;
  currency: string;
  unitAmount: string;
  type: string;
  product: Product;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
}

export interface Invoice {
  id: string;
  hostedInvoiceUrl: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectable';
  currency: string;
  amountDue: string;
  amountPaid: string;
  amountRemaining: string;
  dueDate: string;
  lineItems: {
    object: string;
    data: LineItem[];
  };
}

export interface WebhookEvent {
  id: string;
  apiVersion: string;
  created: number;
  object: string;
  type: string;
  data: {
    object: CheckoutSession | Invoice;
  };
}
