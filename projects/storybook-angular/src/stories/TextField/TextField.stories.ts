/*
 * Copyright (c) 2026 Ville de Montreal. All rights reserved.
 * Licensed under the MIT license.
 * See LICENSE file in the project root for full license information.
 */
import { FormsModule } from '@angular/forms';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import {
  BaoIconModule,
  BaoTextFieldComponent,
  BaoTextFieldModule
} from 'angular-ui';

const description = `
Text fields let users enter and edit a single line of text.
## Documentation
The full documentation of this component is available in the Hochelaga design system documentation, section "Champ de texte".
`;

const meta = {
  title: 'Components/TextField',
  decorators: [
    moduleMetadata({
      imports: [BaoIconModule, BaoTextFieldModule, FormsModule]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: description
      }
    }
  },
  argTypes: {
    value: {
      control: 'text'
    }
  }
} as Meta<BaoTextFieldComponent>;

export default meta;

type Story = StoryObj;

const Template: Story['render'] = (args: BaoTextFieldComponent) => ({
  component: BaoTextFieldComponent,
  template: `
    <bao-text-field
      [label]="label"
      [labelHidden]="labelHidden"
      [required]="required"
      [disabled]="disabled"
      [hint]="hint"
      [placeholder]="placeholder"
      [maxLength]="maxLength"
      [error]="error"
      [errorMessage]="errorMessage"
      [infoText]="infoText"
      [ngModel]="value"
      style="display:block;max-width:24rem"
    ></bao-text-field>
  `,
  props: args
});

export const Primary = {
  render: Template,
  args: {
    label: 'Nom complet',
    required: true,
    value: ''
  }
};

export const WithHint = {
  render: Template,
  args: {
    label: 'Courriel',
    hint: 'Par exemple : nom@exemple.ca',
    placeholder: 'nom@exemple.ca'
  }
};

export const Counter = {
  render: Template,
  args: {
    label: 'Titre de la demande',
    maxLength: 50,
    value: 'Demande de permis'
  }
};

export const ErrorState = {
  name: 'Error',
  render: Template,
  args: {
    label: 'Courriel',
    value: 'nom@exemple',
    error: true,
    errorMessage: 'Entrez une adresse courriel valide.'
  }
};

export const Disabled = {
  render: Template,
  args: {
    label: 'Numéro de référence',
    value: 'REF-2026-0042',
    disabled: true
  }
};
