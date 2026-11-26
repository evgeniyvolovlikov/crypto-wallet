import {ChangeDetectionStrategy, Component, signal} from '@angular/core';

import {AssetListComponent} from '../../entities/assets-list/assets-list.component';
import {FAKE_ASSETS} from '../../shared/consts/assets.mock';

@Component({
    standalone: true,
    selector: 'app-assets',
    imports: [AssetListComponent],
    template: `
        <section class="assets">
            <h1 class="assets__title">Мои монеты</h1>

            <div class="assets-list">
                @for (item of assets(); track item.assetId) {
                    <app-assets-list
                        class="asset"
                        [data]="item"
                    />
                } @empty {
                    <div class="assets-empty">Вы ещё не добавили свои криптоактивы</div>
                }
            </div>
        </section>
    `,
    styles: `
        .assets__title {
            margin: 0 0 24px;
            font-size: 28px;
            font-weight: 600;
            color: #ffffff;
        }

        .assets-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }

        .assets-empty {
            grid-column: 1 / -1;
            padding: 2rem;
            text-align: center;
            color: #9e9e9e;
            background-color: #1b2028;
            border-radius: 12px;
        }

        @media (max-width: 992px) {
            .assets-list {
                grid-template-columns: 1fr;
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetsComponent {
    public readonly assets = signal(FAKE_ASSETS);
}
