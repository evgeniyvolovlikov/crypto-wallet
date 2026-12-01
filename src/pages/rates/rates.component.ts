import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    inject,
    type OnInit,
    signal,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';

import {RateComponent} from '../../entities/rates-list/rates-list.component';
import {FAKE_RATES} from '../../shared/consts/rates.mock';
import {type IRateModel} from '../../shared/types/rates.types';

@Component({
    standalone: true,
    selector: 'app-rates',
    imports: [RateComponent],
    template: `
        @if (isLoading()) {
            <p class="rates__status">Идет загрузка курсов...</p>
        } @else {
            <div class="rates__list">
                @for (item of filteredRates(); track item.assetId) {
                    <app-rate [data]="item" />
                } @empty {
                    <p class="rates__status">
                        По запросу «{{ searchQuery() }}» ничего не найдено
                    </p>
                }
            </div>
        }
    `,
    styleUrl: './rates.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatesComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly destroyRef = inject(DestroyRef);

    protected readonly rates = signal<IRateModel[]>([]);
    protected readonly isLoading = signal(true);

    protected readonly searchQuery = toSignal(
        this.route.queryParamMap.pipe(
            map((params) => (params.get('q') ?? '').trim().toLowerCase()),
        ),
        {initialValue: ''},
    );

    protected readonly filteredRates = computed(() => {
        const query = this.searchQuery();
        const list = this.rates();

        return query
            ? list.filter(
                  (rate) =>
                      rate.assetId.toLowerCase().includes(query) ||
                      rate.assetName.toLowerCase().includes(query),
              )
            : list;
    });

    public ngOnInit(): void {
        const timerId = setTimeout(() => {
            this.rates.set(FAKE_RATES);
            this.isLoading.set(false);
        }, 1000);

        this.destroyRef.onDestroy(() => clearTimeout(timerId));
    }
}
