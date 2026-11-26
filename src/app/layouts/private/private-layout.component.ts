import {
    ChangeDetectionStrategy,
    Component,
    type OnDestroy,
    type OnInit,
} from '@angular/core';
import {RouterOutlet} from '@angular/router';

import {SidebarComponent} from '../../../widgets/sidebar/sidebar.component';

@Component({
    standalone: true,
    selector: 'app-private-layout',
    imports: [RouterOutlet, SidebarComponent],
    template: `
        <app-sidebar />
        <main class="content">
            <router-outlet />
        </main>
    `,
    styles: `
        :host {
            display: flex;
            min-height: 100vh;
            background-color: #1b1e28;
            color: #ffffff;
            height: 100%;
            flex: 1 1 auto;
        }

        .content {
            flex: 1;
            min-width: 0;
            padding: 32px 36px;
        }

        @media (max-width: 768px) {
            :host {
                flex-direction: column;
            }

            .content {
                padding: 20px 16px;
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivateLayoutComponent implements OnInit, OnDestroy {
    public ngOnInit(): void {
        console.info('init');
    }

    public ngOnDestroy(): void {
        console.info('destroyed');
    }
}
