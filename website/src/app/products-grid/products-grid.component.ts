import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products-grid',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './products-grid.component.html',
  styleUrl: './products-grid.component.css'
})
export class ProductsGridComponent {
  private productService = inject(ProductService);
  
  products = this.productService.getProducts();
}