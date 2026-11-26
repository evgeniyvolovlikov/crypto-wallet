import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TuiRoot} from '@taiga-ui/core';

import {ButtonComponent} from '../shared/ui/button/button.component';
import {InputComponent} from '../shared/ui/input/input.component';

@Component({
    standalone: true,
    selector: 'app-root',
    imports: [ButtonComponent, InputComponent, RouterOutlet, TuiRoot],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    protected readonly title = signal<string>('core');
    protected readonly buttonTitleFromParent = signal<string>('Click');
    protected readonly disabledFromParent = signal<boolean>(false);

    protected emitClickFromChild(event: Event): void {
        console.info(event);
        const isDisabled = this.disabledFromParent();

        this.disabledFromParent.set(!isDisabled);
    }
}
