import { Component, input, model, output } from '@angular/core';

export interface RadioOption {
  label: string;
  value: string;
  color?: string;
}

@Component({
  selector: 'app-radio-group',
  templateUrl: './radio-group.html',
})
export class RadioGroup {
  options = input.required<RadioOption[]>();
  name = input.required<string>();
  emptyLabel = input<string | null>(null);
  showDelete = input(false);
  selectedValue = model<string | null>(null);
  deleteRequested = output<string>();
}
