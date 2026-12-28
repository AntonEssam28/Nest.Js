import { Controller, Get, Param } from '@nestjs/common';
import { BrandService } from './brand.service.js';

@Controller('brand')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Get(':id')
  getOne(@Param('id') id: string) {
    return {
      message: 'Ok',
      success: true,
      data: {
        name: 'Nike',
        logo: 'https://nike-logo.com',
        id,
      },
    };
  }
}
