import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  calculate(@Query('units') units?: string, @Query('type') type?: string) {
    // 1 แปลงข้อความเป็นตัวเลข
    const num = Number(units);

    // 2 ตรวจจำนวนหน่วย ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป
    if (units === undefined || units === '' || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // 3 ตรวจประเภทผู้ใช้ไฟ
    if (type !== 'residential' && type !== 'business') {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    // 4 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return this.electricityService.calculate(num, type);
  }
}
