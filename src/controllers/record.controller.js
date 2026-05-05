import recordService from '../services/record.service.js';

export const getAllRecords = async (req, res, next) => {
  try {
    const filters = {
      type: req.query.type,
      category: req.query.category,
      startDate: req.query.startDate,
      endDate: req.query.endDate,
      search: req.query.search
    };
    const service = recordService.default || recordService;
    const records = await service.getAllRecords(filters);
    res.json(records);
  } catch (error) {
    next(error);
  }
};

export const getRecordById = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    const record = await service.getRecordById(req.params.id);
    res.json(record);
  } catch (error) {
    if (error.message === 'Record not found') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

export const createRecord = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    const record = await service.createRecord(req.user.id, req.body);
    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
};

export const updateRecord = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    const record = await service.updateRecord(req.params.id, req.body);
    res.json(record);
  } catch (error) {
    if (error.message === 'Record not found') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

export const deleteRecord = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    await service.deleteRecord(req.params.id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Record not found') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

export const getDeletedRecords = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    const records = await service.getDeletedRecords();
    res.json(records);
  } catch (error) {
    next(error);
  }
};

export const restoreRecord = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    const record = await service.restoreRecord(req.params.id);
    res.json(record);
  } catch (error) {
    if (error.message === 'Record not found in trash') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

export const permanentlyDeleteRecord = async (req, res, next) => {
  try {
    const service = recordService.default || recordService;
    await service.permanentlyDeleteRecord(req.params.id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Record not found in trash') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};
