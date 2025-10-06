import { Request, Response } from 'express';
import { ProductModel, InventoryChangeRequest } from '../models/product';
import productStore from '../models/productStore';

export class InventoryController {
  private productModel: ProductModel;

  constructor() {
    this.productModel = productStore;
  }

  
  increaseStock = (req: Request, res: Response): void => {
    try {
      const { id } = req.params;
      const { amount }: InventoryChangeRequest = req.body;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
        return;
      }

      
      const validation = ProductModel.validateInventoryChange({ amount });
      if (!validation.isValid) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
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

      
      const updatedProduct = this.productModel.updateStock(id, amount);
      
      if (!updatedProduct) {
        res.status(400).json({
          success: false,
          message: 'Failed to update stock'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Stock increased by ${amount}`,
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

  
  decreaseStock = (req: Request, res: Response): void => {
    try {
      const { id } = req.params;
      const { amount }: InventoryChangeRequest = req.body;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
        return;
      }

      
      const validation = ProductModel.validateInventoryChange({ amount });
      if (!validation.isValid) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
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

      
      if (existingProduct.stock_quantity < amount) {
        res.status(400).json({
          success: false,
          message: 'Insufficient stock'
        });
        return;
      }

      
      const updatedProduct = this.productModel.updateStock(id, -amount);
      
      if (!updatedProduct) {
        res.status(400).json({
          success: false,
          message: 'Insufficient stock'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Stock decreased by ${amount}`,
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
}
