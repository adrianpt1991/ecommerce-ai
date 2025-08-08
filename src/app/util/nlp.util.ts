import { Category, Product } from '../model/models';

const CATEGORY_WORDS: Record<string, Category> = {
  shoe: 'Shoes', shoes: 'Shoes', runner: 'Shoes', running: 'Shoes',
  electronic: 'Electronics', electronics: 'Electronics', headphone: 'Electronics', headphones: 'Electronics', earbuds: 'Electronics',
  home: 'Home', kitchen: 'Home',
  grocery: 'Grocery', coffee: 'Grocery',
  book: 'Books', books: 'Books',
  sport: 'Sports', sports: 'Sports', yoga: 'Sports'
};

export interface ParsedQuery {
  maxPrice?: number;
  minRating?: number;
  category?: Category;
  keywords: string[];
}

export function parseQuery(q: string): ParsedQuery {
  const text = (q ?? '').toLowerCase();

  // price: "under 100", "below 200", "less than 50", "around 300" (treat as max)
  const priceMatch = text.match(/(?:under|below|less than|<=|around)\s*\$?(\d+(\.\d+)?)/);
  const maxPrice = priceMatch ? Number(priceMatch[1]) : undefined;

  // rating: "4+ stars", ">=4", "good reviews", "at least 4"
  let minRating: number | undefined;
  const ratingNum = text.match(/(?:>=|at least|above|over)\s*(\d(\.\d)?)/);
  const stars = text.match(/(\d(\.\d)?)\s*\+?\s*star/);
  if (ratingNum) minRating = Number(ratingNum[1]);
  else if (stars) minRating = Number(stars[1]);
  else if (/good review|great review|high rating|well rated/.test(text)) minRating = 4;

  // category detection
  let category: Category | undefined;
  for (const token of text.split(/[\s,]+/)) {
    const mapped = CATEGORY_WORDS[token];
    if (mapped) { category = mapped; break; }
  }

  // keywords = remaining words minus stopwords and numeric hints
  const stop = new Set(['show', 'me', 'with', 'and', 'under', 'below', 'less', 'than', 'around', 'above', 'over', 'at', 'least', 'good', 'great', 'reviews', 'review', 'stars', 'star']);
  const keywords = text
    .replace(/\d+(\.\d+)?/g, ' ')
    .split(/[\s,]+/)
    .filter(w => w && !stop.has(w) && !CATEGORY_WORDS[w]);

  return { maxPrice, minRating, category, keywords };
}

export function scoreProduct(p: Product, pq: ParsedQuery): number {
  let score = 0;
  let matched = false;

  if (pq.maxPrice !== undefined && p.price <= pq.maxPrice) { score += 3; matched = true; }
  if (pq.minRating !== undefined && p.rating >= pq.minRating) { score += 3; matched = true; }
  if (pq.category && p.category === pq.category)            { score += 3; matched = true; }

  if (pq.keywords.length) {
    const hay = (p.name + ' ' + p.description).toLowerCase();
    for (const k of pq.keywords) {
      if (hay.includes(k)) { score += 1; matched = true; }
    }
  }

  // Tie-breaker only if we matched at least one criterion
  if (matched) score += p.rating * 0.1;

  return score;
}

