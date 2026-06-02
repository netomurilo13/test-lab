import { Controller, Post, UploadedFile, UseInterceptors, HttpStatus } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { analyzeFileContent } from '../utils/fileParser';

@Controller('file-analysis')
export class FileAnalysisController {
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@UploadedFile() file: Express.Multer.File): { status: number; message: string } {
    if (!file) {
      return { status: HttpStatus.BAD_REQUEST, message: 'No file uploaded' };
    }
    const result = analyzeFileContent(file.buffer.toString());
    return { status: HttpStatus.OK, message: result };
  }
}
