import {type ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideTaiga} from '@taiga-ui/core';
import {provideEventPlugins} from '@taiga-ui/event-plugins';

import {routes} from '../routes/app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideEventPlugins(),
        provideTaiga(),
    ],
};
