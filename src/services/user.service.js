import userRepository from '../repositories/user.repository.js';

class UserService {
  async getAllUsers() {
    const repo = userRepository.default || userRepository;
    return await repo.findAll();
  }

  async getUserById(id) {
    const repo = userRepository.default || userRepository;
    const user = await repo.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async createUser(userData) {
    const repo = userRepository.default || userRepository;
    const existing = await repo.findByUsername(userData.username);
    if (existing) {
      throw new Error('Username already exists');
    }
    return await repo.create(userData);
  }

  async updateUserStatus(id, status) {
    const repo = userRepository.default || userRepository;
    const user = await repo.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return await repo.updateStatus(id, status);
  }
}

export default new UserService();
