import {Component, inject, signal} from '@angular/core';
import {Router} from '@angular/router';

import {routePaths} from '../../app/model/routes/route-paths';
import {ButtonComponent} from '../../shared/ui/button/button.component';
import {InputComponent} from '../../shared/ui/input/input.component';

export interface LoginCredentials {
    email: string;
    password: string;
}

@Component({
    selector: 'app-login',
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
    styleUrl: './login.component.scss',
})
export class LoginComponent {
    public readonly router = inject(Router);
    public readonly email = signal<string>('');
    public readonly password = signal<string>('');

    protected onSubmit(event: Event): void {
        event.preventDefault();
        console.info({email: this.email(), password: this.password()});
        this.router.navigate([routePaths.PRIVATE], {queryParams: {from: 'login'}});
    }
}
