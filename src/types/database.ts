export interface Movie {
  id: string;
  title: string;
  synopsis: string | null;
  ai_synopsis: string | null;
  genre: string[] | null;
  duration: number | null;
  poster_url: string | null;
  trailer_url: string | null;
  cast: string[] | null;
  director: string | null;
  release_date: string | null;
  rating: string | null;
  created_at: string;
}

export interface Theatre {
  id: string;
  name: string;
  location: string;
  city: string;
  created_at: string;
}

export interface Screening {
  id: string;
  movie_id: string;
  theatre_id: string;
  show_date: string;
  show_time: string;
  total_seats: number;
  available_seats: number;
  price: number;
  created_at: string;
  theatres?: Theatre;
}

export interface Seat {
  id: string;
  screening_id: string;
  seat_number: string;
  row_number: string;
  seat_type: string;
  is_available: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  screening_id: string;
  seat_ids: string[];
  total_amount: number;
  booking_status: string;
  payment_status: string;
  booking_reference: string;
  created_at: string;
}

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  watch_history: any;
  preferences: any;
  created_at: string;
  updated_at: string;
}
