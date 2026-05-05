import RecordRepository from '../repositories/record.repository.js';

class DashboardService {
  async getSummary() {
    const repo = RecordRepository.default || RecordRepository;
    const data = await repo.findAll();

    const totals = data.reduce((acc, curr) => {
      if (curr.type === 'INCOME') acc.income += curr.amount;
      else acc.expense += curr.amount;
      return acc;
    }, { income: 0, expense: 0 });

    return {
      totalIncome: totals.income,
      totalExpenses: totals.expense,
      netBalance: totals.income - totals.expense
    };
  }

  async getCategoryTotals() {
    const repo = RecordRepository.default || RecordRepository;
    const data = await repo.findAll();

    const categories = data.reduce((acc, curr) => {
      const key = `${curr.category}|${curr.type}`;
      if (!acc[key]) {
        acc[key] = { category: curr.category, type: curr.type, total: 0 };
      }
      acc[key].total += Number(curr.amount);
      return acc;
    }, {});

    return Object.values(categories);
  }

  async getRecentActivity(limit = 10) {
    const repo = RecordRepository.default || RecordRepository;
    const records = await repo.findAll();
    return records.slice(0, limit);
  }

  async getTrends(period = 'monthly') {
    const repo = RecordRepository.default || RecordRepository;
    const data = await repo.findAll();
    // Sort ascending for trends
    const sortedData = [...data].sort((a, b) => a.date.localeCompare(b.date));

    const trends = sortedData.reduce((acc, curr) => {
      const d = new Date(curr.date);
      let key;
      if (period === 'weekly') {
        const week = Math.ceil((d.getDate() + 6) / 7);
        key = `${d.getFullYear()}-W${week}`;
      } else {
        key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      }

      if (!acc[key]) {
        acc[key] = { period: key, income: 0, expense: 0 };
      }
      if (curr.type === 'INCOME') acc[key].income += Number(curr.amount);
      else acc[key].expense += Number(curr.amount);
      return acc;
    }, {});

    return Object.values(trends).slice(-12);
  }
}

export default new DashboardService();
