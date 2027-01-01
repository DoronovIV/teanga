import { ChangeDetectionStrategy, Component, input, model, ModelSignal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
    selector: 'app-checkbox',
    templateUrl: './checkbox.html',
    styleUrl: './checkbox.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkbox implements FormValueControl<boolean> {
    public value: ModelSignal<boolean> = model(false);
    public label = input('');
    public disabled = input(false);

    public onCheck(event: Event): void {
        event.stopPropagation();

        this.value.set(!this.value());
    }
}
