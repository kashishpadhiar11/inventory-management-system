import { Router } from 'express';
import { ProductController } from '../controllers/productController';
import { validateRequest, validateProductId } from '../middleware/validateRequest';

const router = Router();
const productController = new ProductController();


router.use(validateRequest);


router.get('/', productController.getAllProducts);


router.get('/low-stock', productController.getLowStockProducts);


router.get('/:id', validateProductId, productController.getProductById);


router.post('/', productController.createProduct);


router.put('/:id', validateProductId, productController.updateProduct);


router.delete('/:id', validateProductId, productController.deleteProduct);

export default router;