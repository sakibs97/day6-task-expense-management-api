/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Expense } from '../expenses/schemas/expense.schema';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
  ) {}

  async summaryForMonth(month: string) {
    const [y, m] = month.split('-').map(Number);
    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 1);

    const [summary] = await this.expenseModel.aggregate([
      { $match: { isDeleted: false, date: { $gte: start, $lt: end } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const byCategory = await this.expenseModel.aggregate([
      { $match: { isDeleted: false, date: { $gte: start, $lt: end } } },
      { $group: { _id: '$categoryId', total: { $sum: '$amount' } } },
    ]);

    return { total: summary?.total || 0, byCategory };
  }
}
