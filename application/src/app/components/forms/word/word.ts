import { ChangeDetectionStrategy, Component, input, linkedSignal, output } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { ArrayInput } from '@components/controls/array-input/array-input';
import { WordModel } from '@model/word';
import { Checkbox } from '@components/controls/checkbox/checkbox';

@Component({
    selector: 'app-word-form',
    templateUrl: './word.html',
    styleUrl: './word.scss',
    imports: [FormField, ArrayInput, Checkbox],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WordForm {
    public wordModel = input.required<WordModel>();
    public buttonLabel = input.required<string>();
    public onFormSubmit = output<WordModel>();
    public formModel = linkedSignal(() => this.wordModel());
    public wordForm = form(this.formModel);

    public onSubmit(): void {
        this.onFormSubmit.emit(this.formModel());
    }
}
