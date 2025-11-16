import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { Product, ProductPayload } from './models/product';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly creating = signal(false);
  readonly deletingId = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly productForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    category: ['', [Validators.required, Validators.maxLength(60)]],
    unitCost: [null as number | null, [Validators.required, Validators.min(0.01)]]
  });

  readonly totalProducts = computed(() => this.products().length);

  constructor(
    private readonly fb: FormBuilder,
    private readonly productService: ProductService
  ) {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.productService
      .getProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (products) => this.products.set(products ?? []),
        error: (error) => this.errorMessage.set(this.extractError(error))
      });
  }

  submitNewProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.creating.set(true);
    this.errorMessage.set(null);

    const payload = this.productForm.getRawValue() as ProductPayload;

    this.productService
      .createProduct(payload)
      .pipe(finalize(() => this.creating.set(false)))
      .subscribe({
        next: (product) => {
          this.productForm.reset({ name: '', category: '', unitCost: null });
          this.products.set([product, ...this.products()]);
        },
        error: (error) => this.errorMessage.set(this.extractError(error))
      });
  }

  deleteProduct(id: string): void {
    this.deletingId.set(id);
    this.errorMessage.set(null);

    this.productService
      .deleteProduct(id)
      .pipe(finalize(() => this.deletingId.set(null)))
      .subscribe({
        next: () => this.products.set(this.products().filter((p) => p.id !== id)),
        error: (error) => this.errorMessage.set(this.extractError(error))
      });
  }

  trackById(_index: number, product: Product): string {
    return product.id ?? product.name;
  }

  private extractError(error: unknown): string {
    if (!error) {
      return 'Erro inesperado. Tente novamente.';
    }

    if (typeof error === 'string') {
      return error;
    }

    const message = (error as { message?: string })?.message;
    if (message) {
      return message;
    }

    return 'Não foi possível completar a ação.';
  }
}
