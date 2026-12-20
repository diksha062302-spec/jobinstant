
import express from 'express';

import {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
  updateApplicationStatus,
} from '../controllers/applicationController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes below require a valid JWT token
router.use(protect);

// GET all applications
router.get('/', getApplications);

// GET single application
router.get('/:id', getApplication);

// CREATE application
router.post('/', createApplication);

// UPDATE application
router.put('/:id', updateApplication);

// DELETE application
router.delete('/:id', deleteApplication);

// UPDATE application status
router.patch('/:id/status', updateApplicationStatus);

export default router;
