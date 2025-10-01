import { inject, Injectable } from "@angular/core";
import { Product } from "../../shared/interfaces/product.interface";
import { signalSlice } from 'ngxtension/signal-slice';
import { ProductsService } from "./products.service";
import { catchError, map, Observable, of, startWith, Subject, switchMap } from "rxjs";

interface State {
    products: Product | null;
    status: 'loading' | 'success' | 'error';
    page: number;
}

@Injectable()
export class ProductDetailStateService{
    private productService = inject(ProductsService)
    
    private initialState: State = {
        products: null,
        status: 'loading' as const,
        page: 0
    };

   
    state = signalSlice({
        initialState: this.initialState,
        actionSources: {
            getById: (_state, $: Observable<string>) => $.pipe(
                switchMap((id) => this.productService.getProduct(id)),
                map(data => ({ product: data, status: 'success' as const })
                )
            )
        }
        
    })
}

