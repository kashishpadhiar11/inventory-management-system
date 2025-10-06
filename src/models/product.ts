import { v4 as uuidv4 } from 'uuid';

export interface Product {
  id: string;
  name: string;
  description?: string;
  stock_quantity: number;
  low_stock_threshold?: number;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  stock_quantity?: number;
  low_stock_threshold?: number;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  stock_quantity?: number;
  low_stock_threshold?: number;
}

export interface InventoryChangeRequest {
  amount: number;
}

export class ProductModel {
  private products: Product[] = [];

  constructor() {
    
    this.products = [
      {
        id: uuidv4(),
        name: 'Laptop',
        description: 'High-performance laptop for office use',
        stock_quantity: 10,
        low_stock_threshold: 3
      },
      {
        id: uuidv4(),
        name: 'Mouse',
        description: 'Wireless optical mouse',
        stock_quantity: 2,
        low_stock_threshold: 5
      }
    ];
  }

  
  getAllProducts(): Product[] {
    return [...this.products];
  }

  
  getProductById(id: string): Product | null {
    return this.products.find(product => product.id === id) || null;
  }

  
  createProduct(productData: CreateProductRequest): Product {
    const newProduct: Product = {
      id: uuidv4(),
      name: productData.name,
      description: productData.description,
      stock_quantity: productData.stock_quantity || 0,
      low_stock_threshold: productData.low_stock_threshold || 5
    };

    
    if (newProduct.stock_quantity < 0) {
      newProduct.stock_quantity = 0;
    }

    this.products.push(newProduct);
    return newProduct;
  }

  
  updateProduct(id: string, updateData: UpdateProductRequest): Product | null {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      return null;
    }

    const updatedProduct = {
      ...this.products[productIndex],
      ...updateData
    };

    
    if (updatedProduct.stock_quantity !== undefined && updatedProduct.stock_quantity < 0) {
      updatedProduct.stock_quantity = 0;
    }

    this.products[productIndex] = updatedProduct;
    return updatedProduct;
  }

  
  deleteProduct(id: string): boolean {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      return false;
    }

    this.products.splice(productIndex, 1);
    return true;
  }

  
  updateStock(id: string, amount: number): Product | null {
    const product = this.getProductById(id);
    
    if (!product) {
      return null;
    }

    const newStock = product.stock_quantity + amount;
    
    
    if (newStock < 0) {
      return null; 
    }

    product.stock_quantity = newStock;
    return product;
  }

  
  getLowStockProducts(): Product[] {
    return this.products.filter(product => 
      product.stock_quantity <= (product.low_stock_threshold || 5)
    );
  }

  
  static validateProductData(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (data.name !== undefined && (typeof data.name !== 'string' || data.name.trim() === '')) {
      errors.push('Name must be a non-empty string');
    }

    if (data.description !== undefined && typeof data.description !== 'string') {
      errors.push('Description must be a string');
    }

    if (data.stock_quantity !== undefined && (typeof data.stock_quantity !== 'number' || data.stock_quantity < 0)) {
      errors.push('Stock quantity must be a non-negative number');
    }

    if (data.low_stock_threshold !== undefined && (typeof data.low_stock_threshold !== 'number' || data.low_stock_threshold < 0)) {
      errors.push('Low stock threshold must be a non-negative number');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  
  static validateInventoryChange(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (typeof data.amount !== 'number' || data.amount <= 0) {
      errors.push('Amount must be a positive number');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
