import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Input } from '@controls/input/input';

@Component({
    selector: 'app-array-input',
    templateUrl: './array-input.html',
    styleUrl: './array-input.scss',
    imports: [Input],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrayInput implements FormValueControl<string[]> {
    public value = model<string[]>([]);
    public placeholder = input('');
    public disabled = input(false);
    public addLabel = input('+');
    public removeLabel = input('×');

    public addItem(): void {
        this.value.update((items) => [...items, '']);
    }

    public removeItem(index: number): void {
        this.value.update((items) => items.filter((_, itemIndex) => itemIndex !== index));
    }

    public updateItem(index: number, item: string): void {
        this.value.update((items) =>
            items.map((current, itemIndex) => {
                if (itemIndex === index) {
                    return item;
                }

                return current;
            }),
        );
    }
}
