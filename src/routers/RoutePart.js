import express from 'express';
// import validateData from '../middlewares/validation.js';
import {
  createPart,
  deletePart,
  getPart,
  getPartById,
  updatePart,
} from '../controllers/part.js';
// import { schemaCredit } from '../validations/SchemaCredit.js';
import verifyToken from '../middlewares/VerifyToken.js';

const router = express.Router();

router.get('/', getPart);
router.get('/:id', getPartById);
router.post('/create', verifyToken, createPart);
router.patch('/update/:id', verifyToken, updatePart);
router.delete('/delete/:id', verifyToken, deletePart);

export default router;
