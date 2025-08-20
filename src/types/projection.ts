export interface Projection {
  id: string;
  title: string;
  description: string;
  genre: string;
  duration: number;
  director: string;
  actors: string[];
  releaseDate: string;
  projectionTimes: string[];
  ticketPrice: number;
  trailerUrl: string;
  posterUrl: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  projectionId: string;
}
