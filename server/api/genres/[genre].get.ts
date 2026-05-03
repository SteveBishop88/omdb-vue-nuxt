import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { defineEventHandler, getQuery, createError } from 'h3';

export default defineEventHandler(async (event) => {
    // 1. Grab the genre from the filename parameter [genre]
    const genre = event.context.params?.genre;
    
    // 2. Grab query params from the URL (e.g., ?page=1)
    const queryParams = getQuery(event);
    const page = parseInt(queryParams.page as string) || 1;
    
    const limit = 50;
    const offset = (page - 1) * limit;

    // Validation
    if (!genre) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Genre not provided in the URL.',
        });
    }

    // 3. Open Database - matching your local Windows pathing
    const db = await open({
        filename: './data/movies.db', 
        driver: sqlite3.Database
    });

    // SQLite query using JSON_EACH to parse the nested genre names
    const sqlQuery = `
        SELECT
            movieId,
            imdbId,
            title,
            genres,
            releaseDate,
            budget
        FROM movies m
        WHERE EXISTS (
            SELECT 1
            FROM JSON_EACH(m.genres) AS genre_entry
            WHERE JSON_EXTRACT(genre_entry.value, '$.name') = ?
        )
        LIMIT ? OFFSET ?;
    `;

    try {
        const rows = await db.all(sqlQuery, [genre, limit, offset]);

        if (rows.length === 0) {
            throw createError({
                statusCode: 404,
                statusMessage: `No movies found for the genre "${genre}".`,
            });
        }

        // 4. Return formatted data with the same budget logic
        return rows.map(movie => ({
            ...movie,
            budget: movie.budget !== null ? `$${movie.budget.toLocaleString()}` : '—',
        }));

    } catch (err: any) {
        throw createError({
            statusCode: 500,
            statusMessage: err.message,
        });
    } finally {
        await db.close();
    }
});