import {Component, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {catchError, EMPTY, take, tap} from 'rxjs';

import {routePaths} from '../../app/model/routes/route-paths';
import {AuthService} from '../../shared/services/auth.service';
import {ButtonComponent} from '../../shared/ui/button/button.component';
import {InputComponent} from '../../shared/ui/input/input.component';

@Component({
    selector: 'app-login',
    imports: [ButtonComponent, InputComponent],
    template: `
        <div class="auth-layout">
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
                                (valueChange)="clearError()"
                            />
                        </div>
                        <div class="input-group">
                            <app-input
                                type="password"
                                placeholder="Пароль"
                                iconUrl="/icons/lock.svg"
                                [(value)]="password"
                                (valueChange)="clearError()"
                            />
                        </div>

                        @if (error()) {
                            <div class="login__form--errors">{{ error() }}</div>
                        }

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
    styleUrl: './login.component.scss',
})
export class LoginComponent {
    private readonly _authService = inject(AuthService);
    private readonly _router = inject(Router);

    public readonly email = signal<string>('');
    public readonly password = signal<string>('');
    public readonly error = signal<string | null>(null);

    protected clearError(): void {
        if (this.error()) {
            this.error.set(null);
        }
    }

    protected onSubmit(event: Event): void {
        event.preventDefault();

        const emailValue = this.email().trim();
        const passwordValue = this.password();

        if (!emailValue || !passwordValue) {
            this.error.set('Введите email и пароль');

            return;
        }

        this._authService
            .$login(emailValue, passwordValue)
            .pipe(
                take(1),
                tap(() => {
                    this._router.navigate([routePaths.PRIVATE], {
                        queryParams: {from: 'login'},
                    });
                }),
                catchError((err: Error) => {
                    this.error.set(err.message || 'Ошибка авторизации');

                    return EMPTY;
                }),
            )
            .subscribe();
    }
}
