import {Component, signal} from '@angular/core';

import {ButtonComponent} from '../../../shared/ui/button/button.component';
import {InputComponent} from '../../../shared/ui/input/input.component';

@Component({
    standalone: true,
    selector: 'app-public-layout',
    imports: [ButtonComponent, InputComponent],
    template: `
        <div class="auth-layout">
            <!-- Левая часть с графикой и лого -->
            <div class="auth-banner">
                <div class="logo">
                    <span class="logo-icon">∞</span>
                    <span class="logo-text">Cryptik</span>
                </div>
            </div>

            <!-- Правая часть с формой -->
            <div class="auth-form-container">
                <div class="auth-box">
                    <h1 class="auth-title">Вход</h1>
                    <form
                        class="auth-form"
                        (submit)="onSubmit($event)"
                    >
                        <div class="input-group">
                            <app-input
                                type="email"
                                placeholder="Email"
                                iconUrl="/icons/mail.svg"
                                [(value)]="email"
                            />
                        </div>
                        <div class="input-group">
                            <app-input
                                type="password"
                                placeholder="Пароль"
                                iconUrl="/icons/lock.svg"
                                [(value)]="password"
                            />
                        </div>
                        <app-button
                            [fullWidth]="true"
                            type="submit"
                        >
                            <span>Войти</span>
                        </app-button>
                    </form>
                </div>
            </div>
        </div>
    `,
    styles: `
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family:
                'Inter',
                -apple-system,
                BlinkMacSystemFont,
                sans-serif;
        }

        .auth-layout {
            display: flex;
            min-height: 100vh;
            background-color: #161822; /* Тёмный фон правой части */
            color: #ffffff;
        }

        .auth-banner {
            flex: 1;
            background: radial-gradient(circle at 20% 20%, #2a3b6e 0%, #101528 70%);
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            align-items: center;
            padding: 48px;
            position: relative;
            overflow: hidden;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 28px;
            font-weight: 700;
            z-index: 2;
        }

        .logo-icon {
            color: #4f7df3;
            font-size: 34px;
        }

        .auth-form-container {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }

        .auth-box {
            width: 100%;
            max-width: 340px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .auth-title {
            font-size: 22px;
            font-weight: 600;
            margin-bottom: 24px;
        }

        .auth-form {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .input-group input {
            width: 100%;
            padding: 12px 16px;
            background-color: #212432;
            border: 1px solid #2e3244;
            border-radius: 8px;
            color: #ffffff;
            font-size: 14px;
            outline: none;
            transition: border-color 0.2s;
        }

        .input-group input::placeholder {
            color: #6c728a;
        }

        .input-group input:focus {
            border-color: #4f7df3;
        }

        .btn-primary {
            margin-top: 8px;
            align-self: center;
            padding: 10px 32px;
            background-color: #4f7df3;
            color: #ffffff;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s;
        }

        .btn-primary:hover {
            background-color: #3d6be0;
        }

        /* Адаптив для мобильных */
        @media (max-width: 768px) {
            .auth-banner {
                display: none;
            }
        }
    `,
})
export class PublicLayoutComponent {
    protected readonly email = signal<string>('');
    protected readonly password = signal<string>('');

    protected onSubmit(event: Event): void {
        event.preventDefault();
        console.info('Отправка формы:', {
            email: this.email(),
            password: this.password(),
        });
    }
}
