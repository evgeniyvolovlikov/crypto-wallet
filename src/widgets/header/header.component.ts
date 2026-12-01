import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {Title} from '@angular/platform-browser';
import {ActivatedRoute, NavigationEnd, PRIMARY_OUTLET, Router} from '@angular/router';
import {filter, map, startWith} from 'rxjs';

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

            @if (isShowSearch()) {
                <div class="header__action">
                    <app-search-input
                        type="search"
                        [value]="searchValue()"
                        (controlValue)="onInputChange($event)"
                    />
                </div>
            }

            <div class="header__buttons">
                <button
                    type="button"
                    class="header__btn header__btn--notification"
                    aria-label="Уведомления"
                >
                    <img
                        src="/icons/notification.svg"
                        alt=""
                        width="20"
                        height="20"
                    />
                    <span class="header__btn-dot"></span>
                </button>

                <button
                    type="button"
                    class="header__profile"
                    aria-label="Профиль пользователя"
                >
                    @if (profileData.avatar; as avatarUrl) {
                        <img
                            class="header__avatar"
                            [src]="avatarUrl"
                            alt="Аватар пользователя"
                            width="32"
                            height="32"
                        />
                    }
                    <span class="header__username">
                        {{ profileData.firstName }} {{ profileData.lastName }}
                    </span>
                    <img
                        class="header__chevron"
                        src="/icons/shevron.svg"
                        alt=""
                        width="12"
                        height="12"
                    />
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

    private readonly activeRoute = toSignal(
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            startWith(null),
            map(() => {
                let route = this.router.routerState.snapshot.root;
                let child = route.children.find(({outlet}) => outlet === PRIMARY_OUTLET);

                while (child) {
                    route = child;
                    child = route.children.find(({outlet}) => outlet === PRIMARY_OUTLET);
                }

                return route;
            }),
        ),
        {requireSync: true},
    );

    protected readonly profileData = FAKE_PROFILE;

    protected readonly title = computed(
        () => this.activeRoute().title ?? this.titleService.getTitle(),
    );

    protected readonly isShowSearch = computed(
        () => this.activeRoute().data['isShowSearch'] === true,
    );

    protected readonly searchValue = computed(
        () => this.activeRoute().queryParamMap.get('q') ?? '',
    );

    protected onInputChange(query: string): void {
        const trimmed = query.trim();

        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {q: trimmed || null},
            queryParamsHandling: 'merge',
            replaceUrl: true,
        });
    }
}
