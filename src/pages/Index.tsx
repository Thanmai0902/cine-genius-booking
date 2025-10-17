import Navbar from "@/components/Navbar";
import MovieCard from "@/components/MovieCard";
import { Button } from "@/components/ui/button";
import { Play, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Movie } from "@/types/database";

const Index = () => {
  const { data: movies } = useQuery<Movie[]>({
    queryKey: ['featured-movies'],
    queryFn: async () => {
      const { data, error } = await supabase
        // @ts-ignore - Database types will sync after migration
        .from('movies')
        .select('*')
        .limit(6);
      if (error) throw error;
      return data as Movie[];
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070')`
          }}
        />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Experience Cinema
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Like Never Before
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            AI-powered recommendations. Real-time booking. Seamless experience.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/movies">
              <Button size="lg" className="bg-gradient-primary hover:shadow-crimson transition-all duration-300 text-lg px-8 py-6">
                <Play className="mr-2 w-5 h-5" />
                Browse Movies
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 text-lg px-8 py-6">
                Sign Up Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-accent" />
            <h2 className="text-4xl font-bold">Trending Now</h2>
          </div>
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
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose CineBook?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-gradient-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-gold">
              <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                <Play className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Recommendations</h3>
              <p className="text-muted-foreground">
                Personalized movie suggestions powered by advanced AI, tailored to your taste.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-gradient-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-crimson">
              <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Real-Time Booking</h3>
              <p className="text-muted-foreground">
                See seat availability update instantly. Never miss out on the perfect spot.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-gradient-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-gold">
              <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                <Play className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Seamless Experience</h3>
              <p className="text-muted-foreground">
                From discovery to booking in minutes. Enjoy the smoothest cinema experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
