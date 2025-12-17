import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsList = signal<Product[]>([
    { id: 1, name: 'Angular 19 Book', price: 45.90, stock: 10 },
    { id: 2, name: 'Typescript Course', price: 29.00, stock: 5 }
  ]);

  getProducts() {
    return this.productsList.asReadonly();
  }
  
  addProduct(product: Product) {
    this.productsList.update(prev => [...prev, product]);
  }

  updateProduct(updatedProduct: Product) {
    this.productsList.update(products => 
      products.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  }

  deleteProduct(id: number) {
    this.productsList.update(prevProducts => 
      prevProducts.filter(product => product.id !== id)
    );
  }
}
