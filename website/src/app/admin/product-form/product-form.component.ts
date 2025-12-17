import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  private route = inject(ActivatedRoute);

  isEditMode = signal(false);
  productId = signal<number | null>(null);

  productForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.isEditMode.set(true);
      this.productId.set(Number(id));
      
      const product = this.productService.getProducts()()
                          .find(p => p.id === Number(id));
      
      if (product) {
        this.productForm.patchValue(product);
      }
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      const productData: Product = {
        id: this.productId() ?? Math.floor(Math.random() * 1000),
        name: this.productForm.value.name as string,
        price: this.productForm.value.price as number,
        stock: this.productForm.value.stock as number
      };

      if (this.isEditMode()) {
        this.productService.updateProduct(productData);
      } else {
        this.productService.addProduct(productData);
      }
      
      this.router.navigate(['/admin/products']);
    }
  }
}