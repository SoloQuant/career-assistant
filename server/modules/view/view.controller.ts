import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

@Controller()
export class ViewController {
  @Get(['/', '*'])
  render(@Res() res: Response): void {
    const file = join(process.cwd(), 'dist/client/index.html');
    if (!existsSync(file)) {
      res.status(503).send('前端尚未构建，请先执行构建');
      return;
    }
    res.type('html').send(readFileSync(file, 'utf-8'));
  }
}
