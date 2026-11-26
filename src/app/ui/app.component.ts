import {Component} from '@angular/core';
import {TuiRoot} from '@taiga-ui/core';

import {PublicLayoutComponent} from '../layouts/public/public-layout.component';

@Component({
    standalone: true,
    selector: 'app-root',
    imports: [PublicLayoutComponent, TuiRoot],
    template: `
        <tui-root>
            <app-public-layout />
        </tui-root>
    `,
})
export class App {}
