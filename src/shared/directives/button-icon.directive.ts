import {
    computed,
    Directive,
    effect,
    inject,
    input,
    TemplateRef,
    ViewContainerRef,
} from '@angular/core';

interface AppButtonIconContext {
    $implicit: string;
    active: boolean;
}

@Directive({standalone: true, selector: 'img[appButtonIcon]'})
export class ButtonIconDirective {
    private readonly tpl = inject(TemplateRef<AppButtonIconContext>);
    private readonly vcr = inject(ViewContainerRef);

    public readonly isActive = input<boolean>(false, {alias: 'appButtonIcon'});
    public readonly url = input<string | null>(null);
    public readonly activeUrl = input<string | null>(null);

    public readonly currentUrl = computed(() => {
        const active = this.isActive();
        const activeSrc = this.activeUrl();
        const defaultSrc = this.url();

        return active ? (activeSrc ?? defaultSrc ?? '') : (defaultSrc ?? activeSrc ?? '');
    });

    constructor() {
        const viewRef = this.vcr.createEmbeddedView(this.tpl, {
            $implicit: this.currentUrl(),
            active: this.isActive(),
        });

        effect(() => {
            viewRef.context.$implicit = this.currentUrl();
            viewRef.context.active = this.isActive();
            viewRef.markForCheck();
        });
    }
}
