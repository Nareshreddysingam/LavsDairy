import { Review } from '../types';

export const reviews: Review[] = [
  {
    id: 'review-1',
    userId: 'user-1',
    userName: 'Poorna Chandra',
    productId: 'pure-milk-500ml',
    rating: 5,
    comment: 'Absolutely fantastic! The milk is so pure and fresh. You can taste the difference immediately. Best dairy in the area!',
    createdAt: new Date('2024-12-10')
  },
  {
    id: 'review-2',
    userId: 'user-2',
    userName: 'Kanishka Reddy',
    productId: 'badham-milk-300ml',
    rating: 5,
    comment: 'The badham milk is incredibly rich and creamy. Perfect for my morning routine. Highly recommend!',
    createdAt: new Date('2024-12-08')
  },
  {
    id: 'review-3',
    userId: 'user-3',
    userName: 'Bargav Darba',
    productId: 'mixed-dryfruits-shake',
    rating: 5,
    comment: 'Amazing shake! The blend of dry fruits is perfect. Great taste and very nutritious. Will order again!',
    createdAt: new Date('2024-12-05')
  },
  {
    id: 'review-4',
    userId: 'user-4',
    userName: 'Tharun Kumar Kollu',
    productId: 'pure-milk-1000ml',
    rating: 5,
    comment: 'Best quality milk I have ever had. Pure, fresh, and reasonably priced. Excellent service too!',
    createdAt: new Date('2024-12-03')
  },
  {
    id: 'review-5',
    userId: 'user-5',
    userName: 'Sai Prasanna K',
    productId: 'kumkum-shake',
    rating: 5,
    comment: 'Unique and delicious! The kumkum flower shake is something special. Love the traditional touch!',
    createdAt: new Date('2024-12-01')
  }
];