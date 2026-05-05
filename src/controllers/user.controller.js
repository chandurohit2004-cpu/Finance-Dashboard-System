import userService from '../services/user.service.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const service = userService.default || userService;
    const users = await service.getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const service = userService.default || userService;
    const user = await service.getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const service = userService.default || userService;
    const user = await service.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    if (error.message === 'Username already exists') {
      return res.status(409).json({ error: error.message });
    }
    next(error);
  }
};

export const updateUserStatus = async (req, res, next) => {
  try {
    const service = userService.default || userService;
    const user = await service.updateUserStatus(req.params.id, req.body.status);
    res.json(user);
  } catch (error) {
    if (error.message === 'User not found') {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};
