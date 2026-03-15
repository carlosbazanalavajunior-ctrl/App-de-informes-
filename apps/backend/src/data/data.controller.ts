import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('students')
export class DataController {
  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  async importCsv(@UploadedFile() file?: any) {
    if (!file) {
      return {
        data: null,
        error: { message: 'No se recibió ningún archivo.' },
      };
    }

    // En esta fase solo simulamos la importación.
    // Más adelante se parseará el CSV y se guardará en la base de datos.
    return {
      data: {
        importedCount: 0,
        fileName: file.originalname,
      },
      error: null,
    };
  }
}

