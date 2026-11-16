import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, statusLabel } from '../../data/products';

@Component({
  selector: 'app-apps-page',
  imports: [RouterLink],
  templateUrl: './apps-page.html',
  styleUrl: './apps-page.scss',
})
export class AppsPage {
  readonly products = PRODUCTS;
  readonly statusLabel = statusLabel;
}
