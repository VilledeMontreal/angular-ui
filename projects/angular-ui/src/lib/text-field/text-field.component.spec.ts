/*
 * Copyright (c) 2026 Ville de Montreal. All rights reserved.
 * Licensed under the MIT license.
 * See LICENSE file in the project root for full license information.
 */
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { BaoCommonComponentsModule } from '../common-components';
import { BaoIconModule } from '../icon/module';
import { BaoTextFieldComponent } from './text-field.component';

@Component({
  standalone: false,
  template: `
    <bao-text-field
      label="Nom"
      [formControl]="control"
      [hint]="hint"
      [maxLength]="maxLength"
      [error]="hasError"
      errorMessage="Champ requis"
      infoText="Votre nom légal"
      (valueChange)="changes.push($event)"
      (cleared)="clearedCount = clearedCount + 1"
    ></bao-text-field>
  `
})
class TestHostComponent {
  control = new FormControl('');
  hint = 'Aide';
  maxLength?: number = 10;
  hasError = false;
  changes: string[] = [];
  clearedCount = 0;
}

describe('BaoTextFieldComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  const inputEl = (): HTMLInputElement =>
    fixture.debugElement.query(By.css('input'))
      .nativeElement as HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, BaoIconModule, BaoCommonComponentsModule],
      declarations: [BaoTextFieldComponent, TestHostComponent]
    });
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('links the label to the input by id', () => {
    const label: HTMLLabelElement = fixture.debugElement.query(
      By.css('label')
    ).nativeElement;
    expect(label.htmlFor).toBe(inputEl().id);
  });

  it('omits the placeholder attribute when no placeholder is given', () => {
    expect(inputEl().hasAttribute('placeholder')).toBe(false);
  });

  it('writes the form value to the input and emits typed values', () => {
    host.control.setValue('abc');
    fixture.detectChanges();
    expect(inputEl().value).toBe('abc');

    inputEl().value = 'abcd';
    inputEl().dispatchEvent(new Event('input'));
    expect(host.control.value).toBe('abcd');
    expect(host.changes).toEqual(['abcd']);
  });

  it('shows the counter text according to the remaining or excess characters', () => {
    const counterText = (): string =>
      (
        fixture.debugElement.query(By.css('.bao-text-field-counter'))
          .nativeElement as HTMLElement
      ).textContent.trim();
    const typed = (value: string): string => {
      host.control.setValue(value);
      fixture.detectChanges();
      return counterText();
    };

    expect(typed('')).toBe('Maximum de caractères : 10');
    expect(typed('a'.repeat(8))).toBe('Caractères restants : 2');
    expect(typed('a'.repeat(9))).toBe('Caractère restant : 1');
    expect(typed('a'.repeat(10))).toBe('Limite de caractères atteinte');
    expect(typed('a'.repeat(11))).toBe('Caractère en trop : 1');
    expect(typed('a'.repeat(12))).toBe('Caractères en trop : 2');
  });

  it('shows the clear button only when filled and clears the value', () => {
    expect(
      fixture.debugElement.query(By.css('.bao-text-field-clear'))
    ).toBeNull();

    host.control.setValue('abc');
    fixture.detectChanges();
    const clear = fixture.debugElement.query(By.css('.bao-text-field-clear'));
    clear.nativeElement.click();
    fixture.detectChanges();

    expect(host.control.value).toBe('');
    expect(host.clearedCount).toBe(1);
    expect(document.activeElement).toBe(inputEl());
  });

  it('sets aria-invalid and links the error message when in error state', () => {
    const errorFixture = TestBed.createComponent(BaoTextFieldComponent);
    const errorCmp = errorFixture.componentInstance;
    errorCmp.id = 'err';
    errorCmp.label = 'Nom';
    errorCmp.error = true;
    errorCmp.errorMessage = 'Champ requis';
    errorFixture.detectChanges();

    const input: HTMLInputElement = errorFixture.debugElement.query(
      By.css('input')
    ).nativeElement;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const errorId = errorFixture.debugElement.query(
      By.css('.bao-text-field-error-message')
    ).nativeElement.id;
    expect(input.getAttribute('aria-describedby')).toContain(errorId);
  });

  it('describes the input with the hint and the counter', () => {
    const describedBy = inputEl().getAttribute('aria-describedby') ?? '';
    const hintId = fixture.debugElement.query(By.css('.bao-text-field-hint'))
      .nativeElement.id;
    const counterId = fixture.debugElement.query(
      By.css('.bao-text-field-counter')
    ).nativeElement.id;
    expect(describedBy).toContain(hintId);
    expect(describedBy).toContain(counterId);
  });

  it('marks the counter as error when the value exceeds maxLength', () => {
    host.control.setValue('12345678901');
    fixture.detectChanges();
    const counter = fixture.debugElement.query(
      By.css('.bao-text-field-counter')
    ).nativeElement as HTMLElement;
    expect(counter.getAttribute('data-state')).toBe('error');
    expect(counter.textContent?.trim()).toBe('Caractère en trop : 1');
    expect(inputEl().getAttribute('aria-invalid')).toBe('true');
    expect(
      fixture.debugElement
        .query(By.css('.bao-text-field-wrapper'))
        .nativeElement.classList.contains('bao-text-field-error')
    ).toBe(true);
  });

  it('opens and closes the info panel with the button and Escape', () => {
    const infoButton = fixture.debugElement.query(
      By.css('.bao-text-field-info-button')
    );
    infoButton.nativeElement.click();
    fixture.detectChanges();

    expect(infoButton.nativeElement.getAttribute('aria-expanded')).toBe('true');
    const panel = fixture.debugElement.query(
      By.css('.bao-text-field-info-panel')
    );
    expect(panel.nativeElement.id).toBe(
      infoButton.nativeElement.getAttribute('aria-controls')
    );

    fixture.debugElement
      .query(By.css('.bao-text-field-wrapper'))
      .nativeElement.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
      );
    fixture.detectChanges();

    expect(
      fixture.debugElement.query(By.css('.bao-text-field-info-panel'))
    ).toBeNull();
    expect(infoButton.nativeElement.getAttribute('aria-expanded')).toBe(
      'false'
    );
  });

  it('only sets aria-controls on the info button while the panel is open', () => {
    const infoButton = fixture.debugElement.query(
      By.css('.bao-text-field-info-button')
    ).nativeElement;
    expect(infoButton.getAttribute('aria-controls')).toBeNull();

    infoButton.click();
    fixture.detectChanges();
    const controlsId = infoButton.getAttribute('aria-controls');
    expect(controlsId).not.toBeNull();
    expect(document.getElementById(controlsId as string)).not.toBeNull();
  });

  it('disables the input when the control is disabled', () => {
    host.control.disable();
    fixture.detectChanges();
    expect(inputEl().disabled).toBeTrue();
  });
});
