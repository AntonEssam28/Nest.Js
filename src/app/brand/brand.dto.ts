import { IsNotEmpty, IsString, Length } from "class-validator";
import { z } from "zod";

export const brandSchema = {
    name: z.string(),
    logo: z.string()
}

export class CreateBrandDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    name:string;

    @IsString()
    @IsNotEmpty()
    logo:string
}