import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

/** Starts the Angular app with the root component and the global configuration. */
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
