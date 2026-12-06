import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
    selector: 'app-input',
    templateUrl: './input.html',
    styleUrl: './input.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Input implements FormValueControl<string> {
    public value = model('');
    public placeholder = input('');
    public disabled = input(false);
    public withLabel = input(true);
    public required = input(false);

    public onInput(event: Event): void {
        const inputElement = event.target as HTMLInputElement;

        this.value.set(inputElement.value);
    }
}
