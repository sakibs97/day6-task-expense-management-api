import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './schemas/category.schema';
import slugify from 'slugify';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<Category>,
  ) {}

  async create(dto: CreateCategoryDto) {
    const slug = (dto.slug || dto.name).toString();
    const slugified = slugify(slug, { lower: true, strict: true });
    const exists = await this.categoryModel
      .findOne({ slug: slugified, isDeleted: false })
      .lean();
    if (exists) {
      throw new Error('Category already exists');
    }
    const created = new this.categoryModel({ name: dto.name, slug: slugified });
    return created.save();
  }

  async findAll() {
    return this.categoryModel
      .find({ isDeleted: false })
      .sort({ name: 1 })
      .lean();
  }

  async findById(id: string) {
    const c = await this.categoryModel.findById(id);
    if (!c || c.isDeleted) throw new NotFoundException('Category not found');
    return c;
  }
}
