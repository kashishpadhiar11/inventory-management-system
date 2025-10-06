import { Router } from 'express';
import { InventoryController } from '../controllers/inventoryController';
import { validateRequest, validateProductId } from '../middleware/validateRequest';

const router = Router();
const inventoryController = new InventoryController();

router.use(validateRequest);

router.post('/:id/increase', validateProductId, inventoryController.increaseStock);

router.post('/:id/decrease', validateProductId, inventoryController.decreaseStock);

export default router;