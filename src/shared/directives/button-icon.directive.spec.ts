import {Component} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {describe, expect, it} from 'vitest';

import {ButtonIconDirective} from './button-icon.directive';

@Component({
    imports: [ButtonIconDirective],
    template: `
        <img
            [appButtonIcon]="active"
            url="/icons/eye.svg"
            activeUrl="/icons/eye-opened.svg"
            alt=""
        />
    `,
})
class TestHostComponent {
    public active = false;
}

describe('ButtonIconDirective', () => {
    it('binds src on a regular img and switches the active icon', () => {
        const fixture = TestBed.createComponent(TestHostComponent);

        fixture.detectChanges();

        const host = fixture.nativeElement as HTMLElement;
        const icon = host.querySelector('img');

        expect(icon?.getAttribute('src')).toBe('/icons/eye.svg');

        fixture.componentInstance.active = true;
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();

        expect(icon?.getAttribute('src')).toBe('/icons/eye-opened.svg');
    });
});
