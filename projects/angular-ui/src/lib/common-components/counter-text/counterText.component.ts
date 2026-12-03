/*
 * Copyright (c) 2026 Ville de Montreal. All rights reserved.
 * Licensed under the MIT license.
 * See LICENSE file in the project root for full license information.
 */
import { Component, Input, ViewEncapsulation } from '@angular/core';

export type BaoCounterTextState = 'default' | 'valid' | 'error';

@Component({
  standalone: false,
  selector: 'bao-counter, [bao-counter]',
  encapsulation: ViewEncapsulation.None,
  template: '<ng-content></ng-content>',
  styleUrls: ['./counterText.component.scss'],
  host: {
    class: 'bao-counter',
    '[attr.data-state]': 'state'
  }
})
export class BaoCounterTextComponent {
  @Input() public state: BaoCounterTextState = 'default';
}
