import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';

import {ButtonIconDirective} from '../../directives/button-icon.directive';

export type ButtonType = 'button' | 'reset' | 'submit';
export type ButtonVariant = 'ghost' | 'primary' | 'secondary';

@Component({
    standalone: true,
    selector: 'app-button',
    imports: [ButtonIconDirective],
    template: `
        <button
            class="btn"
            [class.btn--primary]="variant() === 'primary'"
            [class.btn--secondary]="variant() === 'secondary'"
            [class.btn--ghost]="variant() === 'ghost'"
            [class.btn--full]="fullWidth()"
            [type]="type()"
            [disabled]="disabled() || loading()"
            (click)="handleClick($event)"
        >
            @if (loading()) {
                <span
                    class="btn__spinner"
                    aria-hidden="true"
                ></span>
            }

            @if ((iconUrl() || activeIconUrl()) && !loading()) {
                <img
                    class="btn__icon"
                    [appButtonIcon]="active()"
                    [url]="iconUrl()"
                    [activeUrl]="activeIconUrl()"
                    width="18"
                    height="18"
                    alt=""
                />
            }

            <span class="btn__content">
                <ng-content />
            </span>
        </button>
    `,
    styles: `
        :host {
            display: inline-block;
        }

        :host(.full-width) {
            display: block;
            width: 100%;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px 32px;
            border-radius: 10px;
            border: 1px solid transparent;
            font-family: inherit;
            font-size: 15px;
            font-weight: 500;
            line-height: 1.2;
            cursor: pointer;
            transition:
                background-color 0.2s ease,
                color 0.2s ease,
                opacity 0.2s ease,
                transform 0.1s ease;
        }

        .btn__content {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .btn--full {
            width: 100%;
        }

        /* Основная синяя кнопка (как на макете) */
        .btn--primary {
            background-color: #4f7df3;
            color: #ffffff;
        }

        .btn--primary:hover:not(:disabled) {
            background-color: #3d6be0;
        }

        /* Второстепенная кнопка в цвет инпутов */
        .btn--secondary {
            background-color: #2b2f3a;
            color: #ffffff;
        }

        .btn--secondary:hover:not(:disabled) {
            background-color: #363b49;
        }

        /* Прозрачная кнопка */
        .btn--ghost {
            background-color: transparent;
            color: #9ca3af;
        }

        .btn--ghost:hover:not(:disabled) {
            background-color: rgba(255, 255, 255, 0.05);
            color: #ffffff;
        }

        .btn--ghost:hover:not(:disabled) .btn__icon {
            filter: brightness(0) invert(1);
        }

        .btn:active:not(:disabled) {
            transform: scale(0.98);
        }

        .btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .btn__icon {
            width: 18px;
            height: 18px;
            object-fit: contain;
            transition: filter 0.2s ease;
        }

        .btn__spinner {
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top-color: #ffffff;
            border-radius: 50%;
            animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
            to {
                transform: rotate(360deg);
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {'[class.full-width]': 'fullWidth()'},
})
export class ButtonComponent {
    public readonly type = input<ButtonType>('button');
    public readonly variant = input<ButtonVariant>('primary');
    public readonly disabled = input<boolean>(false);
    public readonly loading = input<boolean>(false);
    public readonly fullWidth = input<boolean>(false);
    public readonly iconUrl = input<string | null>(null);
    public readonly activeIconUrl = input<string | null>(null);
    public readonly active = input<boolean>(false);
    public readonly clicked = output<MouseEvent>();

    public handleClick(event: MouseEvent): void {
        if (!this.disabled() && !this.loading()) {
            this.clicked.emit(event);
        }
    }
}
