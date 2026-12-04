import { Injectable } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    // ขั้นบันได 150 หน่วยแรก หน่วยละ 3 บาท ส่วนที่เกิน หน่วยละ 4 บาท
    let energyCharge = 0;
    if (units <= 150) {
      energyCharge = units * 3;
    } else {
      energyCharge = 150 * 3 + (units - 150) * 4;
    }

    // ค่าบริการรายเดือนตามประเภท
    let serviceCharge = 40; // residential
    if (type === 'business') {
      serviceCharge = 90;
    }

    const total = Math.round(energyCharge + serviceCharge);

    return { units, type, energyCharge, serviceCharge, total };
  }
}
