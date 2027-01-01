import { ChangeDetectionStrategy, Component, inject, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ArrayField } from '@components/plain/array-field/array-field';
import { UntilDestroy } from '@ngneat/until-destroy';
import { WordStore } from '@store/word/word-store';

@UntilDestroy()
@Component({
    selector: 'app-word-page',
    templateUrl: './word.html',
    styleUrl: './word.scss',
    imports: [ArrayField],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WordPage implements OnDestroy {
    public word = inject(WordStore).word;
    private _router = inject(Router);
    private _wordStore = inject(WordStore);

    public ngOnDestroy(): void {
        const nextUrl = this._router.currentNavigation()?.extractedUrl.toString() ?? '';

        if (!/^\/words\/\d+/.test(nextUrl)) {
            this._wordStore.deselectWord();
        }
    }
}
