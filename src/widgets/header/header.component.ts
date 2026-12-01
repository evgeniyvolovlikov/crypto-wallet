import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {Title} from '@angular/platform-browser';
import {ActivatedRoute, NavigationEnd, Router} from '@angular/router';
import {filter, map, of, startWith, switchMap} from 'rxjs';

import {FAKE_PROFILE} from '../../shared/consts/profile.mock';
import {SearchInputComponent} from '../../shared/ui/search-input/search-input.component';

@Component({
    standalone: true,
    selector: 'app-header',
    imports: [SearchInputComponent],
    template: `
        <header class="header">
            <div class="header__heading">
                <h1 class="header__title">
                    {{ title() }}
                </h1>
            </div>

            <div class="header__action">
                @if (isShowSearch()) {
                    <app-search-input
                        [value]="searchValue()"
                        (controlValue)="onInputChange($event)"
                    />
                }
            </div>

            <div class="header__buttons">
                <button
                    type="button"
                    class="header__btn header__btn--notification"
                    aria-label="Уведомления"
                >
                    <img
                        src="icons/notification.svg"
                        alt=""
                        width="20"
                        height="20"
                    />
                    <span class="header__btn-dot"></span>
                </button>

                <button
                    type="button"
                    class="header__profile"
                >
                    @if (profileData().avatar; as avatarUrl) {
                        <img
                            class="header__avatar"
                            [src]="avatarUrl"
                            alt="Аватар пользователя"
                            width="32"
                            height="32"
                        />
                    }
                    <span class="header__username">
                        {{ profileData().firstName }} {{ profileData().lastName }}
                    </span>
                </button>
            </div>
        </header>
    `,
    styleUrl: './header.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
    private readonly titleService = inject(Title);
    private readonly router = inject(Router);
    private readonly route = inject(ActivatedRoute);

    // Выносим общий поток получения самого глубокого активного роута
    private readonly activeRoute$ = this.router.events.pipe(
        startWith(null),
        filter((event) => event === null || event instanceof NavigationEnd),
        map(() => {
            let currentRoute = this.route;

            while (currentRoute.firstChild) {
                currentRoute = currentRoute.firstChild;
            }

            return currentRoute;
        }),
    );

    protected readonly profileData = toSignal(of(FAKE_PROFILE), {
        initialValue: FAKE_PROFILE,
    });

    protected readonly title = toSignal(
        this.activeRoute$.pipe(
            map(
                (activeRoute) =>
                    activeRoute.snapshot.title ?? this.titleService.getTitle(),
            ),
        ),
        {initialValue: this.titleService.getTitle()},
    );

    protected readonly isShowSearch = toSignal(
        this.activeRoute$.pipe(
            switchMap((activeRoute) => activeRoute.data),
            map((data) => Boolean(data['isShowSearch'])),
        ),
        {initialValue: false},
    );

    protected readonly searchValue = toSignal(
        this.route.queryParamMap.pipe(map((params) => params.get('q') ?? '')),
        {initialValue: ''},
    );

    protected onInputChange(query: string): void {
        const trimmed = query.trim();

        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {q: trimmed || null},
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }
}
