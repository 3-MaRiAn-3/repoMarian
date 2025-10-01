import { Component, inject } from '@angular/core';
import { ProductStateService } from '../../data-acces/product-state.service';
import { ProductsService } from '../../data-acces/products.service';
import { ProductCardComponent } from '../../ui/product-card/product-card.component';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent, MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  providers: [ProductStateService, ProductsService]
})
export default class ProductListComponent {
  productState = inject(ProductStateService);

  changePage() {
    const page = this.productState.state.page() + 1;
    this.productState.changePage$.next(page);
  }
}
