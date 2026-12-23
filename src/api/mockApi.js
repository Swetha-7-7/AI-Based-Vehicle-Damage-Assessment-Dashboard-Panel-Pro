import { getMockInspections, detectDamage } from '../utils/helpers';
import demoUsers from '../data/users';

// Replace these methods with fetch calls when a backend is available.
const delay = (value, ms = 350) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const mockApi = {
  signIn: async (email, password) => {
    await delay(null);
    const user = demoUsers.find((entry) => entry.email === email && entry.password === password);
    if (!user) throw new Error('Invalid demo credentials');
    return { name: user.name, email: user.email, role: user.role };
  },
  listInspections: () => delay(getMockInspections()),
  analyzeImage: (file) => delay(detectDamage(file), 1100),
  createInspection: (values, existing) => {
    const next = Math.max(1000, ...existing.map((i) => Number(i.id.replace('INS-', '')) || 0)) + 1;
    return delay({ ...values, id: 'INS-' + next }, 300);
  },
};

