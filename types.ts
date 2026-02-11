export interface Service {
  id: number;
  title: string;
  price: string;
  duration: string;
  description: string;
}

export interface Barber {
  id: number;
  name: string;
  role: string;
  image: string;
}

export enum Tab {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  GALLERY = 'GALLERY',
  BOOKING = 'BOOKING',
}
