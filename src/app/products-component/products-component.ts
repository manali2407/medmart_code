import { Component, computed, signal } from '@angular/core';
interface PortfolioItem {
  title: string;
  category: string;
  imageUrl: string;
  price:number
}
@Component({
  selector: 'app-products-component',
  imports: [],
  templateUrl: './products-component.html',
  styleUrl: './products-component.css'
})

export class ProductsComponent {
// Portfolio items
  portfolioItems = signal<PortfolioItem[]>([
    { title: 'Surgical Hand Gloves', category: 'popularItems', imageUrl: 'assets/img/gloves.png' , price:49.50},
    { title: 'Clinical Stethoscope', category: 'topRated', imageUrl: 'assets/img/prod.png' ,price:49.50},
    { title: 'Digital Thermometer', category: 'trendingItems', imageUrl: 'assets/img/themometer.png' ,price:49.50},
    { title: 'Digital Thermometer', category: 'popularItems', imageUrl: 'assets/img/injectionPro.png' ,price:49.50},
    { title: 'Digital Thermometer', category: 'topRated', imageUrl: 'assets/img/themometer.png' ,price:49.50},
    { title: 'First Medicine Aid Kit', category: 'trendingItems', imageUrl: 'assets/img/aidBox.png' ,price:49.50},
    { title: 'Pills Bottle', category: 'topRated', imageUrl: 'assets/img/pillsBottle.png' ,price:49.50},
    { title: 'Surgical Face Mask', category: 'trendingItems', imageUrl: 'assets/img/maskPro.png',price:49.50 }
  ]);

  // Current filter
  currentFilter = signal<string>('all');

  // Filtered items computed signal
  filteredItems = computed(() => {
    if (this.currentFilter() === 'all') {
      return this.portfolioItems();
    } else {
      return this.portfolioItems().filter(item => item.category === this.currentFilter());
    }
  });

  // Change filter
  setFilter(filter: string) {
    this.currentFilter.set(filter);
  }
}
