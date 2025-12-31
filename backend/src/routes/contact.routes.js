import express from 'express';
import {
    submitContact,
    getContacts,
    updateContactStatus,
    deleteContact,
    markMessageAsRead,
} from '../controllers/contact.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/')
    .post(submitContact)
    .get(protect, getContacts);

router.route('/:id')
    .patch(protect, updateContactStatus)
    .delete(protect, deleteContact);

router.route('/:id/read').patch(protect, markMessageAsRead);

export default router;
