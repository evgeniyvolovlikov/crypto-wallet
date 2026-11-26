import {
    type AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    contentChild,
    type ElementRef,
    input,
    output,
    signal,
    viewChild,
    ViewEncapsulation,
} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
    standalone: true,
    selector: 'app-button',
    imports: [FormsModule],
    template: `
        <button
            class="form__button"
            type="button"
            (click)="onClick($event, inputElement.value)"
            [disabled]="disabled()"
        >
            <ng-content />
        </button>

        <input
            #inputElement
            type="text"
        />
    `,
    styles: `
        .form__button {
            border-radius: 8px;
            background-color: #3a6ff8;
            color: #fff;
            padding: 12px 70px;
            border: none;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 500;
            transition: 0.3s ease-in-out;
        }

        .form__button:hover {
            opacity: 0.8;
        }

        .form__button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
    `,
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent implements AfterViewInit {
    private readonly inputElement =
        viewChild<ElementRef<HTMLInputElement>>('inputElement');

    private readonly buttonContentElement =
        contentChild<ElementRef<HTMLElement>>('buttonContent');

    protected readonly value = signal<string>('Click');

    public readonly title = input<string>('');
    public readonly emitClick = output<Event>();
    public readonly disabled = input<boolean>(true);

    constructor() {
        console.info('constructor: ', this.inputElement());
    }

    public focusInput(): void {
        this.inputElement()?.nativeElement.focus();
    }

    public ngAfterViewInit(): void {
        this.focusInput();
        // console.info('ngAfterViewInit: ', this.inputElement());
        console.info(
            'ngAfterViewInit: ',
            this.buttonContentElement()?.nativeElement.textContent,
        );
    }

    protected onClick(event: Event, inputValue: string): void {
        console.info(event);
        console.info('inputValue: ', inputValue);
        this.emitClick.emit(event);
    }
}
