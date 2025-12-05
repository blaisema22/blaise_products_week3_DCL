import express from 'express';
import { addproduct } from '../controller/productController.js';

const router = express.Router();

router.post('/add', addproduct);

export default router;