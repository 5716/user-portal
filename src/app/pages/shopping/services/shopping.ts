import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { environment } from '../../../environments/development';

@Service({ autoProvided: false })
export class ShoppingService {
  private readonly productsResource = httpResource<Product[]>(
    () => `${environment.shopApiUrl}/products?limit=10`,
    { defaultValue: [] },
  );

  readonly isLoading = this.productsResource.isLoading;
  readonly error = this.productsResource.error;
  readonly value = this.productsResource.value;

  reload() {
    this.productsResource.reload();
  }
}
