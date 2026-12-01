import {ChangeDetectionStrategy, Component, input, model, output} from '@angular/core';

@Component({
    standalone: true,
    selector: 'app-search-input',
    template: `
        <div
            class="search-input"
            [class.search-input--disabled]="disabled()"
        >
            <input
                class="search-input__field"
                [type]="type()"
                [placeholder]="placeholder()"
                [attr.aria-label]="placeholder() || 'Поиск'"
                [disabled]="disabled()"
                [value]="value()"
                (input)="onInput($event)"
            />

            @if (value()) {
                <button
                    type="button"
                    class="search-input__clear"
                    aria-label="Очистить поиск"
                    [disabled]="disabled()"
                    (click)="onClear()"
                >
                    ✕
                </button>
            } @else if (iconUrl()) {
                <div class="search-input__icon">
                    <img
                        [src]="iconUrl()"
                        width="20"
                        height="20"
                        alt=""
                    />
                </div>
            }
        </div>
    `,
    styleUrl: './search-input.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchInputComponent {
    public readonly iconUrl = input<string>('/icons/search.svg');
    public readonly type = input<'email' | 'search' | 'text'>('text');
    public readonly placeholder = input<string>('Поиск...');
    public readonly disabled = input<boolean>(false);
    public readonly value = model<string>('');
    public readonly controlValue = output<string>();

    protected onInput(event: Event): void {
        const nextValue = (event.target as HTMLInputElement).value;

        this.value.set(nextValue);
        this.controlValue.emit(nextValue);
    }

    protected onClear(): void {
        this.value.set('');
        this.controlValue.emit('');
    }
}
