import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
export const firebaseConfig = {
 apiKey: "AIzaSyAzbJTnVjU1Wkqgjd7Ld4VxLb_q_JMFy4A",
  authDomain: "login-c31be.firebaseapp.com",
  projectId: "login-c31be",
  storageBucket: "login-c31be.firebasestorage.app",
  messagingSenderId: "742910954911",
  appId: "1:742910954911:web:481534c79742019b2401aa",
  measurementId: "G-5RT8T3HPTD"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
