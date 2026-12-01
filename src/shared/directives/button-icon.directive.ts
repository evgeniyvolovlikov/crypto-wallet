import {computed, Directive, input} from '@angular/core';

@Directive({
    standalone: true,
    selector: 'img[appButtonIcon]',
    host: {'[attr.src]': 'currentUrl() || null'},
})
export class ButtonIconDirective {
    public readonly isActive = input<boolean>(false, {alias: 'appButtonIcon'});
    public readonly url = input<string | null>(null);
    public readonly activeUrl = input<string | null>(null);

    public readonly currentUrl = computed(() => {
        const active = this.isActive();
        const activeSrc = this.activeUrl();
        const defaultSrc = this.url();

        return active ? (activeSrc ?? defaultSrc ?? '') : (defaultSrc ?? activeSrc ?? '');
    });
}
