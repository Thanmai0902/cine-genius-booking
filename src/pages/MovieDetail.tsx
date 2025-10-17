import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Clock, Calendar, Play, Sparkles } from "lucide-react";
import { format } from "date-fns";
import type { Movie, Screening } from "@/types/database";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: movie, isLoading } = useQuery<Movie>({
    queryKey: ['movie', id],
    queryFn: async () => {
      const { data, error } = await supabase
        // @ts-ignore - Database types will sync after migration
        .from('movies')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data as Movie;
    },
  });

  const { data: screenings } = useQuery<Screening[]>({
    queryKey: ['screenings', id],
    queryFn: async () => {
      const { data, error } = await supabase
        // @ts-ignore - Database types will sync after migration
        .from('screenings')
        .select('*, theatres(*)')
        .eq('movie_id', id)
        .gte('show_date', new Date().toISOString().split('T')[0])
        .order('show_date', { ascending: true })
        .order('show_time', { ascending: true })
        .limit(10);
      if (error) throw error;
      return data as Screening[];
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24">
          <div className="animate-pulse space-y-8">
            <div className="h-96 bg-muted rounded-lg" />
            <div className="h-32 bg-muted rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Movie Not Found</h1>
          <Button onClick={() => navigate('/movies')}>Back to Movies</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section with Backdrop */}
      <div className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url(${movie.poster_url || 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1470'})`
          }}
        />
      </div>

      {/* Movie Info */}
      <div className="container mx-auto px-4 -mt-32 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Poster */}
          <div className="md:col-span-1">
            <img
              src={movie.poster_url || 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1470'}
              alt={movie.title}
              className="w-full rounded-xl shadow-crimson border border-border/50"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-5xl font-bold">{movie.title}</h1>
                {movie.rating && (
                  <Badge className="bg-accent text-accent-foreground text-lg px-4 py-2">
                    {movie.rating}
                  </Badge>
                )}
              </div>
              
              <div className="flex flex-wrap gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{movie.duration} min</span>
                </div>
                {movie.release_date && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{format(new Date(movie.release_date), 'MMM d, yyyy')}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genre?.map((g: string) => (
                  <Badge key={g} variant="secondary">{g}</Badge>
                ))}
              </div>
            </div>

            {/* Synopsis */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Synopsis</h2>
              <p className="text-foreground/80 leading-relaxed">
                {movie.synopsis || "Experience this cinematic masterpiece in theaters now."}
              </p>
            </div>

            {/* AI Synopsis */}
            {movie.ai_synopsis && (
              <div className="bg-gradient-card p-6 rounded-xl border border-accent/30">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h3 className="text-xl font-bold">AI Insight</h3>
                </div>
                <p className="text-foreground/90 italic">
                  {movie.ai_synopsis}
                </p>
              </div>
            )}

            {/* Cast & Crew */}
            {(movie.director || movie.cast) && (
              <div className="space-y-3">
                {movie.director && (
                  <div>
                    <span className="text-muted-foreground">Director: </span>
                    <span className="font-semibold">{movie.director}</span>
                  </div>
                )}
                {movie.cast && movie.cast.length > 0 && (
                  <div>
                    <span className="text-muted-foreground">Cast: </span>
                    <span className="font-semibold">{movie.cast.join(", ")}</span>
                  </div>
                )}
              </div>
            )}

            {/* Showtimes */}
            <div className="space-y-4 pt-6">
              <h2 className="text-2xl font-bold">Book Tickets</h2>
              {screenings && screenings.length > 0 ? (
                <div className="space-y-4">
                  {screenings.map((screening) => (
                    <div key={screening.id} className="bg-card p-4 rounded-lg border border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{screening.theatres?.name}</h3>
                          <p className="text-sm text-muted-foreground">{screening.theatres?.location}</p>
                          <p className="text-sm mt-2">
                            {format(new Date(screening.show_date), 'EEE, MMM d')} at {screening.show_time}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary mb-2">
                            ${Number(screening.price).toFixed(2)}
                          </p>
                          <Button 
                            onClick={() => navigate(`/booking/${screening.id}`)}
                            className="bg-gradient-primary hover:shadow-crimson transition-all"
                            disabled={screening.available_seats === 0}
                          >
                            {screening.available_seats > 0 ? 'Select Seats' : 'Sold Out'}
                          </Button>
                          <p className="text-xs text-muted-foreground mt-1">
                            {screening.available_seats} seats left
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No showtimes available yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
