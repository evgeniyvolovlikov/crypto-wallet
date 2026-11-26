import {type ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideTaiga} from '@taiga-ui/core';
import {provideEventPlugins} from '@taiga-ui/event-plugins';

import {AuthService} from '../../../shared/services/auth.service';
import {routes} from '../routes/app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideEventPlugins(),
        provideTaiga(),

        // СЕРВИСЫ
        AuthService,
    ],
};
