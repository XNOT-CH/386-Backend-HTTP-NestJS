import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(@Query('days') days?: string, @Query('type') type?: string) {
    // 1 แปลงข้อความเป็นตัวเลข
    const num = Number(days);

    // 2 ตรวจจำนวนวัน ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป
    if (days === undefined || days === '' || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // 3 ตรวจประเภทหนังสือ
    if (type !== 'general' && type !== 'reserve' && type !== 'reference') {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    // 4 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return this.fineService.calculate(num, type);
  }
}
