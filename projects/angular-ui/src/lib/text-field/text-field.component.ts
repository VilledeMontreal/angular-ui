/*
 * Copyright (c) 2026 Ville de Montreal. All rights reserved.
 * Licensed under the MIT license.
 * See LICENSE file in the project root for full license information.
 */
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  Input,
  Output,
  ViewChild,
  ViewEncapsulation
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaoCounterTextState } from '../common-components/counter-text/counterText.component';

let textFieldNextUniqueId = 0;

export type BaoTextFieldCounterState = BaoCounterTextState;

@Component({
  standalone: false,
  selector: 'bao-text-field',
  templateUrl: 'text-field.component.html',
  styleUrls: ['./text-field.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BaoTextFieldComponent),
      multi: true
    }
  ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bao-text-field'
  }
})
export class BaoTextFieldComponent implements ControlValueAccessor {
  /** Unique id of the input. Generated automatically when not provided. */
  @Input() public id = `bao-text-field-${textFieldNextUniqueId++}`;

  /** Visible label. It stays in the DOM even when `labelHidden` is true. */
  @Input() public label = '';

  /** Visually hides the label while keeping it available to assistive technologies. */
  @Input() public labelHidden = false;

  @Input() public required = false;

  @Input() public disabled = false;

  /** Help text, linked to the input with aria-describedby. */
  @Input() public hint?: string;

  @Input() public placeholder?: string;

  /** Enables the character counter when set. */
  @Input() public maxLength?: number;

  /** Error message, displayed when `error` is true. */
  @Input() public errorMessage?: string;

  @Input() public error = false;

  /** Text of the info disclosure. The info button is shown when set. */
  @Input() public infoText?: string;

  /** Emits the new value on every change. */
  @Output() public valueChange = new EventEmitter<string>();

  /** Emits when the clear button is used. */
  @Output() public cleared = new EventEmitter<void>();

  @ViewChild('input') private inputRef?: ElementRef<HTMLInputElement>;

  public value = '';
  public infoOpen = false;

  private onChange?: (value: string) => void;
  private onTouched?: () => void;

  constructor(private cdr: ChangeDetectorRef) {}

  get isFilled(): boolean {
    return this.value.length > 0;
  }

  /** Invalid when an error is given or when the value exceeds maxLength. */
  get isInvalid(): boolean {
    return this.error || this.counterState === 'error';
  }

  get showClear(): boolean {
    return this.isFilled && !this.disabled;
  }

  get counterState(): BaoTextFieldCounterState {
    if (this.maxLength === undefined || this.maxLength === null) {
      return 'default';
    }
    if (this.value.length > this.maxLength) {
      return 'error';
    }
    return this.isFilled ? 'valid' : 'default';
  }

  get counterText(): string {
    const max = this.maxLength;
    const length = this.value.length;
    if (length === 0) {
      return `Maximum de caractères : ${max}`;
    }
    if (length > max) {
      const excess = length - max;
      return excess === 1
        ? 'Caractère en trop : 1'
        : `Caractères en trop : ${excess}`;
    }
    const remaining = max - length;
    if (remaining === 0) {
      return 'Limite de caractères atteinte';
    }
    return remaining === 1
      ? 'Caractère restant : 1'
      : `Caractères restants : ${remaining}`;
  }

  get hintId(): string {
    return `${this.id}-hint`;
  }

  get errorId(): string {
    return `${this.id}-error`;
  }

  get counterId(): string {
    return `${this.id}-counter`;
  }

  get infoId(): string {
    return `${this.id}-info`;
  }

  get describedBy(): string | null {
    const ids: string[] = [];
    if (this.hint) {
      ids.push(this.hintId);
    }
    if (this.error && this.errorMessage) {
      ids.push(this.errorId);
    }
    if (this.maxLength !== undefined && this.maxLength !== null) {
      ids.push(this.counterId);
    }
    if (this.infoOpen) {
      ids.push(this.infoId);
    }
    return ids.length ? ids.join(' ') : null;
  }

  public onInput(event: Event): void {
    const newValue = (event.target as HTMLInputElement).value;
    this.setValue(newValue);
    this.valueChange.emit(newValue);
  }

  public clear(): void {
    if (this.disabled) {
      return;
    }
    this.setValue('');
    this.valueChange.emit('');
    this.cleared.emit();
    this.inputRef?.nativeElement.focus();
  }

  public toggleInfo(): void {
    this.infoOpen = !this.infoOpen;
    this.cdr.markForCheck();
  }

  public closeInfo(): void {
    if (this.infoOpen) {
      this.infoOpen = false;
      this.cdr.markForCheck();
      this.inputRef?.nativeElement.focus();
    }
  }

  public onBlur(): void {
    this.onTouched?.();
  }

  public writeValue(value: string | null): void {
    this.value = value ?? '';
    this.cdr.markForCheck();
  }

  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  private setValue(value: string): void {
    this.value = value;
    this.onChange?.(value);
    this.cdr.markForCheck();
  }
}
