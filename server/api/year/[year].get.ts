import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { defineEventHandler, getQuery, createError } from 'h3';

export default defineEventHandler(async (event) => {
    // 1. Grab the year from the filename parameter [year]
    const year = event.context.params?.year;
    
    // 2. Grab query params from the URL (e.g., ?page=1&sort=desc)
    const queryParams = getQuery(event);
    const page = parseInt(queryParams.page as string) || 1;
    const sort = (queryParams.sort as string)?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    
    const limit = 50;
    const offset = (page - 1) * limit;

    // Validation
    if (!year || isNaN(parseInt(year))) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid year provided in the URL.',
        });
    }

    // 3. Open Database - referencing your local setup
    const db = await open({
        filename: './data/movies.db', // Adjust path to your SQLite file location
        driver: sqlite3.Database
    });

    const sqlQuery = `
        SELECT
            movieId,
            imdbId,
            title,
            genres,
            releaseDate,
            budget
        FROM movies
        WHERE STRFTIME('%Y', releaseDate) = ?
        ORDER BY releaseDate ${sort}
        LIMIT ? OFFSET ?;
    `;

    try {
        const rows = await db.all(sqlQuery, [year, limit, offset]);

        if (rows.length === 0) {
            throw createError({
                statusCode: 404,
                statusMessage: `No movies found for the year ${year}.`,
            });
        }

        // 4. Return formatted data directly to your Vue component
        return rows.map(movie => ({
            ...movie,
            // Format budget with dollar sign and commas
            budget: movie.budget !== null ? `$${movie.budget.toLocaleString()}` : '—',
        }));

    } catch (err: any) {
        throw createError({
            statusCode: 500,
            statusMessage: err.message,
        });
    } finally {
        // Ensure the connection is closed after the request
        await db.close();
    }
});