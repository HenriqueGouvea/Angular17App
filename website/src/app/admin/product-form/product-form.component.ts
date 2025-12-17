import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  productForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  onSubmit() {
    if (this.productForm.valid) {
      const newProduct: Product = {
        id: Math.floor(Math.random() * 1000),
        name: this.productForm.value.name as string,
        price: this.productForm.value.price as number,
        stock: this.productForm.value.stock as number
      };

      this.productService.addProduct(newProduct);
      
      this.router.navigate(['/admin/products']);
    }
  }
}