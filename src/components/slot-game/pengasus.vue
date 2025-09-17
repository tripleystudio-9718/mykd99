<template>
    <div class="pegasus">
      <div class="pegasus-details">
        <p>🎮 EVENT GAME: PEGASUS</p>
        <p>🎉 Game Point <span style="text-decoration: underline;">RM1 : 1 Coins</span></p>
        <p>💰 <span style="color: red;">MAX CUCI:</span> <span style="color: gold;">RM6,888</span></p>
      </div>
      <div class="game-grid">
        <div v-for="game in pegasusGames" :key="game.id" class="game-card" @click="navigateToRegister">
          <div class="game-image">
            <img :src="game.image" :alt="game.name" @error="handleImageError">
          </div>
          <div class="game-button">
            <button class="cuba-button">CUBA</button>
          <button class="main-button">MAIN</button>
        </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRouter } from "vue-router";
  const router = useRouter();
  
  // Function to handle image loading errors
  const handleImageError = (event) => {
    // Use a fallback image when the original fails to load
    event.target.src = button_frame;
    console.error(`Failed to load image: ${event.target.alt}`);
  };
  
  // Create a base structure for our games with dynamic imports
  const pegasusGames = ref([]);
  
  // Approach 1: Using import.meta.url for Vue 3 (Vite compatible)
  const getImageUrl = (name) => {
    try {
      // This approach works with Vite
      return new URL(`/src/assets/pegasus-img/${name}.png`, import.meta.url).href;
    } catch (error) {
      console.error(`Error loading image ${name}:`, error);
      return button_frame; // Fallback to button frame
    }
  };
  
  // Initialize games
  onMounted(() => {
    // Generate games dynamically
    pegasusGames.value = Array.from({ length: 66 }, (_, i) => {
      const gameNumber = i + 1;
      return {
        id: `pegasus${gameNumber}`,
        name: `Pegasus Game ${gameNumber}`,
        image: getImageUrl(`pegasus${gameNumber}`)
      };
    });
  });

  const navigateToRegister = () => {
    router.push('/register');
};
  </script>
  
  <style scoped>
  .pegasus {
    color: white;
    min-height: 100vh;
  }
  
  .game-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
    padding: 15px;
  }
  
  .game-card {
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
  }
  
  .game-image {
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.game-image img {
  width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: 12px;
  margin: 0;
  padding: 0;
}
  
  .game-button {
  width: 100%;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.cuba-button {
    width: 100px !important;
    background-image: url("@/assets/cuba-button.png");
    background-size: 100% 100%;
    background-position: center top;
    background-repeat: no-repeat;
}

.main-button {
    width: calc(100% - 53px);
    background-image: url("@/assets/main-button.png");
    background-size: 100% 100%;
    background-position: center top;
    background-repeat: no-repeat;
}

.game-button button {
    width: 100%;
  color: white;
  border: none;
  padding: 8px 0;
  font-weight: bold;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 12px;
  border-radius: 20px;
}

.game-button button:hover {
  background-color: #333;
}
  
  .pegasus-details {
    background-image: url("@/assets/game-bg.png");
    background-color: transparent !important;
    background-size: 100% 100%;
    width: 99%;
    margin: 0 auto;
    margin-top: 10px;
    padding: 5px 5px 5px 15px;
    font-size: 11px;
    border: 0;
    color: white;
  }

  @media screen and (min-width: 469px) and (max-width: 768px) {
  .game-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    padding: 5px;
  }
}

/* Mobile styles - 3 items per row */
@media screen and (max-width: 468px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    padding: 5px;
  }
  
  .game-card {
    border-radius: 6px;
  }
}
  </style>