import { Routes } from '@angular/router';
import { Home } from '../app/pages/home/home';
import { Personajes } from './pages/personajes/personajes';

import { Contacto} from './pages/contacto/contacto';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'personajes', component: Personajes },
  { path: 'contacto', component: Contacto},
  { path: '**', redirectTo: 'home' }
];