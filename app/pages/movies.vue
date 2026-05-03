<template>
  <div class="container">
    <header class="header-nav">
      <NuxtLink to="/" class="nav-link">← Main Menu</NuxtLink>
      <h1>Movie Library</h1>
      <div style="width: 120px;"></div> 
    </header>
    
    <div v-if="pending">Loading movies...</div>
    <div v-else-if="error">Error loading movies.</div>
    
    <table v-else id="movieTable">
      <thead>
        <tr>
          <th>IMDb ID</th>
          <th>Title</th>
          <th>Genres</th>
          <th>Release Date</th>
          <th>Budget</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="movie in movies" :key="movie.movieId">
          <td><span class="imdb-tag">{{ movie.imdbId }}</span></td>
          <td>
            <NuxtLink :to="`/movie-detail/${movie.movieId}`" class="movie-link">
              {{ movie.title }}
            </NuxtLink>
          </td>
          <td>
            <span v-for="genre in parseGenres(movie.genres)" 
                  :key="genre.id" 
                  class="genre-pill">
              {{ genre.name }}
            </span>
          </td>
          <td>{{ movie.releaseDate || '—' }}</td>
          <td>{{ formatBudget(movie.budget) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button :disabled="page === 1" @click="page--">Previous</button>
      <span id="currentPage">Page {{ page }}</span>
      <button @click="page++">Next</button>
    </div>
  </div>
</template>
<script setup>
const page = ref(1)

// useFetch reactively re-calls when 'page' changes
const { data: movies, pending, error } = await useFetch('/api/movies', {
  query: { page }
})

const formatBudget = (budget) => {
  return budget ? `$${parseInt(budget).toLocaleString()}` : '—'
}

const parseGenres = (genresJson) => {
  try {
    return JSON.parse(genresJson)
  } catch (e) {
    return []
  }
}
</script>

<style scoped>

.container {
  /* Use the imported font, falling back to system sans-serif */
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  max-width: 1100px;
  margin: 40px auto;
  background-color: #ffffff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.header-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 16px;
}

.header-nav h1 {
  margin: 0;
  font-size: 1.875rem;
  font-weight: 700;
  color: #0f172a;
  flex-grow: 1;
  text-align: center;
  letter-spacing: -0.025em;
}

.nav-link {
  text-decoration: none;
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 500;
  width: 120px;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #2563eb;
}

.input-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
  padding: 24px;
  background-color: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  align-items: center;
  justify-content: center;
}

label {
  font-weight: 600;
  font-size: 0.875rem;
  color: #475569;
}

input[type="number"], select {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  background-color: white;
  transition: border-color 0.2s;
}

input:focus, select:focus {
  border-color: #2563eb;
  ring: 2px solid #dbeafe;
}

button {
  padding: 10px 24px;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

button:hover:not(:disabled) {
  background-color: #1d4ed8;
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
}

button:active:not(:disabled) {
  transform: translateY(0);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 20px;
}

th, td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid #f1f5f9;
}

th {
  background-color: #f8fafc;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

/* Rounded corners for the table header */
th:first-child { border-top-left-radius: 8px; }
th:last-child { border-top-right-radius: 8px; }

.imdb-tag {
  font-family: 'SFMono-Regular', Consolas, "Liberation Mono", Menlo, monospace;
  background: #f1f5f9;
  padding: 4px 8px;
  border-radius: 6px;
  color: #475569;
  font-size: 0.85rem;
}

.genre-pill {
  display: inline-block;
  background: #eff6ff;
  color: #2563eb;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  margin: 2px;
  font-weight: 600;
  border: 1px solid #dbeafe;
}

.pagination {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

#currentPage {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.95rem;
}

.movie-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.movie-link:hover {
  color: #1d4ed8;
  text-decoration: underline;
}

/* Zebra striping for rows */
tbody tr:hover {
  background-color: #fcfdfe;
}

/* 1. Reset the previous child selectors to ensure a clean slate */
td:nth-child(2) {
  width: auto; /* Remove the 100% width we added earlier */
  min-width: 150px;
}

/* 2. Style the Genres column to allow growth but prevent awkward wrapping */
td:nth-child(3) {
  min-width: 250px; /* Give genres a healthy minimum floor */
  white-space: normal; /* Allow wrapping only if the screen is very small */
}

/* 3. Keep these columns from wrapping at all costs */
td:nth-child(1), /* IMDb ID */
td:nth-child(4), /* Release Date */
td:nth-child(5)  /* Budget */ {
  white-space: nowrap;
  width: 1%; /* Force these columns to shrink to their content size */
}

/* 4. Ensure the table uses the full container width */
table {
  width: 100%;
  table-layout: auto;
  border-collapse: separate;
  border-spacing: 0;
}

/* 5. Make the genre pills stay on one line if possible */
.genre-pill {
  display: inline-block;
  white-space: nowrap; /* Keep individual genre names like "Science Fiction" together */
  background: #eff6ff;
  color: #2563eb;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  margin: 2px;
  font-weight: 600;
  border: 1px solid #dbeafe;
}
</style>