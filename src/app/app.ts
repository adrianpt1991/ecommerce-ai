import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductCardComponent } from './components/product-card';
import { ProductService } from './services/product.service';
import { Category, Product } from './model/models';
import { parseQuery, scoreProduct } from './util/nlp.util';

@Component({
  selector: 'app-root',
  imports: [ProductCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('ecommerce-ai');
  private svc = inject(ProductService);

  // UI state (signals)
  query = signal<string>('');
  category = signal<Category | 'All'>('All');
  maxPrice = signal<number | null>(null);

  ngOnInit(): void {
    this.svc.load();
  }

  readonly categories = computed(() => {
    const cats = new Set(this.svc.products().map(p => p.category));
    return ['All', ...Array.from(cats)] as (Category | 'All')[];
  });

  readonly filtered = computed<Product[]>(() => {
    const list = this.svc.products();
    if (!list.length) return [];

    const parsed = parseQuery(this.query());
    const uiMax = this.maxPrice();

    if (uiMax != null) parsed.maxPrice = uiMax;
    if (this.category() !== 'All') parsed.category = this.category() as Category;

    const hasAnyFilter =
      (this.query().trim().length > 0) ||
      (this.category() !== 'All') ||
      (uiMax != null);

    const scored = list
      .map(p => ({ p, s: scoreProduct(p, parsed) }))
      .filter(x => hasAnyFilter ? x.s > 0 : true) // if no filters, show all
      .sort((a, b) => b.s - a.s)
      .map(x => x.p);

    return scored;
  });


  onQueryInput(e: Event) {
    this.query.set((e.target as HTMLInputElement).value);
  }

  onCategoryChange(e: Event) {
    const value = (e.target as HTMLSelectElement).value as Category | 'All';
    this.category.set(value);
  }

  onMaxPriceInput(e: Event) {
    const el = e.target as HTMLInputElement;
    const raw = el.value.trim();
    if (raw === '') {
      this.maxPrice.set(null);
      return;
    }
    const n = Number(raw);
    this.maxPrice.set(Number.isNaN(n) ? null : n);
  }
}
