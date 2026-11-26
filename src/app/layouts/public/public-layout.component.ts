import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
    standalone: true,
    selector: 'app-public-layout',
    imports: [RouterOutlet],
    template: `
        <router-outlet />
    `,
})
export class PublicLayoutComponent {}
