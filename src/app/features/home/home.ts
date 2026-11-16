import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, statusLabel } from '../../data/products';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly products = PRODUCTS;
  readonly featured = PRODUCTS[0];
  readonly statusLabel = statusLabel;
}
