import {type Routes} from '@angular/router';

import {LoginComponent} from '../../../features/login/login.component';
import {AssetsComponent} from '../../../pages/assets/assets.component';
import {DashboardComponent} from '../../../pages/dashboard/dashboard.component';
import {ExchangeComponent} from '../../../pages/exchange/exchange.component';
import {RatesComponent} from '../../../pages/rates/rates.component';
import {authGuard} from '../../../shared/guards/auth.guard';
import {PrivateLayoutComponent} from '../../layouts/private/private-layout.component';
import {PublicLayoutComponent} from '../../layouts/public/public-layout.component';
import {routePaths} from './route-paths';

export const routes: Routes = [
    {
        path: routePaths.PUBLIC,
        component: PublicLayoutComponent,
        children: [
            {
                path: routePaths.LOGIN,
                title: 'Авторизация',
                component: LoginComponent,
            },
            {
                path: routePaths.ALL,
                redirectTo: routePaths.LOGIN,
            },
        ],
    },
    {
        path: routePaths.PRIVATE,
        component: PrivateLayoutComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: routePaths.DASHBOARD,
                pathMatch: 'full',
            },
            {
                path: routePaths.DASHBOARD,
                title: 'Главная',
                component: DashboardComponent,
                data: {isShowSearch: false},
            },
            {
                path: routePaths.ASSETS,
                title: 'Мои ассеты',
                component: AssetsComponent,
                data: {isShowSearch: false},
            },
            {
                path: routePaths.EXCHANGE,
                title: 'Обмен',
                component: ExchangeComponent,
                data: {isShowSearch: false},
            },
            {
                path: routePaths.RATES,
                title: 'Курсы валют',
                component: RatesComponent,
                data: {isShowSearch: true},
            },

            // Wildcard '**' всегда должен быть последним в списке!
            {
                path: routePaths.ALL,
                redirectTo: routePaths.DASHBOARD,
            },
        ],
    },

    {path: routePaths.ALL, redirectTo: routePaths.PUBLIC},
];
