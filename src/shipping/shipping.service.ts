import { Injectable } from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculate(weight: number, zone: string) {
    // กิโลกรัมแรก 50 บาท ส่วนที่เกินปัดขึ้นเป็นกิโลกรัม กิโลกรัมละ 18 บาท
    let baseFee = 50;
    if (weight > 1) {
      const extraKg = Math.ceil(weight - 1);
      baseFee = 50 + extraKg * 18;
    }

    // ค่าบริการตามเขตพื้นที่
    let zoneFee = 0;
    if (zone === 'north') {
      zoneFee = 10;
    } else if (zone === 'south') {
      zoneFee = 25;
    }

    const total = Math.round(baseFee + zoneFee);

    return { weight, zone, baseFee, zoneFee, total };
  }
}
