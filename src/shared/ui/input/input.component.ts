import {
    ChangeDetectionStrategy,
    Component,
    computed,
    input,
    model,
    signal,
} from '@angular/core';
import {FormsModule} from '@angular/forms';

export type InputType = 'email' | 'password' | 'text';

@Component({
    standalone: true,
    selector: 'app-input',
    imports: [FormsModule],
    template: `
        <div class="form__control">
            @if (iconUrl()) {
                <div class="form__icon">
                    <img
                        class="form__icon--image"
                        [src]="iconUrl()"
                        width="20"
                        height="20"
                        alt=""
                    />
                </div>
            }

            <input
                class="form__input"
                [type]="resolvedType()"
                [placeholder]="placeholder()"
                [disabled]="disabled()"
                [(ngModel)]="value"
            />

            @if (type() === 'password') {
                <button
                    type="button"
                    class="form__toggle"
                    [disabled]="disabled()"
                    [attr.aria-label]="
                        isPasswordVisible() ? 'Скрыть пароль' : 'Показать пароль'
                    "
                    (click)="togglePasswordVisibility()"
                >
                    <img
                        [src]="
                            isPasswordVisible()
                                ? '/icons/eye-closed.svg'
                                : '/icons/eye-opened.svg'
                        "
                        width="20"
                        height="20"
                        alt=""
                    />
                </button>
            }
        </div>
    `,
    styles: `
        :host {
            display: block;
            width: 100%;
        }

        .form__control {
            display: flex;
            align-items: center;
            gap: 8px;
            background-color: #2b2f3a;
            border: 1px solid transparent;
            border-radius: 12px;
            padding: 0 12px;
            transition: border-color 0.2s ease;
        }

        .form__control:focus-within {
            border-color: #4f7df3;
        }

        .form__input {
            flex: 1;
            min-width: 0;
            background-color: transparent;
            padding: 16px 0;
            color: #ffffff;
            border: none;
            outline: none;
            font-size: 16px;
        }

        .form__input::placeholder {
            color: #b0b0b0;
            opacity: 0.7;
        }

        .form__input:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .form__icon,
        .form__toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            flex-shrink: 0;
            padding: 0;
        }

        .form__icon--image {
            width: 20px;
            height: 20px;
            object-fit: contain;
            filter: brightness(0.7);
        }

        .form__toggle {
            background: none;
            border: none;
            cursor: pointer;
            opacity: 0.7;
            transition: opacity 0.2s ease;
        }

        .form__toggle:hover:not(:disabled) {
            opacity: 1;
        }

        .form__toggle:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent {
    public readonly iconUrl = input<string | null>(null);
    public readonly type = input<InputType>('text');
    public readonly placeholder = input<string>('');
    public readonly disabled = input<boolean>(false);
    public readonly value = model<string>('');

    protected readonly isPasswordVisible = signal<boolean>(false);

    protected readonly resolvedType = computed<InputType>(() =>
        this.type() === 'password' && this.isPasswordVisible() ? 'text' : this.type(),
    );

    protected togglePasswordVisibility(): void {
        this.isPasswordVisible.update((visible) => !visible);
    }
}
