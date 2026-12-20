import { Routes } from '@angular/router';
import { wordLanguageGuard } from '@guards/words';

export const WordsRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./words').then((module) => module.WordsPage),
        canActivate: [wordLanguageGuard],
    },
    {
        path: 'create',
        loadComponent: () =>
            import('./word/create/create-word').then((module) => module.CreateWordPage),
        canActivate: [wordLanguageGuard],
    },
    {
        path: 'update/:id',
        loadComponent: () =>
            import('./word/update/update-word').then((module) => module.UpdateWordPage),
        canActivate: [wordLanguageGuard],
    },
    {
        path: ':id',
        loadComponent: () => import('./word/word').then((module) => module.WordPage),
        canActivate: [wordLanguageGuard],
    },
];
