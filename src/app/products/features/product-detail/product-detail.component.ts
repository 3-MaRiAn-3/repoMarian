import { Component, effect, inject, input } from '@angular/core';
import { ProductDetailStateService } from '../../data-acces/product-detail-state.service';


@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [],
  templateUrl: './product-detail.component.html',
  providers: [ProductDetailStateService],
})
export default class ProductDetailComponent {
  productDetailState = inject(ProductDetailStateService).state;
  
  id = input.required<string>();

  constructor(){
    effect(() => {
      this.productDetailState.getById(this.id())
    });
  }
 
}
