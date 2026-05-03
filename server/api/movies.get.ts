import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

export default defineEventHandler(async (event) => {
  // Get pagination from query: /api/movies?page=1
  const { page = 1 } = getQuery(event)
  const limit = 20
  const offset = (Number(page) - 1) * limit

  // Open the database
  const db = await open({
    filename: './data/movies.db',
    driver: sqlite3.Database
  })

  // Fetch the page of movies
  const movies = await db.all(
    'SELECT * FROM movies LIMIT ? OFFSET ?',
    [limit, offset]
  )

  await db.close()
  return movies
})