import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { GetExpensesDto } from './dto/get-expenses.dto';
import { ResponsePayload } from '../common/payloads/response.payload';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly svc: ExpensesService) {}

  @Post()
  async create(@Body() dto: CreateExpenseDto) {
    const expense = await this.svc.create(dto);
    return new ResponsePayload(true, 'Expense created', expense);
  }

  @Get()
  async findAll(@Query() query: GetExpensesDto) {
    const result = await this.svc.findAll(query);
    return new ResponsePayload(true, 'Expenses fetched', result.items, {
      total: result.total,
      page: result.page,
      limit: result.limit,
    });
  }
}
