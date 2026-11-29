import { updateState, withDevtools } from '@angular-architects/ngrx-toolkit';
import { signalStore, withMethods, withState } from '@ngrx/signals';

import { inject } from '@angular/core';
import { WordAPI } from '@api/word-api';
import { WordModel } from '@model/word';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { WordStateModel } from './state-model';

const initialState: WordStateModel = {
    words: [],
    word: null,
};

export const WordStore = signalStore(
    { providedIn: 'root' },

    withDevtools('word'),

    withState(initialState),

    withMethods((store, wordAPI = inject(WordAPI)) => ({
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
