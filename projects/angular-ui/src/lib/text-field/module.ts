/*
 * Copyright (c) 2026 Ville de Montreal. All rights reserved.
 * Licensed under the MIT license.
 * See LICENSE file in the project root for full license information.
 */
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BaoCommonComponentsModule } from '../common-components';
import { BaoIconModule } from '../icon/module';
import { BaoTextFieldComponent } from './text-field.component';

@NgModule({
  imports: [CommonModule, BaoIconModule, BaoCommonComponentsModule],
  declarations: [BaoTextFieldComponent],
  exports: [BaoTextFieldComponent]
})
export class BaoTextFieldModule {}
