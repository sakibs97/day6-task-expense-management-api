import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ResponsePayload } from '../common/payloads/response.payload';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly svc: CategoriesService) {}

  @Post()
  async create(@Body() dto: CreateCategoryDto) {
    const created = await this.svc.create(dto);
    return new ResponsePayload(true, 'Category created', created);
  }

  @Get()
  async getAll() {
    const list = await this.svc.findAll();
    return new ResponsePayload(true, 'Categories fetched', list);
  }
}
