'use client';

import { useState } from 'react';
import PaymentForm from '@/components/PaymentForm';
import InvoiceForm from '@/components/InvoiceForm';
import { CreditCard, FileText, CheckCircle2, XCircle } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'payment' | 'invoice'>('payment');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            CopperX Payment Gateway
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Accept crypto payments and create invoices seamlessly
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab('payment')}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'payment'
                    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/10'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                Accept Payment
              </button>
              <button
                onClick={() => setActiveTab('invoice')}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'invoice'
                    ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/10'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <FileText className="w-5 h-5" />
                Create Invoice
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              {activeTab === 'payment' ? (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                    Accept Payment
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Create a checkout session for one-time crypto payments
                  </p>
                  <PaymentForm />
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                    Create Invoice
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Generate an invoice for your customers to pay with crypto
                  </p>
                  <InvoiceForm />
                </div>
              )}
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Secure Payments
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    All transactions are secured and verified on-chain
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Easy Invoicing
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Create and share professional invoices instantly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
