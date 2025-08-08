import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../model/models';
import { signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private http = inject(HttpClient);
    readonly products = signal<Product[]>([]);

    load() {
        this.http.get<Product[]>('app/data/products.json').subscribe({
            next: list => this.products.set(list),
            error: err => {
            console.error('Failed to load products.json', err);
            this.products.set([]); // keep app usable
            }
        });
    }
}
