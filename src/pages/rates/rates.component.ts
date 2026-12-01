import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {delay, map, of} from 'rxjs';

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
export class RatesComponent {
    private readonly route = inject(ActivatedRoute);
    private readonly loadedRates = toSignal(of(FAKE_RATES).pipe(delay(1000)), {
        initialValue: null,
    });

    protected readonly rates = computed<IRateModel[]>(() => this.loadedRates() ?? []);
    protected readonly isLoading = computed(() => this.loadedRates() === null);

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
}
