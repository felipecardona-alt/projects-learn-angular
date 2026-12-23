import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'product-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  name = input.required<string>();
  description = input.required<string>();
  image = input<string>();
}
