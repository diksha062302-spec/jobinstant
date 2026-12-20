
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { notFound } from '../middleware/errorHandler.js';

const allowedStatuses = [
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Accepted',
  'Withdrawn',
];

// GET all applications belonging to logged-in user
export const getApplications = asyncHandler(async (req, res) => {
  const {
    search = '',
    status = '',
    company = '',
    from = '',
    to = '',
  } = req.query;

  const query = {
    user: req.user.id,
  };

  if (search) {
    query.$or = [
      { company: { $regex: search, $options: 'i' } },
      { role: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  if (company) query.company = company;

  if (from || to) {
    query.dateApplied = {};
    if (from) query.dateApplied.$gte = new Date(from);
    if (to) query.dateApplied.$lte = new Date(to);
  }

  const applications = await Application.find(query).sort({
    dateApplied: -1,
  });

  res.json(applications);
});

// GET single application
export const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!application) return notFound(res, 'Application not found');

  res.json(application);
});

// CREATE application
export const createApplication = asyncHandler(async (req, res) => {
  const { company, role, status, location, notes, files } = req.body;

  if (!company || !role) {
    return res.status(400).json({
      message: 'Company and role are required',
    });
  }

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: 'Invalid status value',
    });
  }

  const application = await Application.create({
    user: req.user.id,
    company,
    role,
    status,
    location,
    notes,
    files: files || [],
  });

  res.status(201).json(application);
});

// UPDATE application
export const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!application) return notFound(res, 'Application not found');

  const { company, role, status, location, notes, files } = req.body;

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: 'Invalid status value',
    });
  }

  if (company !== undefined) application.company = company;
  if (role !== undefined) application.role = role;
  if (status !== undefined) application.status = status;
  if (location !== undefined) application.location = location;
  if (notes !== undefined) application.notes = notes;
  if (files !== undefined) application.files = files;

  const updatedApp = await application.save();

  res.json(updatedApp);
});

// DELETE application
export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!application) return notFound(res, 'Application not found');

  await application.deleteOne();

  res.json({ message: 'Application deleted' });
});

// UPDATE application status
export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!status || !allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: 'Invalid status value',
    });
  }

  const application = await Application.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!application) return notFound(res, 'Application not found');

  application.status = status;

  const updatedApp = await application.save();

  res.json(updatedApp);
});