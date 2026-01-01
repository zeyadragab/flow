import express from 'express';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Placeholder routes - will be implemented
router.get('/', (req, res) => res.json({ success: true, data: [] }));
router.get('/:id', (req, res) => res.json({ success: true, data: {} }));
router.post('/', protect, authorize('creator', 'admin'), (req, res) => res.json({ success: true }));
router.put('/:id', protect, authorize('creator', 'admin'), (req, res) => res.json({ success: true }));
router.delete('/:id', protect, authorize('creator', 'admin'), (req, res) => res.json({ success: true }));

export default router;
