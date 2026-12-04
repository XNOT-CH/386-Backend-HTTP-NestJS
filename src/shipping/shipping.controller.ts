import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  calculate(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    // 1 แปลงข้อความเป็นตัวเลข
    const num = Number(weight);

    // 2 ตรวจน้ำหนัก ต้องเป็นตัวเลขมากกว่า 0
    if (weight === undefined || weight === '' || Number.isNaN(num) || num <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    // 3 ตรวจเขตพื้นที่ ต้องเป็น bangkok, north หรือ south
    if (zone !== 'bangkok' && zone !== 'north' && zone !== 'south') {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    // 4 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return this.shippingService.calculate(num, zone);
  }
}
