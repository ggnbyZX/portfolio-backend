const express = require('express');
const mongoose = require('mongoose');

/**
 * Handles common Mongoose errors uniformly (ValidationError, CastError, 500).
 */
function handleDbError(res, error, fallbackMessage) {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({
      success: false,
      message: 'ვალიდაციის შეცდომა',
      errors
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'არასწორი ID ფორმატი'
    });
  }

  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'ასეთი ჩანაწერი (მაგ. ელ-ფოსტა) უკვე არსებობს ბაზაში'
    });
  }

  return res.status(500).json({
    success: false,
    message: fallbackMessage,
    error: error.message
  });
}

/**
 * Ensures MongoDB is connected before running database queries.
 */
function requireDbConnection(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'MongoDB ბაზასთან კავშირი არ არის დამყარებული. შეამოწმეთ MONGO_URI .env ფაილში.'
    });
  }
  next();
}

/**
 * Builds a reusable Express CRUD router (GET, GET :id, POST, PUT, PATCH, DELETE) for a Mongoose model.
 */
function createCrudRouter(Model, options = {}) {
  const {
    resourceName = 'ჩანაწერი',
    buildFilter = () => ({}),
    requiredPutFields = [],
    middleware = [],
    select = ''
  } = options;

  const router = express.Router();
  if (middleware.length > 0) {
    router.use(...middleware);
  }
  router.use(requireDbConnection);

  // GET all records (with optional query filters)
  router.get('/', async (req, res) => {
    try {
      const filter = buildFilter(req.query);
      const query = Model.find(filter).sort({ createdAt: -1 });
      if (select) query.select(select);
      const items = await query;
      res.status(200).json(items);
    } catch (error) {
      handleDbError(res, error, `${resourceName}: მონაცემების წამოღების შეცდომა`);
    }
  });

  // GET single record by MongoDB _id
  router.get('/:id', async (req, res) => {
    try {
      const query = Model.findById(req.params.id);
      if (select) query.select(select);
      const item = await query;
      if (!item) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`
        });
      }
      res.status(200).json(item);
    } catch (error) {
      handleDbError(res, error, `${resourceName}: მონაცემის წამოღების შეცდომა`);
    }
  });

  // POST create a new record in MongoDB
  router.post('/', async (req, res) => {
    try {
      const created = await Model.create(req.body || {});
      res.status(201).json({
        success: true,
        message: `${resourceName} წარმატებით შეინახა ბაზაში`,
        data: created
      });
    } catch (error) {
      handleDbError(res, error, `${resourceName}: შენახვის შეცდომა`);
    }
  });

  // PUT full update by ID
  router.put('/:id', async (req, res) => {
    try {
      const body = req.body || {};
      const missingFields = requiredPutFields.filter((field) => body[field] === undefined || body[field] === '');
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: `PUT მოთხოვნისთვის სავალდებულო ველებია: ${missingFields.join(', ')}`
        });
      }

      const updated = await Model.findByIdAndUpdate(
        req.params.id,
        body,
        { returnDocument: 'after', runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`
        });
      }

      res.status(200).json({
        success: true,
        message: `${resourceName} წარმატებით განახლდა`,
        data: updated
      });
    } catch (error) {
      handleDbError(res, error, `${resourceName}: განახლების შეცდომა`);
    }
  });

  // PATCH partial update by ID
  router.patch('/:id', async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(
        req.params.id,
        { $set: req.body || {} },
        { returnDocument: 'after', runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`
        });
      }

      res.status(200).json({
        success: true,
        message: `${resourceName} ნაწილობრივ განახლდა`,
        data: updated
      });
    } catch (error) {
      handleDbError(res, error, `${resourceName}: განახლების შეცდომა`);
    }
  });

  // DELETE record by ID
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `${resourceName} ვერ მოიძებნა`
        });
      }

      res.status(200).json({
        success: true,
        message: `${resourceName} წარმატებით წაიშალა ბაზიდან`,
        data: deleted
      });
    } catch (error) {
      handleDbError(res, error, `${resourceName}: წაშლის შეცდომა`);
    }
  });

  return router;
}

module.exports = { createCrudRouter, handleDbError };
