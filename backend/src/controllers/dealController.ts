import { Request, Response } from 'express';
import { Deal } from '../models/Deal';

export const listDeals = async (_req: Request, res: Response) => {
  const deals = await Deal.find({ isActive: true }).populate('placeId');
  res.json(deals);
};

export const createDeal = async (req: Request, res: Response) => {
  const deal = await Deal.create(req.body);
  res.status(201).json(deal);
};

export const toggleDeal = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deal = await Deal.findByIdAndUpdate(id, { isActive: req.body.isActive }, { new: true });
  res.json(deal);
};

