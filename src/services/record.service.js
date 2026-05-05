import recordRepository from '../repositories/record.repository.js';

class RecordService {
  async getAllRecords(filters) {
    const repo = recordRepository.default || recordRepository;
    return await repo.findAll(filters);
  }

  async getRecordById(id) {
    const repo = recordRepository.default || recordRepository;
    const record = await repo.findById(id);
    if (!record) {
      throw new Error('Record not found');
    }
    return record;
  }

  async createRecord(userId, recordData) {
    const repo = recordRepository.default || recordRepository;
    return await repo.create({
      ...recordData,
      user_id: userId
    });
  }

  async updateRecord(id, updates) {
    const repo = recordRepository.default || recordRepository;
    return await repo.update(id, updates);
  }

  async deleteRecord(id) {
    const repo = recordRepository.default || recordRepository;
    return await repo.softDelete(id);
  }

  async getDeletedRecords() {
    const repo = recordRepository.default || recordRepository;
    return await repo.findAllDeleted();
  }

  async restoreRecord(id) {
    const deleted = await recordRepository.findDeletedById(id);
    if (!deleted) {
      throw new Error('Record not found in trash');
    }
    return await recordRepository.restore(id);
  }

  async permanentlyDeleteRecord(id) {
    const deleted = await recordRepository.findDeletedById(id);
    if (!deleted) {
      throw new Error('Record not found in trash');
    }
    return await recordRepository.hardDelete(id);
  }
}

export default new RecordService();
