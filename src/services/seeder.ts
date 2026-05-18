import { dbService } from './db';
import { MOCK_BUSINESSES } from '../lib/mockData';

export async function seedDatabase(userUid: string) {
  if (!userUid) return;
  
  const existing = await dbService.list('businesses');
  if (existing.length === 0) {
    console.log("Seeding database with mock data for user:", userUid);
    for (const biz of MOCK_BUSINESSES) {
      // Create business
      const { id: _, ...data } = biz;
      // Overwrite ownerId to match current authenticatd user so rules allow it
      const seededBiz = { ...data, ownerId: userUid };
      const bizId = await dbService.create('businesses', seededBiz);
      
      // Add some sample services for each business
      const services = [
        { name: 'Standard Service', price: 250, duration: 30, businessId: bizId, description: 'Basic professional service' },
        { name: 'Premium Package', price: 450, duration: 60, businessId: bizId, description: 'Complete advanced treatment' },
      ];
      
      for (const service of services) {
        await dbService.create(`businesses/${bizId}/services`, service);
      }
    }
    console.log("Seeding complete.");
  }
}
