import { Component } from '@angular/core';
import { ProductCard } from '@products/components/product-card/product-card';


@Component({
  imports: [ProductCard],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
})
export class HomePage {}
