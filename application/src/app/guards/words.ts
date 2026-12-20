import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LanguageStore } from '@store/language/language-store';

/** return true if the current language is set, false otherwise */
export const wordLanguageGuard: CanActivateFn = () => {
    const router = inject(Router);
    const languageStore = inject(LanguageStore);
    const language = languageStore.language();
    const isLanguageSet = Boolean(language?.id);

    if (!isLanguageSet) {
        router.navigate(['/languages']);
    }

    return isLanguageSet;
};
