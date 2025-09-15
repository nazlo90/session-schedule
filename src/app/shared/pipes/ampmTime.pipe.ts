import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'ampmTime' })
export class AmPmTimePipe implements PipeTransform {
  transform(time: string | undefined): string {
    if (!time) return '';
    const [hours, minutes] = time.split(':').map(Number);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hh = hours % 12 === 0 ? 12 : hours % 12;
    return `${hh}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  }
}
