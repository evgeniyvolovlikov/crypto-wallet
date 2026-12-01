import {NgOptimizedImage, PercentPipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, input} from '@angular/core';

import {LegacyUpperCasePipe} from '../../shared/pipes/legacy-uppercase.pipe';
import {type IRateModel} from '../../shared/types/rates.types';

@Component({
    standalone: true,
    selector: 'app-rate', // Поменял на app-rate под имя класса RateComponent
    imports: [LegacyUpperCasePipe, NgOptimizedImage, PercentPipe],
    template: `
        @let rate = data();
        @if (rate) {
            <div class="rate__card">
                <div class="rate__info">
                    <div class="rate__icon">
                        <img
                            [ngSrc]="rate.logoUrl"
                            width="25"
                            height="25"
                            [alt]="rate.assetId"
                        />
                    </div>

                    <div class="rate__name">
                        <span class="rate__name-full">
                            {{ rate.assetName }}
                        </span>
                        <span class="rate__name-short">
                            {{ rate.assetId | legacyuppercase }}
                        </span>
                    </div>
                </div>

                <div class="rate__rate-change">
                    @if (rate.rateChange > 0) {
                        <img
                            ngSrc="/icons/up.svg"
                            width="12"
                            height="6"
                            alt="up"
                        />
                    } @else if (rate.rateChange < 0) {
                        <img
                            ngSrc="/icons/down.svg"
                            width="12"
                            height="6"
                            alt="down"
                        />
                    }
                </div>

                <div class="rate__value">
                    {{ rate.course }} {{ rate.assetId | legacyuppercase }}
                </div>

                <div
                    class="rate__rate"
                    [class.rate__rate--success]="rate.rateChange > 0"
                    [class.rate__rate--danger]="rate.rateChange < 0"
                >
                    {{ rate.rateChange > 0 ? '+' : ''
                    }}{{ rate.rateChange / 100 | percent: '1.2-2' }}
                </div>
            </div>
        }
    `,
    styleUrl: './rates-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RateComponent {
    public readonly data = input.required<IRateModel>();
}
