<template>
  <div class="container">
    <header class="header-nav">
      <NuxtLink to="/" class="nav-link">← Main Menu</NuxtLink>
      <h1>Movies by Year</h1>
      <div style="width: 120px;"></div>
    </header>

    <div class="input-controls">
      <label for="yearInput">Enter Year:</label>
      <input 
        v-model="yearInput" 
        type="number" 
        id="yearInput" 
        placeholder="e.g., 1995"
        @keyup.enter="fetchMovies(1)"
      >
      
      <label for="sortOrder">Sort Order:</label>
      <select v-model="sortOrder" id="sortOrder">
        <option value="asc">Ascending (Oldest First)</option>
        <option value="desc">Descending (Newest First)</option>
      </select>
      
      <button class="btn-primary" @click="fetchMovies(1)">Load Movies</button>
      <button class="btn-secondary" @click="clearFilters">Clear Filters</button>
    </div>

    <table id="movieTable">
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
        <!-- Loading State -->
        <tr v-if="isLoading">
          <td colspan="5" style="text-align:center; padding: 40px;">Loading movies...</td>
        </tr>
        
        <!-- Empty/Initial State -->
        <tr v-else-if="movies.length === 0">
          <td colspan="5" style="text-align:center; color: #64748b; padding: 40px;">
            {{ hasLoadedOnce ? 'No movies found for this year.' : 'Please enter a year and click "Load Movies".' }}
          </td>
        </tr>

        <!-- Data Rows -->
        <tr v-for="movie in movies" :key="movie.imdbId">
          <td><span class="imdb-tag">{{ movie.imdbId }}</span></td>
          <td>
            <NuxtLink :to="`/movie-detail/${movie.movieId || movie.imdbId}`" class="movie-link">
              {{ movie.title }}
            </NuxtLink>
          </td>
          <td>
            <span v-for="genre in parseGenres(movie.genres)" :key="genre.id" class="genre-pill">
              {{ genre.name }}
            </span>
          </td>
          <td>{{ movie.releaseDate }}</td>
          <td>{{ movie.budget }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <div v-if="movies.length > 0" class="pagination">
      <button :disabled="currentPage === 1" @click="fetchMovies(currentPage - 1)">Previous</button>
      <span id="currentPage">Page {{ currentPage }}</span>
      <button @click="fetchMovies(currentPage + 1)">Next</button>
    </div>
  </div>
</template>

<script setup>
// 1. Use 'useState' to make these variables persist across page changes
const yearInput = useState('year-search-input', () => '')
const sortOrder = useState('year-search-sort', () => 'asc')
const currentPage = useState('year-search-page', () => 1)
const movies = useState('year-search-results', () => [])
const hasLoadedOnce = useState('year-search-loaded', () => false)

// isLoading can remain a local ref since we don't need to "save" the loading state
const isLoading = ref(false)

// 2. Fetch movies function
async function fetchMovies(page = 1) {
  if (!yearInput.value) {
    alert('Please enter a year.')
    return
  }

  isLoading.value = true
  currentPage.value = page

  try {
    const data = await $fetch(`/api/year/${yearInput.value}`, {
      query: {
        page: currentPage.value,
        sort: sortOrder.value
      }
    })
    
    movies.value = data
    hasLoadedOnce.value = true
  } catch (error) {
    console.error('Error fetching movies:', error)
    movies.value = []
  } finally {
    isLoading.value = false
  }
}

// 3. Optional: Auto-load if returning to the page with existing data
onMounted(() => {
  // If we already have movies in our global state, we don't need to do anything.
  // The template will automatically render the 'movies.value' we saved.
})

const parseGenres = (genreString) => {
  try {
    return JSON.parse(genreString)
  } catch (e) {
    return []
  }
}

// 3. Clear all search filters and results
function clearFilters() {
  yearInput.value = ''
  sortOrder.value = 'asc'
  currentPage.value = 1
  movies.value = []
  hasLoadedOnce.value = false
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

.button-group {
  display: flex;
  gap: 8px;
}

.btn-secondary {
  background-color: transparent;
  color: #64748b;
  border: 1px solid #e2e8f0;
}

.btn-secondary:hover {
  background-color: #f1f5f9;
  color: #0f172a;
  border-color: #cbd5e1;
}
</style>