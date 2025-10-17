import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface MovieCardProps {
  id: string;
  title: string;
  posterUrl: string;
  genre: string[];
  duration: number;
  aiHook?: string;
  rating?: string;
}

const MovieCard = ({ id, title, posterUrl, genre, duration, aiHook, rating }: MovieCardProps) => {
  return (
    <Link to={`/movie/${id}`}>
      <Card className="group relative overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-crimson cursor-pointer">
        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {rating && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground font-semibold">
              {rating}
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-2">
          <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{duration} min</span>
            {genre.length > 0 && (
              <>
                <span>•</span>
                <span className="line-clamp-1">{genre.slice(0, 2).join(", ")}</span>
              </>
            )}
          </div>
          {aiHook && (
            <p className="text-sm text-foreground/80 line-clamp-2 italic">
              "{aiHook}"
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
};

export default MovieCard;
