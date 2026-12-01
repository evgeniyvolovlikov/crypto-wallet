import {ChangeDetectionStrategy, Component, type Signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {delay, type Observable, of} from 'rxjs';

import {AssetListComponent} from '../../entities/assets-list/assets-list.component';
import {FAKE_ASSETS} from '../../shared/consts/assets.mock';
import {type IAssetModel} from '../../shared/types/assets.types';

@Component({
    standalone: true,
    selector: 'app-assets',
    imports: [AssetListComponent],
    template: `
        <section class="assets">
            <h1 class="assets__title">Мои монеты</h1>

            <div class="assets-list">
                @for (item of assetsSignal(); track item.assetId) {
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
    styleUrl: './assets.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssetsComponent {
    public readonly assets$: Observable<IAssetModel[]> = of(FAKE_ASSETS).pipe(
        delay(1000),
    );

    public readonly assetsSignal: Signal<IAssetModel[]> = toSignal(this.assets$, {
        initialValue: [],
    });
}
