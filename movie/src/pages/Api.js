import React from 'react';
import { useNavigate } from 'react-router';

const sampleMovies = [
  {
    id: 1,
    title: 'Hoshiar Singh',
    year: 2025,
    genres: ['Drama'],
    summary: '...',
    rating: 6.2,
    cover: 'https://yts.mx/assets/images/movies/hoshiar_singh_2025/medium-cover.jpg',
  },
  {
    id: 2,
    title: 'Livestream',
    year: 2025,
    genres: ['Horror', 'Thriller'],
    summary: '...',
    rating: 3.1,
    cover: 'https://yts.mx/assets/images/movies/livestream_2025/medium-cover.jpg',
  },
  {
    id: 3,
    title: 'In the Lost Lands',
    year: 2025,
    genres: ['Action', 'Adventure', 'Fantasy'],
    summary: '...',
    rating: 4.7,
    cover: 'https://yts.mx/assets/images/movies/in_the_lost_lands_2025/medium-cover.jpg',
  },
  {
    id: 4,
    title: 'Bring It All Back Home',
    year: 2025,
    genres: ['Comedy', 'Crime', 'Drama'],
    summary: '...',
    rating: 5.7,
    cover: 'https://yts.mx/assets/images/movies/bring_it_all_back_home_2025/medium-cover.jpg',
  },
];

function Api() {
  const navigate = useNavigate();

  return (
    <section className="movie_section">
      <div className="movie_grid">
        {sampleMovies.map((movie) => (
          <article
            className="movie_card"
            key={movie.id}
            onClick={() => navigate('/movie_detail', { state: { movie } })}
          >
            <div className="poster_box">
              <img src={movie.cover} alt={movie.title} />
            </div>
            <div className="info_box">
              <h2 className="movie_title">{movie.title}</h2>
              <p className="movie_year">{movie.year}</p>
              <p className="movie_genres">{movie.genres.join('')}</p>
              <p className="movie_summary">{movie.summary}</p>
              <p className="movie_rating">🏆 {movie.rating.toFixed(1)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Api;