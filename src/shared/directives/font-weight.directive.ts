import {Directive, effect, ElementRef, inject, input, Renderer2} from '@angular/core';

@Directive({standalone: true, selector: '[appFontWeight]'})
export class FontWeightDirective {
    private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly renderer = inject(Renderer2);

    public readonly fontWeight = input<number | string, number | string>('bold', {
        alias: 'appFontWeight',
        transform: (value) => (value === '' ? 'bold' : value),
    });

    constructor() {
        effect(() => {
            this.renderer.setStyle(
                this.el.nativeElement,
                'font-weight',
                this.fontWeight(),
            );
        });
    }
}
