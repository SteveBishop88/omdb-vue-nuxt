import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  // Access the config
  const config = useRuntimeConfig(event)
  const apiKey = config.omdbApiKey

  // Debug 
  /*
  console.log('--- API Request Started ---')
  console.log('Movie ID:', id)
  console.log('API Key from Config:', config.omdbApiKey ? 'EXISTS' : 'MISSING')
  */

  // 1. Open both databases
  const moviesDb = await open({ filename: './data/movies.db', driver: sqlite3.Database })
  const ratingsDb = await open({ filename: './data/ratings.db', driver: sqlite3.Database })

  // 2. Fetch basic movie info
  const movie = await moviesDb.get('SELECT * FROM movies WHERE movieId = ?', [id])

  if (!movie) {
    await Promise.all([moviesDb.close(), ratingsDb.close()])
    throw createError({ statusCode: 404, statusMessage: 'Movie not found' })
  }

  // 3. Prepare the response object (matching your Express MovieDetails interface)
  const movieDetails = {
    ...movie,
    releaseDate: movie.releaseDate 
      ? new Date(movie.releaseDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
      : null,
    budget: movie.budget !== null ? `$${movie.budget.toLocaleString()}` : null,
    ratings: []
  }

  // 4. Fetch Local Ratings from ratings.db
  const localRatings = await ratingsDb.all('SELECT rating FROM ratings WHERE movieId = ?', [id])
  if (localRatings && localRatings.length > 0) {
    const total = localRatings.reduce((sum, r) => sum + r.rating, 0)
    const avg = total / localRatings.length
    movieDetails.averageRating = avg
    movieDetails.ratings.push({
      source: 'Local Users',
      value: `${avg.toFixed(1)} / 5 (${localRatings.length} votes)`
    })
  }

  // 5. Fetch External Data (OMDb)
  // const apiKey = process.env.OMDB_API_KEY
  if (apiKey && movie.imdbId) {
    try {
      const omdbData: any = await $fetch(`http://www.omdbapi.com/?i=${movie.imdbId}&apikey=${apiKey}`)
      
      if (omdbData.Response === 'True') {
        // Ensure we only assign the poster if it's a valid URL
        if (omdbData.Poster && omdbData.Poster !== 'N/A') {
          movieDetails.poster = omdbData.Poster
          // Debugging tip: Check your terminal for this log
          console.log(`Successfully found poster for: ${movieDetails.title}`)
        }
        
        // Fallback for overview
        if (!movieDetails.overview && omdbData.Plot) {
          movieDetails.overview = omdbData.Plot
        }

        // Map external ratings
        if (omdbData.Ratings) {
          omdbData.Ratings.forEach((r: any) => {
            movieDetails.ratings.push({ source: r.Source, value: r.Value })
          })
        }
      }
    } catch (e) {
      console.error('OMDb Fetch Error:', e)
    }
  }

  // 6. Cleanup and Return
  await Promise.all([moviesDb.close(), ratingsDb.close()])
  return movieDetails
})