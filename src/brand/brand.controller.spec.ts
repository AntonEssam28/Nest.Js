import { Body, Controller, Get, ConflictException, Post } from '@nestjs/common';
import { BrandService } from './brand.service.js';

@Controller('brand')
export class BrandController {
  // constructor(private readonly brandService: BrandService) {}

  @Post()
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