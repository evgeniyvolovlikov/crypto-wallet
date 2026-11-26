export interface INavConst {
    text: string;
    iconUrl: string;
    link: string;
    id: string;
}

export const NAV_CONST: INavConst[] = [
    {
        text: 'Главная',
        iconUrl: '/icons/dashboard.svg',
        link: '/private/dashboard',
        id: 'dashboard',
    },
    {
        text: 'Мои монеты',
        iconUrl: '/icons/wallet.svg',
        link: '/private/assets',
        id: 'wallet',
    },
    {
        text: 'Курсы',
        iconUrl: '/icons/chart.svg',
        link: '/private/rates',
        id: 'rates',
    },
    {
        text: 'Обмен',
        iconUrl: '/icons/exchange.svg',
        link: '/private/exchange',
        id: 'exchange',
    },
];
