import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleCase',
  standalone: true
})
export class TitleCasePipe implements PipeTransform {

  transform(value: number[]): unknown {
  //   if (typeof value !== 'string' || !value.trim()) {
  //   return value;
  // }

//  const text = value as string;
// const titleCaseWords = text.split(' ').map(word => word.charAt(0).toUpperCase()+ word.slice(1).toLowerCase());
// return titleCaseWords.join(' ');

 if (!Array.isArray(value) || value.length === 0) {
      return 0;
    }

    return value.reduce((total, current) => total + current, 0);

  }
}
