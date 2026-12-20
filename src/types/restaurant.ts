export interface RestaurantLocation {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  hours: string;
  orderUrl: string | null;
  mapUrl: string;
  badge: string;
  description: string;
  isOpenNow: boolean;
  notes?: string;
}

export type MenuCategory = 
  | 'all'
  | 'wraps'
  | 'arabi'
  | 'bowls'
  | 'platters'
  | 'sides'
  | 'desserts'
  | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  arabicName?: string;
  category: MenuCategory;
  price: number;
  description: string;
  image?: string;
  isPopular?: boolean;
  isHalal: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isVegan?: boolean;
  calories?: string;
  portionNotes?: string;
  ingredients?: string[];
  options?: string[];
}
