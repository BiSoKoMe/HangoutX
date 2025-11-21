import dotenv from 'dotenv';

dotenv.config();

const requiredEnv = ['MONGO_URI', 'PORT'];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`[env] Missing environment variable: ${key}`);
  }
});

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  mongoUri: process.env.MONGO_URI ?? '',
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID ?? '',
  firebaseClientEmail: process.env.FIREBASE_CLIENT_EMAIL ?? '',
  firebasePrivateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') ?? '',
  googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY ?? '',
  qpayBaseUrl: process.env.QPAY_BASE_URL ?? 'https://api.qpay.mn/v2',
  qpayUsername: process.env.QPAY_USERNAME ?? '',
  qpayPassword: process.env.QPAY_PASSWORD ?? '',
  qpayInvoiceCode: process.env.QPAY_INVOICE_CODE ?? '',
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
};

