import { Body, Controller, Get, ConflictException, Post, UseFilters, UsePipes } from '@nestjs/common';
import { z } from 'zod';
import { BrandService } from './brand.service.js';
import { GlobalExceptionFilter } from '../../common/filter/http-exception.filter.js';
import { ZodValidationPipe } from '../../common/pipe/validation.pipe.js';
import { brandSchema } from './brand.dto.js';

@Controller('brand')
export class BrandController {
  // constructor(private readonly brandService: BrandService) {}

  @Post()
  @UseFilters(GlobalExceptionFilter)
  @UsePipes(new ZodValidationPipe(z.object(brandSchema)))
  create(@Body() { name, logo }: { name: string; logo: string }){
    if(name === 'nike'){
      throw new ConflictException('Brand already exists');
    }
    return{
      message:'Ok',
      success:true,
      data:{
        name:"Nike",
        logo:"https://nike-logo.com"
      }
    }
  }

  @Get('/:id')
  getOne( id: string){
    return{
      message:'Ok',
      success:true,
      data:{
        name:"Nike",
        logo:"https://nike-logo.com"
      }
    }
  }
}