import dashboardService from '../services/dashboard.service.js';

export const getSummary = async (req, res, next) => {
  try {
    const service = dashboardService.default || dashboardService;
    const summary = await service.getSummary();
    res.json(summary);
  } catch (error) {
    next(error);
  }
};

export const getCategoryTotals = async (req, res, next) => {
  try {
    const service = dashboardService.default || dashboardService;
    const totals = await service.getCategoryTotals();
    res.json(totals);
  } catch (error) {
    next(error);
  }
};

export const getRecentActivity = async (req, res, next) => {
  try {
    const service = dashboardService.default || dashboardService;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 5;
    const activity = await service.getRecentActivity(limit);
    res.json(activity);
  } catch (error) {
    next(error);
  }
};

export const getTrends = async (req, res, next) => {
  try {
    const service = dashboardService.default || dashboardService;
    const period = req.query.period || 'monthly';
    const trends = await service.getTrends(period);
    res.json(trends);
  } catch (error) {
    next(error);
  }
};
