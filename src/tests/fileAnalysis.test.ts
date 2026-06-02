import { analyzeFileContent } from '../utils/fileParser';
import { FileAnalysisController } from '../routes/fileAnalysis';

describe('File Analysis', () => {
  describe('analyzeFileContent', () => {
    it('should identify technical content', () => {
      const content = 'This is a Swagger API documentation.';
      expect(analyzeFileContent(content)).toBe('técnico');
    });

    it('should identify jokes', () => {
      const content = 'Why do programmers prefer dark mode? Because light attracts bugs!';
      expect(analyzeFileContent(content)).toBe('piada');
    });

    it('should return indeterminado for mixed content', () => {
      const content = 'This is a Swagger API documentation. Why do programmers prefer dark mode?';
      expect(analyzeFileContent(content)).toBe('indeterminado');
    });
  });

  describe('FileAnalysisController', () => {
    it('should return 200 status and message for valid file upload', () => {
      const controller = new FileAnalysisController();
      const file = { buffer: Buffer.from('This is a Swagger API documentation.') } as Express.Multer.File;
      const response = controller.uploadFile(file);
      expect(response.status).toBe(200);
      expect(response.message).toBe('técnico');
    });

    it('should return 400 status for no file upload', () => {
      const controller = new FileAnalysisController();
      const response = controller.uploadFile(null);
      expect(response.status).toBe(400);
      expect(response.message).toBe('No file uploaded');
    });
  });
});
