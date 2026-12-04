import { Injectable } from '@nestjs/common';

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    // ผ่อนผัน 3 วันแรก วันที่เกินจากนั้นต้องคิดค่าปรับ
    let chargeableDays = days - 3;
    if (chargeableDays < 0) {
      chargeableDays = 0;
    }

    // อัตราค่าปรับต่อวันตามประเภท
    let rate = 5; // general
    if (type === 'reserve') {
      rate = 20;
    } else if (type === 'reference') {
      rate = 50;
    }

    // ค่าปรับสูงสุดไม่เกิน 500 บาท
    let total = chargeableDays * rate;
    if (total > 500) {
      total = 500;
    }
    total = Math.round(total);

    return { days, type, chargeableDays, rate, total };
  }
}
