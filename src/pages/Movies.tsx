import Navbar from "@/components/Navbar";
import MovieCard from "@/components/MovieCard";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Film } from "lucide-react";
import type { Movie } from "@/types/database";

const Movies = () => {
  const { data: movies, isLoading } = useQuery<Movie[]>({
    queryKey: ['all-movies'],
    queryFn: async () => {
      const { data, error } = await supabase
        // @ts-ignore - Database types will sync after migration
        .from('movies')
        .select('*')
        .order('release_date', { ascending: false });
      if (error) throw error;
      return data as Movie[];
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="flex items-center gap-3 mb-12">
          <Film className="w-8 h-8 text-primary" />
          <h1 className="text-4xl font-bold">All Movies</h1>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies?.map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                posterUrl={movie.poster_url || 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1470'}
                genre={movie.genre || []}
                duration={movie.duration || 120}
                rating={movie.rating}
              />
            ))}
            {(!movies || movies.length === 0) && (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No movies available yet. Check back soon!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;
