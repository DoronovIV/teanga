import { updateState, withDevtools } from '@angular-architects/ngrx-toolkit';
import { signalStore, withMethods, withState } from '@ngrx/signals';

import { inject } from '@angular/core';
import { LanguageAPI } from '@api/language-api';
import { WordAPI } from '@api/word-api';
import { WordModel } from '@model/word';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, pipe, switchMap, tap } from 'rxjs';
import { WordStateModel } from './state-model';

const initialState: WordStateModel = {
    words: [],
    word: null,
};

export const WordStore = signalStore(
    { providedIn: 'root' },

    withDevtools('word'),

    withState(initialState),

    withMethods((store, wordAPI = inject(WordAPI), languageAPI = inject(LanguageAPI)) => ({
        reset() {
            updateState(store, '[Word] Clear Words', { words: [], word: null });
        },

        selectWord(word: WordModel | null) {
            updateState(store, '[Word] Select Word', { word });
        },

        deselectWord() {
            updateState(store, '[Word] Deselect Word', { word: null });
        },

        getWords: rxMethod<string | number | undefined>(
            pipe(
                switchMap((languageId) => {
                    if (!languageId) {
                        return EMPTY;
                    }

                    return languageAPI.getWords$(+languageId).pipe(
                        tap((words) => {
                            updateState(store, '[Word] Get Words', { words });
                        }),
                    );
                }),
            ),
        ),

        createWord: rxMethod<WordModel>(
            pipe(
                switchMap((word) => {
                    return wordAPI.create$(word).pipe(
                        tap((newWord) => {
                            const words = store.words();
                            const newWords = [...words, newWord];

                            updateState(store, '[Word] Create Word', {
                                words: newWords,
                            });
                        }),
                    );
                }),
            ),
        ),
    })),
);
