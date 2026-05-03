<template>
  <div class="landing-body">
    <div class="container">
      <h1>Welcome to the Movie Database</h1>
      <p>A Vue/Nuxt implementation</p>
      <p>Click the buttons below to explore movies.</p>
      
      <div class="button-stack">
        <NuxtLink to="/movies">
          <button>View All Movies</button>
        </NuxtLink>
        
        <NuxtLink to="/movies-by-year">
          <button>View Movies by Year</button>
        </NuxtLink>
        
        <NuxtLink to="/movies-by-genre">
          <button>View Movies by Genre</button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Scoped styles ensure this doesn't leak to other pages */
.landing-body {
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  margin: 0;
  background-color: #f4f4f4;
}

.container {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.button-stack {
  display: flex;
  flex-direction: column;
  gap: 15px; /* Replaces those empty <p></p> tags for cleaner spacing */
  margin-top: 20px;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  width: 100%; /* Makes buttons uniform width within the container */
  max-width: 250px;
}

button:hover {
  background-color: #0056b3;
}

h1 {
  margin-bottom: 20px;
  color: #333;
}
</style>