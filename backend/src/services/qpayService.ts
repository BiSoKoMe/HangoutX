import axios from 'axios';
import { env } from '../config/env';

interface InvoicePayload {
  invoice_code: string;
  sender_invoice_no: string;
  invoice_receiver_code: string;
  invoice_description: string;
  amount: number;
  callback_url: string;
}

export const createQPayInvoice = async (payload: InvoicePayload) => {
  if (!env.qpayUsername || !env.qpayPassword || !env.qpayInvoiceCode) {
    console.warn('[qpay] Missing credentials, returning mock invoice');
    return {
      invoice_id: `mock-${Date.now()}`,
      urls: [],
    };
  }

  const tokenResponse = await axios.post(
    `${env.qpayBaseUrl}/auth/token`,
    {
      client_id: env.qpayUsername,
      client_secret: env.qpayPassword,
      grant_type: 'client_credentials',
    },
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );

  const { access_token } = tokenResponse.data;

  const invoiceResponse = await axios.post(
    `${env.qpayBaseUrl}/invoice`,
    { ...payload, invoice_code: env.qpayInvoiceCode },
    { headers: { Authorization: `Bearer ${access_token}` } }
  );

  return invoiceResponse.data;
};

