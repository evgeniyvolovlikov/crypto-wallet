import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

import {HeaderComponent} from '../../../widgets/header';
import {SidebarComponent} from '../../../widgets/sidebar/sidebar.component';

@Component({
    standalone: true,
    selector: 'app-private-layout',
    imports: [HeaderComponent, RouterOutlet, SidebarComponent],
    template: `
        <app-sidebar />

        <div class="layout-body">
            <app-header />

            <main class="content">
                <router-outlet />
            </main>
        </div>
    `,
    styleUrl: './private-layout.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivateLayoutComponent {}
