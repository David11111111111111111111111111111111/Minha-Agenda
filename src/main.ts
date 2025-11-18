/* src/main.ts */
import { bootstrapApplication } from '@angular/platform-browser';
// ----------------------------------------------------------------------
// CORREÇÃO: O caminho começa em './app/' porque main.ts está dentro de 'src/'
import { AppComponent } from './app/app.component'; 
import { appConfig } from './app/app.config';
// ----------------------------------------------------------------------

bootstrapApplication(AppComponent, appConfig)
    .catch((err) => console.error(err));