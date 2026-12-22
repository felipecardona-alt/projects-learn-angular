import { Component, input, model } from '@angular/core';

export interface RadioOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-radio-group',
  templateUrl: './radio-group.html',
})
export class RadioGroup {
  options = input.required<RadioOption[]>();
  name = input.required<string>();
  selectedValue = model<string | null>(null);
}
