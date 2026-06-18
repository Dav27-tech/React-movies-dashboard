import MovieCard from "./MovieCard";

export default function MovieCarousel({ movies }) {
  return (
    <div>
      {movies.map((movie) => (
        <MovieCard key={movie.show.id} movie={movie} />
      ))}
    </div>
  );
}
