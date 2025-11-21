import { Response } from 'express';
import { Booking } from '../models/Booking';
import { AuthenticatedRequest } from '../middleware/auth';
import { createQPayInvoice } from '../services/qpayService';
import { env } from '../config/env';

export const createBooking = async (req: AuthenticatedRequest, res: Response) => {
  const booking = await Booking.create({
    ...req.body,
    userId: req.user?.uid,
  });

  const invoice = await createQPayInvoice({
    invoice_code: env.qpayInvoiceCode,
    sender_invoice_no: `INV-${booking.id}`,
    invoice_receiver_code: req.user?.uid ?? 'guest',
    invoice_description: `Booking for ${booking.placeId}`,
    amount: req.body.amount ?? 0,
    callback_url: `${env.appUrl}/api/payments/qpay/${booking.id}`,
  });

  booking.paymentReference = invoice.invoice_id;
  await booking.save();

  res.status(201).json({ booking, invoice });
};

export const listBookings = async (req: AuthenticatedRequest, res: Response) => {
  const filters = req.user?.role === 'admin' ? {} : { userId: req.user?.uid };
  const bookings = await Booking.find(filters).sort({ createdAt: -1 });
  res.json(bookings);
};

