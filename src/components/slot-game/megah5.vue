<template>
  <div class="megah5">
    <div class="megah5-details">
      <p>🎮 EVENT GAME: MEGA888H5</p>
      <p>🎉 Game Point <span style="text-decoration: underline;">RM1 : 1 Coins</span></p>
      <p>💰 <span style="color: red;">MAX CUCI:</span> <span style="color: gold;">RM6,888</span></p>
    </div>
    <div class="game-grid">
      <div v-for="game in megah5Games" :key="game.id" class="game-card" @click="navigateToRegister">
        <div class="game-image">
          <img :src="game.image" :alt="game.name" @error="handleImageError">
        </div>
        <div class="game-button">
          <button>MAIN</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import game_bg from '@/assets/game-bg.png';
import { useRouter } from "vue-router";
const router = useRouter();

// Function to handle image loading errors
const handleImageError = (event) => {
  // Use a fallback image when the original fails to load
  event.target.src = button_frame;
  console.error(`Failed to load image: ${event.target.alt}`);
};

// Create a base structure for our games with dynamic imports
const megah5Games = ref([]);

// Approach 1: Using import.meta.url for Vue 3 (Vite compatible)
const getImageUrl = (name) => {
  try {
    // This approach works with Vite
    return new URL(`/src/assets/megah5-img/${name}.png`, import.meta.url).href;
  } catch (error) {
    console.error(`Error loading image ${name}:`, error);
    return button_frame; // Fallback to button frame
  }
};

// Initialize games
onMounted(() => {
  // Generate games dynamically
  megah5Games.value = Array.from({ length: 140 }, (_, i) => {
    const gameNumber = i + 1;
    return {
      id: `megah5${gameNumber}`,
      name: `Mega H5 Game ${gameNumber}`,
      image: getImageUrl(`megah5${gameNumber}`)
    };
  });
});

const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.megah5 {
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
  height: 258px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.game-image img {
  width: 100%;
  object-fit: contain;
  display: block;
  border-radius: 12px;
}

.game-button {
  width: 100%;
  padding: 0;
  margin: 0;
}

.game-button button {
  width: 100%;
  background-image: url("@/assets/main-button.png");
  background-size: 100% 100%;
  background-color: transparent;
  background-position: center top;
  background-repeat: no-repeat;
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
  opacity: 0.8;
  transition: opacity 0.2s;
}

.megah5-details {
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

  .game-image {
    height: 0;
  }
}

/* Mobile styles - 3 items per row */
@media screen and (max-width: 468px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    padding: 5px;
  }

  .game-image {
    height: 100px ;
  }
  
  .game-card {
    border-radius: 6px;
  }
}
</style>