import {Pipe, type PipeTransform} from '@angular/core';

export type CaseType = 'titlecase' | 'uppercase';

@Pipe({standalone: true, name: 'legacyuppercase'})
export class LegacyUpperCasePipe implements PipeTransform {
    public transform<T>(value: T, type: CaseType = 'uppercase'): T | string {
        if (typeof value !== 'string') {
            return value;
        }

        return type === 'uppercase'
            ? value.toUpperCase()
            : value
                  .toLowerCase()
                  .split(' ')
                  .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
                  .join(' ');
    }
}
