import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WordModel } from '@model/word';
import { UntilDestroy } from '@ngneat/until-destroy';
import { LanguageStore } from '@store/language/language-store';
import { WordStore } from '@store/word/word-store';

@UntilDestroy()
@Component({
    selector: 'app-words-page',
    templateUrl: './words.html',
    styleUrl: './words.scss',
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WordsPage {
    public language = inject(LanguageStore).language;
    public wordsStore = inject(WordStore);
    public words = inject(WordStore).words;

    public selectWord(word: WordModel): void {
        this.wordsStore.selectWord(word);
    }
}
