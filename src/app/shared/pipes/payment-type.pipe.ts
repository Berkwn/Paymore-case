import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'paymentType',
  standalone: true
})
export class PaymentTypePipe implements PipeTransform {
  transform(value: number): string {
    const types: Record<number, string> = {
      1: 'Kredi Kartı', 2: 'Nakit', 3: 'Offline Card', 
      4: 'İstanbul Kart', 5: 'QR', 6: 'METROPOL_QR', 
      7: 'Paymore_Pay', 8: 'MASTER_QR', 9: 'WALLMORE', 
      10: 'MULTINET', 11: 'SETCARD'
    };
    
    return types[value] || 'Bilinmeyen Ödeme Tipi'; 
  }
}