import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-array-input',
    templateUrl: './array-input.html',
    styleUrl: './array-input.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrayInput {}
