import {AsyncPipe} from '@angular/common';
import {Component, computed, type OnInit, signal} from '@angular/core';
import {toObservable} from '@angular/core/rxjs-interop';
import {BehaviorSubject, catchError, debounceTime, map, of} from 'rxjs';

import {ButtonComponent} from '../../shared/ui/button/button.component';

@Component({
    standalone: true,
    selector: 'app-exchange',
    imports: [AsyncPipe, ButtonComponent],
    template: `
        <!-- <p>{{ $counter | async }}</p> -->
        <p>{{ $counter2 | async }}</p>
        <app-button (clicked)="changeValue()">Click</app-button>
    `,
})
export class ExchangeComponent implements OnInit {
    public readonly value = signal<number>(0);
    public readonly value2 = computed<number>(() => this.value() * 2);
    public readonly value2$ = toObservable(this.value2);
    public $counter = new BehaviorSubject(0);
    public $counter2 = this.$counter.pipe(
        debounceTime(500),
        map((x) => {
            if (x === 3) {
                throw new Error('Счётчик достиг 3 — критическая ошибка!');
            }

            return x;
        }),
        catchError((err: Error) => {
            console.error('Перехватили:', err.message);

            return of(`Ошибка: ${err.message}`);
        }),
    );

    public changeValue(): void {
        this.$counter.next(this.$counter.getValue() + 1);
    }

    public onUpdateClick(): void {
        this.value.update((value) => value + 1);
    }

    public ngOnInit(): void {
        this.value2$.subscribe(console.info);
    }

    // public $counter = new Observable<number>((observer) => {
    //     observer.next(Math.random());
    //     observer.complete();
    // });

    // public ngOnInit(): void {
    //     this.$counter.subscribe(console.info);
    //     this.$counter.subscribe(console.info);
    //     this.$counter.subscribe(console.info);
    //     this.$counter.subscribe(console.info);
    //     this.$counter.subscribe(console.info);
    // }
}
