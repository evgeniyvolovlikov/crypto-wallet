import {NgOptimizedImage, UpperCasePipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, input} from '@angular/core';

import {type IAssetModel} from '../../shared/types/assets.types';

@Component({
    standalone: true,
    selector: 'app-assets-list',
    imports: [NgOptimizedImage, UpperCasePipe],
    template: `
        @if (data(); as asset) {
            <div class="asset__card">
                <div class="asset__info">
                    <div class="asset__icon">
                        <img
                            [ngSrc]="asset.logoUrl"
                            width="25"
                            height="25"
                            [alt]="asset.assetId"
                        />
                    </div>

                    <div class="asset__name">
                        <span class="asset__name-full">
                            {{ asset.assetName }}
                        </span>
                        <span class="asset__name-short">
                            {{ asset.assetId | uppercase }}
                        </span>
                    </div>
                </div>

                <div class="asset__value">
                    {{ asset.value }} {{ asset.assetId | uppercase }}
                </div>

                <div class="fiat__value">{{ asset.valueInFiat }} $</div>

                <div
                    class="asset__rate"
                    [class.asset__rate--success]="asset.rateChange > 0"
                    [class.asset__rate--danger]="asset.rateChange < 0"
                >
                    {{ asset.rateChange > 0 ? '+' : '' }}{{ asset.rateChange }} %
                </div>

                <div class="asset__rate-change">
                    <div class="asset__rate-change-icon">
                        @if (asset.rateChange > 0) {
                            <img
                                ngSrc="/icons/up.svg"
                                width="15"
                                height="15"
                                alt="up"
                            />
                        } @else if (asset.rateChange < 0) {
                            <img
                                ngSrc="/icons/down.svg"
                                width="15"
                                height="15"
                                alt="down"
                            />
                        }
                    </div>
                </div>
            </div>
        }
    `,
    styleUrl: './assets-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetListComponent {
    public readonly data = input<IAssetModel | null>(null);
}
