import { Request, Response } from 'express';
import { ProductModel, CreateProductRequest, UpdateProductRequest } from '../models/product';
import productStore from '../models/productStore';

export class ProductController {
  private productModel: ProductModel;

  constructor() {
    this.productModel = productStore;
  }

  
  getAllProducts = (req: Request, res: Response): void => {
    try {
      const products = this.productModel.getAllProducts();
      res.status(200).json({
        success: true,
        data: products,
        count: products.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  
  getProductById = (req: Request, res: Response): void => {
    try {
      const { id } = req.params;
      
      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
        return;
      }

      const product = this.productModel.getProductById(id);
      
      if (!product) {
        res.status(404).json({
          success: false,
          message: 'Product not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  
  createProduct = (req: Request, res: Response): void => {
    try {
      const productData: CreateProductRequest = req.body;

      
      if (!productData.name || typeof productData.name !== 'string' || productData.name.trim() === '') {
        res.status(400).json({
          success: false,
          message: 'Product name is required and must be a non-empty string'
        });
        return;
      }

      
      const validation = ProductModel.validateProductData(productData);
      if (!validation.isValid) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
        });
        return;
      }

      const newProduct = this.productModel.createProduct(productData);
      
      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  
  updateProduct = (req: Request, res: Response): void => {
    try {
      const { id } = req.params;
      const updateData: UpdateProductRequest = req.body;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
        return;
      }

      
      const existingProduct = this.productModel.getProductById(id);
      if (!existingProduct) {
        res.status(404).json({
          success: false,
          message: 'Product not found'
        });
        return;
      }

      
      const validation = ProductModel.validateProductData(updateData);
      if (!validation.isValid) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
        });
        return;
      }

      const updatedProduct = this.productModel.updateProduct(id, updateData);
      
      if (!updatedProduct) {
        res.status(404).json({
          success: false,
          message: 'Product not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: updatedProduct
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  
  deleteProduct = (req: Request, res: Response): void => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
        return;
      }

      const deleted = this.productModel.deleteProduct(id);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Product not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Product deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  
  getLowStockProducts = (req: Request, res: Response): void => {
    try {
      const lowStockProducts = this.productModel.getLowStockProducts();
      
      res.status(200).json({
        success: true,
        data: lowStockProducts,
        count: lowStockProducts.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
}
