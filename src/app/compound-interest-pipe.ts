import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'compoundInterest',
})
export class CompoundInterestPipe implements PipeTransform {
  private cache = new Map<string, number>();
  
  transform(P: number, r: number, n: number, t: number): number {
    const key = `${P}_${r}_${n}_${t}`;

    if (this.cache.has(key)) {
      return this.cache.get(key)!;
    
    }
    
    console.log('рахуємо', key);

    const result = P * ((1 + r / n) ** (n * t));
    this.cache.set(key, result);

    console.log('записів у кеші:', this.cache.size);
    return result;
  }
}
