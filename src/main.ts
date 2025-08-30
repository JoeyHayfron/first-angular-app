// import { bootstrapApplication } from '@angular/platform-browser';
// import { App } from './app/app.component';

// bootstrapApplication(App).catch((err) => console.error(err));
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule);
