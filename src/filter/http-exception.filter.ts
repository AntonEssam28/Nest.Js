import { ArgumentsHost,Catch,ExceptionFilter,HttpException } from "@nestjs/common";
import type {Response} from 'express'

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    if(host.getType() === 'http'){
        const res = host.switchToHttp().getResponse<Response>();
        res.json({
            message: exception.message,
            success: false,
            statusCode: exception.stack,
        })
    }
    };
  }
