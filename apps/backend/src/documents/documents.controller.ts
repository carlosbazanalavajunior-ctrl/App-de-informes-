import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('documents')
export class DocumentsController {
  @Post('upload')
  @UseInterceptors(FilesInterceptor('files'))
  async uploadDocuments(@UploadedFiles() files?: any[]) {
    if (!files || files.length === 0) {
      return {
        data: null,
        error: { message: 'No se recibió ningún archivo.' },
      };
    }

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    const accepted = files.filter((file) =>
      allowedTypes.includes(file.mimetype),
    );

    if (accepted.length === 0) {
      return {
        data: null,
        error: {
          message: 'Ningún archivo tiene un formato soportado (PDF o Word).',
        },
      };
    }

    // En esta fase solo simulamos el registro de los documentos.
    // Más adelante se extraerá el texto y se guardará en la base de datos
    // (por ejemplo, en Supabase) para usarlo como base de conocimiento.

    return {
      data: {
        count: accepted.length,
        files: accepted.map((file) => ({
          id: file.filename ?? file.originalname,
          fileName: file.originalname,
          mimeType: file.mimetype,
        })),
      },
      error: null,
    };
  }
}

