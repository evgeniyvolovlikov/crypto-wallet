import {TestBed} from '@angular/core/testing';
import {Router, provideRouter} from '@angular/router';
import {RouterTestingHarness} from '@angular/router/testing';
import {beforeEach, describe, expect, it, vi} from 'vitest';

import {routes} from '../../app/model/routes/app.routes';
import {FAKE_RATES} from '../../shared/consts/rates.mock';

describe('Header and rates integration', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideRouter(routes)]});
    });

    it('shows the search only on rates and keeps the header icons', async () => {
        const harness = await RouterTestingHarness.create('/private/dashboard');
        const host = harness.fixture.nativeElement as HTMLElement;

        expect(host.querySelector('app-search-input')).toBeNull();

        await harness.navigateByUrl('/private/rates');
        expect(host.querySelector('.header__title')?.textContent?.trim()).toBe(
            'Курсы валют',
        );
        expect(host.querySelector('app-search-input input')).not.toBeNull();
        expect(
            host.querySelector('.header__btn--notification img')?.getAttribute('src'),
        ).toBe('/icons/notification.svg');
        expect(host.querySelector('.header__chevron')?.getAttribute('src')).toBe(
            '/icons/shevron.svg',
        );
        expect(host.querySelector('.search-input__icon img')?.getAttribute('src')).toBe(
            '/icons/search.svg',
        );

        await harness.navigateByUrl('/private/assets');
        expect(host.querySelector('app-search-input')).toBeNull();
    });

    it('restores a deep-link query, updates rates and clears only q', async () => {
        const harness = await RouterTestingHarness.create('/private/rates?q=btc&from=test');
        const host = harness.fixture.nativeElement as HTMLElement;
        const router = TestBed.inject(Router);
        const field = host.querySelector<HTMLInputElement>('app-search-input input');

        if (!field) {
            throw new Error('Search input is missing on rates');
        }

        expect(field.value).toBe('btc');

        await vi.waitFor(
            () => {
                harness.detectChanges();
                expect(host.querySelectorAll('app-rate')).toHaveLength(1);
                expect(host.querySelector('app-rate')?.textContent).toContain('Bitcoin');
            },
            {timeout: 3000},
        );

        field.value = 'ETH';
        field.dispatchEvent(new Event('input', {bubbles: true}));
        await harness.fixture.whenStable();
        harness.detectChanges();

        expect(router.parseUrl(router.url).queryParams).toEqual({q: 'ETH', from: 'test'});
        expect(host.querySelectorAll('app-rate')).toHaveLength(1);
        expect(host.querySelector('app-rate')?.textContent).toContain('Ethereum');

        const clear = host.querySelector<HTMLButtonElement>('.search-input__clear');

        if (!clear) {
            throw new Error('Clear button is missing');
        }

        clear.click();
        await harness.fixture.whenStable();
        harness.detectChanges();

        expect(router.parseUrl(router.url).queryParams).toEqual({from: 'test'});
        expect(field.value).toBe('');
        expect(host.querySelectorAll('app-rate')).toHaveLength(FAKE_RATES.length);
    });
});
