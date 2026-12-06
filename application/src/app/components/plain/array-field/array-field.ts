import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'app-array-field',
    templateUrl: './array-field.html',
    styleUrl: './array-field.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrayField {
    public readonly values = input<string[] | undefined>([]);
    public readonly label = input<string>('');
}
