import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { GetExpensesDto } from './dto/get-expenses.dto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
  ) {}

  async create(dto: CreateExpenseDto) {
    const expense = new this.expenseModel({
      ...dto,
      date: dto.date ? new Date(dto.date) : new Date(),
    });
    return expense.save();
  }

  async findAll(query: GetExpensesDto) {
    const { month, categoryId, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;
    const filter: FilterQuery<Expense> = { isDeleted: false };

    if (categoryId) filter.categoryId = categoryId;
    if (month) {
      const [y, m] = month.split('-').map(Number);
      filter.date = { $gte: new Date(y, m - 1, 1), $lt: new Date(y, m, 1) };
    }

    const [items, total] = await Promise.all([
      this.expenseModel.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
      this.expenseModel.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  }
}
