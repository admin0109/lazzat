export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  category: string;
  image: string;
  isFeatured?: boolean;
  tags?: string[];
}

export interface Chef {
  id: string;
  name: string;
  position: string;
  experience: string;
  image: string;
  description: string;
  specialty: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Reservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
}
