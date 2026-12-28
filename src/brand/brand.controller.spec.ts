import { Body, Controller, Get, ConflictException, Post, UseFilters } from '@nestjs/common';
import { BrandService } from './brand.service.js';
import { GlobalExceptionFilter } from '../filter/http-exception.filter.js';

@Controller('brand')
export class BrandController {
  // constructor(private readonly brandService: BrandService) {}

  @Post()
  @UseFilters(GlobalExceptionFilter)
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