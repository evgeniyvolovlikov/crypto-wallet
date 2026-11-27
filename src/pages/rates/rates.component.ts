import {ChangeDetectionStrategy, Component, signal} from '@angular/core';

import {RateComponent} from '../../entities/rates-list/rates-list.component';
import {FAKE_RATES} from '../../shared/consts/rates.mock';

@Component({
    standalone: true,
    selector: 'app-rates',
    imports: [RateComponent],
    template: `
        <section class="rates">
            <h1 class="rates__title">Курсы валют</h1>

            <div class="rates-list">
                @for (item of rates(); track item.assetId) {
                    <app-rate [data]="item" />
                } @empty {
                    <div class="rates-empty">Данные не получены</div>
                }
            </div>
        </section>
    `,
    styles: `
        .rates__title {
            margin: 0 0 24px;
            font-size: 28px;
            font-weight: 600;
            color: #ffffff;
        }

        .rates-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 20px;
        }

        .rates-empty {
            grid-column: 1 / -1;
            padding: 2rem;
            text-align: center;
            color: #9e9e9e;
            background-color: #1b2028;
            border-radius: 15px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatesComponent {
    public readonly rates = signal(FAKE_RATES);
}
