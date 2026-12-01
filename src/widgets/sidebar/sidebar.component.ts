import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {take, tap} from 'rxjs';

import {routePaths} from '../../app/model/routes/route-paths';
import {NAV_CONST} from '../../shared/consts/sidebar.routes';
import {AuthService} from '../../shared/services/auth.service';
import {ButtonComponent} from '../../shared/ui/button/button.component';

@Component({
    standalone: true,
    selector: 'app-sidebar',
    imports: [ButtonComponent, RouterLink, RouterLinkActive],
    template: `
        <!-- Мобильная верхняя шапка -->
        <header class="mobile-bar">
            <a
                [routerLink]="['/', routePaths.PRIVATE, routePaths.DASHBOARD]"
                class="logo"
                (click)="closeMenu()"
            >
                <img
                    src="/icons/logo.svg"
                    alt="Cryptik"
                    class="logo__icon"
                    width="24"
                    height="24"
                />
                <span class="logo__text">Cryptik</span>
            </a>

            <button
                type="button"
                class="burger-btn"
                aria-label="Открыть меню"
                (click)="openMenu()"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </header>

        <!-- Затемнение фона для мобильной шторки -->
        <div
            class="sidebar-overlay"
            [class.is-visible]="isOpen()"
            (click)="closeMenu()"
        ></div>

        <!-- Сам сайдбар -->
        <aside
            class="sidebar"
            [class.is-open]="isOpen()"
        >
            <div class="sidebar__top">
                <div class="sidebar__header">
                    <a
                        [routerLink]="['/', routePaths.PRIVATE, routePaths.DASHBOARD]"
                        class="logo"
                        (click)="closeMenu()"
                    >
                        <img
                            src="/icons/logo.svg"
                            alt="Cryptik"
                            class="logo__icon"
                            width="26"
                            height="26"
                        />
                        <span class="logo__text">Cryptik</span>
                    </a>

                    <button
                        type="button"
                        class="sidebar__close"
                        aria-label="Закрыть меню"
                        (click)="closeMenu()"
                    >
                        ✕
                    </button>
                </div>

                <nav
                    class="sidebar__nav"
                    aria-label="Навигация"
                >
                    @for (item of navItems; track item.id) {
                        <a
                            [routerLink]="item.link"
                            routerLinkActive="nav-item--active"
                            class="nav-item"
                            (click)="closeMenu()"
                        >
                            <img
                                [src]="item.iconUrl"
                                alt=""
                                class="nav-item__icon"
                                width="18"
                                height="18"
                            />
                            <span>{{ item.text }}</span>
                        </a>
                    }
                </nav>
            </div>

            <div class="sidebar__bottom">
                <app-button
                    type="button"
                    variant="ghost"
                    [fullWidth]="true"
                    class="logout-btn"
                    (click)="onLogout()"
                >
                    <img
                        src="/icons/logout.svg"
                        alt=""
                        class="nav-item__icon"
                        width="18"
                        height="18"
                    />
                    <span>Выход</span>
                </app-button>
            </div>
        </aside>
    `,
    styleUrl: './sidebar.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
    private readonly authService = inject(AuthService);
    private readonly router = inject(Router);

    protected readonly routePaths = routePaths;
    protected readonly navItems = NAV_CONST;
    protected readonly isOpen = signal<boolean>(false);

    protected openMenu(): void {
        this.isOpen.set(true);
    }

    protected closeMenu(): void {
        this.isOpen.set(false);
    }

    protected onLogout(): void {
        this.closeMenu();

        this.authService
            .$logout()
            .pipe(
                take(1),
                tap(() => {
                    this.router.navigate([`/${routePaths.PUBLIC}/${routePaths.LOGIN}`]);
                }),
            )
            .subscribe();
    }
}
