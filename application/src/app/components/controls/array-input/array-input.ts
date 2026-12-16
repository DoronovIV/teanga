import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Input } from '../input/input';

@Component({
    selector: 'app-array-input',
    templateUrl: './array-input.html',
    styleUrl: './array-input.scss',
    imports: [Input],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrayInput implements FormValueControl<string[] | null> {
    public value = model<string[] | null>(null);
    public placeholder = input('');
    public disabled = input(false);
    public addLabel = input('+');
    public removeLabel = input('×');

    public addItem(): void {
        this.value.update((items) => {
            return [...(items ?? []), ''];
        });
    }

    public removeItem(index: number): void {
        this.value.update((items) => {
            if (!items?.length) {
                return null;
            }

            return items?.filter((_, itemIndex) => {
                return itemIndex !== index;
            });
        });
    }

    public updateItem(index: number, item: string): void {
        this.value.update((items) => {
            if (!items?.length) {
                return null;
            }

            return items?.map((current, itemIndex) => {
                if (itemIndex === index) {
                    return item;
                }

                return current;
            });
        });
    }
}
