import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { upload } from '../middleware/uploadMiddleware';
import { createProduct, getProducts, deleteProduct } from '../controllers/productController';

const router = express.Router();

router.post('/', protect, upload.single('image'), createProduct);
router.get('/', protect, getProducts);
router.delete('/:id', protect, deleteProduct);

export default router;
