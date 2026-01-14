'use client';

import { useState } from 'react';
import { Loader2, FileText } from 'lucide-react';

interface InvoiceFormProps {
  onSuccess?: (invoiceUrl: string) => void;
}

interface LineItem {
  productName: string;
  unitAmount: string;
  quantity: number;
}

export default function InvoiceForm({ onSuccess }: InvoiceFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [invoiceUrl, setInvoiceUrl] = useState('');
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { productName: '', unitAmount: '', quantity: 1 }
  ]);
  const [dueDate, setDueDate] = useState('');

  const addLineItem = () => {
    setLineItems([...lineItems, { productName: '', unitAmount: '', quantity: 1 }]);
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: string | number) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], [field]: value };
    setLineItems(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setInvoiceUrl('');

    try {
      const response = await fetch('/api/invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dueDate: dueDate || undefined,
          currency: 'usdc',
          lineItems: {
            data: lineItems.map(item => ({
              priceData: {
                currency: 'usdc',
                unitAmount: item.unitAmount,
                productData: {
                  name: item.productName,
                },
              },
              quantity: item.quantity,
            })),
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create invoice');
      }

      if (data.hostedInvoiceUrl) {
        setInvoiceUrl(data.hostedInvoiceUrl);
        onSuccess?.(data.hostedInvoiceUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Due Date (Optional)
        </label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
        />
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Leave empty for 30 days from now
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Line Items
          </label>
          <button
            type="button"
            onClick={addLineItem}
            className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded transition-colors"
          >
            + Add Item
          </button>
        </div>

        {lineItems.map((item, index) => (
          <div key={index} className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  required
                  value={item.productName}
                  onChange={(e) => updateLineItem(index, 'productName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white text-sm"
                  placeholder="Product/Service name"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={item.unitAmount}
                    onChange={(e) => updateLineItem(index, 'unitAmount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white text-sm"
                    placeholder="Amount (units)"
                  />
                  <input
                    type="number"
                    required
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(index, 'quantity', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white text-sm"
                    placeholder="Quantity"
                  />
                </div>
              </div>
              {lineItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLineItem(index)}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}

      {invoiceUrl && (
        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg space-y-3">
          <p className="text-green-600 dark:text-green-400 text-sm font-medium flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Invoice created successfully!
          </p>
          <a
            href={invoiceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
          >
            View Invoice
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Creating Invoice...
          </>
        ) : (
          'Create Invoice'
        )}
      </button>
    </form>
  );
}
