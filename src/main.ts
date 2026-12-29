import { bootstrapApplication } from '@angular/platform-browser'
import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core'
import { AppComponent } from './app/app.component'

bootstrapApplication(AppComponent, {
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection()]
}).catch((error: unknown): void => console.error(error))
