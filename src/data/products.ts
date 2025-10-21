import { Product } from '../types';

export const products: Product[] = [
  // Pure Milk Products
  {
    id: 'pure-milk-500ml',
    name: 'Lavs Pure Village Milk',
    description: 'Direct from cow farmers to your door. No mix, no water - 100% pure milk.',
    category: 'pure-milk',
    price: 29,
    size: '500ml',
    image: 'https://images.pexels.com/photos/416737/pexels-photo-416737.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 50,
    features: ['100% Pure', 'No Water Added', 'Fresh from Farm', 'Rich in Nutrients']
  },
  {
    id: 'pure-milk-1000ml',
    name: 'Lavs Pure Village Milk',
    description: 'Premium quality pure milk in 1-litre pack. Perfect for families.',
    category: 'pure-milk',
    price: 59,
    size: '1000ml',
    image: 'https://images.pexels.com/photos/416737/pexels-photo-416737.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 30,
    features: ['100% Pure', 'Family Pack', 'Farm Fresh', 'Premium Quality']
  },

  // Badham (Almond) Milk Products
  {
    id: 'badham-milk-200ml',
    name: 'Badham Almond Milk',
    description: 'Rich and creamy almond milk made with finest almonds.',
    category: 'badham-milk',
    price: 25,
    size: '200ml',
    image: 'https://images.pexels.com/photos/1446318/pexels-photo-1446318.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 40,
    features: ['Rich Almonds', 'Creamy Texture', 'Natural Sweetness', 'Protein Rich']
  },
  {
    id: 'badham-milk-300ml',
    name: 'Badham Almond Milk',
    description: 'Premium almond milk with rich taste and smooth texture.',
    category: 'badham-milk',
    price: 30,
    size: '300ml',
    image: 'https://images.pexels.com/photos/1446318/pexels-photo-1446318.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 35,
    features: ['Premium Quality', 'Smooth Texture', 'Rich Taste', 'Healthy Choice']
  },
  {
    id: 'badham-milk-500ml',
    name: 'Badham Almond Milk',
    description: 'Large pack of our signature almond milk for the whole family.',
    category: 'badham-milk',
    price: 40,
    size: '500ml',
    image: 'https://images.pexels.com/photos/1446318/pexels-photo-1446318.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 25,
    features: ['Family Size', 'Rich Almonds', 'Premium Quality', 'Value Pack']
  },

  // Flavored Shakes
  {
    id: 'kumkum-shake',
    name: 'Kumkum Flower Shake',
    description: 'Unique and refreshing shake with traditional kumkum flower flavor.',
    category: 'flavored-shake',
    price: 35,
    size: '300ml',
    image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 20,
    features: ['Traditional Flavor', 'Refreshing', 'Natural Ingredients', 'Unique Taste']
  },
  {
    id: 'jeedi-pappu-shake',
    name: 'Jeedi Pappu Shake',
    description: 'Nutritious and delicious shake made with jeedi pappu (cashews).',
    category: 'flavored-shake',
    price: 38,
    size: '300ml',
    image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 18,
    features: ['Cashew Rich', 'Nutritious', 'Creamy', 'Premium Taste']
  },

  // Dry Fruits Shake
  {
    id: 'mixed-dryfruits-shake',
    name: 'Mixed Dry Fruits Shake',
    description: 'Rich blend of almonds, cashews, pistachios, and dates in creamy milk.',
    category: 'dry-fruits-shake',
    price: 45,
    size: '400ml',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 22,
    features: ['7 Dry Fruits', 'Rich & Creamy', 'High Protein', 'Energy Booster']
  },
  {
    id: 'premium-badham-shake',
    name: 'Premium Badham Mixed Shake',
    description: 'Our signature shake with badham, dry fruits, and special flavors.',
    category: 'dry-fruits-shake',
    price: 50,
    size: '400ml',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    quantity: 15,
    features: ['Premium Recipe', 'Badham Special', 'Mixed Dry Fruits', 'Signature Taste']
  }
];