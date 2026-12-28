import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductModule } from './product/product.module.js';
import { CategoryModule } from './app/category/category.module.js';
import { BrandModule } from './app/brand/brand.module.js';

@Module({
  imports: [ProductModule, CategoryModule, BrandModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
