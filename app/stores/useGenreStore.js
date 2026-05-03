import { defineStore } from 'pinia'

export const useGenreStore = defineStore('genreStore', {
  // State: This is your "data warehouse"
  state: () => ({
    selectedGenre: '',
    availableGenres: ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller'],
    movies: [],
    currentPage: 1,
    hasLoadedOnce: false,
    isLoading: false
  }),

  // Actions: This is where your logic (the "automation") lives
  actions: {
    async fetchMovies(page = 1) {
      if (!this.selectedGenre) return
      
      this.isLoading = true
      this.currentPage = page
      
      try {
        const data = await $fetch(`/api/genres/${encodeURIComponent(this.selectedGenre)}`, {
          query: { page: this.currentPage }
        })
        this.movies = data
        this.hasLoadedOnce = true
      } catch (error) {
        console.error('Error in genre store:', error)
        this.movies = []
      } finally {
        this.isLoading = false
      }
    },
    
    /* clear the search criteria: ie, clear the genre results */
    clearFilters() {
    this.selectedGenre = ''
    this.movies = []
    this.currentPage = 1
    this.hasLoadedOnce = false
    this.isLoading = false
    }
  }
})