import {bootstrapApplication} from '@angular/platform-browser';

import {appConfig} from './app/model/config/app.config';
import {App} from './app/ui/app.component';

bootstrapApplication(App, appConfig).catch((err: unknown) => console.error(err));
