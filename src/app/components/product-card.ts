import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Product } from '../model/models';

@Component({
  selector: 'product-card',
  template: `
  <article class="card">
    <header class="name">{{ product().name }}</header>
    <div class="meta">
      <span class="cat">{{ product().category }}</span>
      <span class="rating">★ {{ product().rating }}</span>
    </div>
    <p class="desc">{{ product().description }}</p>
    <footer class="price">\${{ product().price }}</footer>
  </article>
  `,
  styles: [`
    .card { border: 1px solid #eee; border-radius: 12px; padding: 12px; display: grid; gap: 6px; }
    .name { font-weight: 600; }
    .meta { display: flex; gap: 8px; font-size: 12px; opacity: 0.7; }
    .price { font-weight: 700; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  product = input.required<Product>();
}