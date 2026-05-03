<template>
  <div class="container">
    <div class="nav-header">
      <!-- In Nuxt, we can use the router to go back cleanly -->
      <button class="back-button" @click="$router.back()">← Back to Results</button>
    </div>
    
    <div v-if="pending">
      <h2>Loading...</h2>
    </div>

    <div v-else-if="error">
      <h2>{{ error.statusCode === 404 ? 'Movie not found.' : 'Error loading movie details.' }}</h2>
    </div>

    <div v-else-if="movie">
      <div class="movie-layout">
        <img v-if="movie.poster" 
             :src="movie.poster" 
             :alt="movie.title" 
             class="poster">
        
        <div class="details">
          <h1>{{ movie.title }}</h1>
          <p><strong>IMDb ID:</strong> {{ movie.imdbId }}</p>
          <p><strong>Description:</strong> {{ movie.overview || 'No description available.' }}</p>
          <p><strong>Release Date:</strong> {{ movie.releaseDate || 'N/A' }}</p>
          <p><strong>Runtime:</strong> {{ movie.runtime ? `${movie.runtime} minutes` : 'N/A' }}</p>
          <p><strong>Genres:</strong> {{ parseGenres(movie.genres) }}</p>
        </div>
      </div>
      
      <hr class="divider">
      
      <div v-if="movie.averageRating">
        <p><strong>Average Rating (Local):</strong> {{ movie.averageRating.toFixed(2) }}</p>
      </div>

      <h3>Ratings:</h3>
      <div v-if="movie.ratings && movie.ratings.length > 0">
        <p v-for="(rating, index) in movie.ratings" :key="index" class="rating">
          <strong>Source:</strong> {{ rating.source }}, <strong>Value:</strong> {{ rating.value }}
        </p>
      </div>
      <p v-else>No ratings available.</p>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const movieId = route.params.id

// Fetch data from our new dynamic API
const { data: movie, pending, error } = await useFetch(`/api/movie-detail/${movieId}`)

const parseGenres = (genresJson) => {
  try {
    const genres = JSON.parse(genresJson)
    return Array.isArray(genres) ? genres.map(g => g.name).join(', ') : genresJson
  } catch (e) {
    return genresJson || 'N/A'
  }
}
</script>

<style scoped>
.container {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 1000px;
  margin: 40px auto;
  font-family: sans-serif;
}

.nav-header {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}

.back-button {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color 0.2s;
}

.back-button:hover {
  background-color: #1d4ed8;
}

.movie-layout {
  display: flex; 
  gap: 20px; 
  align-items: flex-start;
}

.poster {
  border-radius: 8px; 
  box-shadow: 0 4px 8px rgba(0,0,0,0.2); 
  max-width: 200px;
}

.details h1 {
  margin-top: 0;
  color: #333;
}

.divider {
  margin: 20px 0; 
  border: 0; 
  border-top: 1px solid #eee;
}

.rating {
  margin-bottom: 5px;
  font-style: italic;
}

/* Responsive adjustment */
@media (max-width: 600px) {
  .movie-layout {
    flex-direction: column;
    align-items: center;
  }
}
</style>