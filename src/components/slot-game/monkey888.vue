<template>
    <div class="monkey888">
      <div class="game-tabs">
        <div
          v-for="tab in tabs"
          :key="tab.id"
          class="tab-item"
          :class="{ active: activeTab === tab.id }"
          @click="setActiveTab(tab.id)"
        >
          <span>{{ tab.name }}</span>
        </div>
      </div>
  
      <div class="monkey888-details">
          <p>🎮 EVENT GAME: MONKEY888</p>
          <p>🎉 Game Point <span style="text-decoration: underline;">RM1 : 100 Coins</span></p>
          <p>💰 <span style="color: red;">MAX CUCI:</span> <span style="color: gold;">RM6,888</span></p>
        </div>
  
      <!-- Game Grid - HOT GAMES -->
      <div v-if="activeTab === 'HOT GAMES'" class="game-grid">
        <div
          v-for="(game, index) in hotGames"
          :key="'hot-' + index"
          class="game-card"
          @click="navigateToRegister"
        >
          <div class="game-image">
            <img :src="game.image" :alt="game.name" @error="handleImageError" />
          </div>
          <div class="game-button">
            <button class="main-button">MAIN</button>
          </div>
        </div>
      </div>
  
      <!-- Game Grid - NEW GAMES -->
      <div v-if="activeTab === 'NEW GAMES'" class="game-grid">
        <div
          v-for="(game, index) in newGames"
          :key="'new-' + index"
          class="game-card"
          @click="navigateToRegister"
        >
          <div class="game-image">
            <img :src="game.image" :alt="game.name" @error="handleImageError" />
          </div>
          <div class="game-button">
            <button class="main-button">MAIN</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from "vue";
  import button_frame from "@/assets/button-frame.png";
  import { useRouter } from "vue-router";
const router = useRouter();
  
  // Function to handle image loading errors
  const handleImageError = (event) => {
    // Use a fallback image when the original fails to load
    event.target.src = button_frame;
    console.error(`Failed to load image: ${event.target.alt}`);
  };
  
  // Tab configuration
  const tabs = [
    { id: "HOT GAMES", name: "HOT GAMES" },
    { id: "NEW GAMES", name: "NEW GAMES" },
  ];
  
  // Active tab state
  const activeTab = ref("HOT GAMES");
  
  // Tab switching function
  const setActiveTab = (tabId) => {
    activeTab.value = tabId;
  };
  
  // Game collections
  const hotGames = ref([]);
  const newGames = ref([]);
  
  // Image URL generator
  const getImageUrl = (name) => {
    try {
      return new URL(`/src/assets/monkey888-img/${name}.png`, import.meta.url).href;
    } catch (error) {
      console.error(`Error loading image ${name}:`, error);
      return button_frame;
    }
  };
  
  // Initialize games
  onMounted(() => {
    // Hot Games (from 1 to 216)
    const hotGamesCollection = Array.from({ length: 216 }, (_, i) => {
      const gameNumber = i + 1;
      return {
        name: `Monkey888 Game ${gameNumber}`,
        image: getImageUrl(`monkey888${gameNumber}`)
      };
    });
    hotGames.value = hotGamesCollection;
  
    // New Games (from 300 to 331)
    const newGamesCollection = Array.from({ length: 31 }, (_, i) => {
      const gameNumber = 300 + i;
      return {
        name: `Monkey888 Game ${gameNumber}`,
        image: getImageUrl(`monkey888${gameNumber}`)
      };
    });
    newGames.value = newGamesCollection;
  });

  const navigateToRegister = () => {
    router.push('/register');
};

  </script>
  
  <style scoped>
  .monkey888 {
    color: white;
    min-height: 100vh;
  }
  
  .game-tabs {
    display: flex;
    justify-content: center;
    background-color: #333;
    margin-bottom: 6px;
    padding: 4px 5px;
    gap: 6px;
  }
  
  .tab-item {
    padding: 10px 20px;
    cursor: pointer;
    text-transform: uppercase;
    font-weight: bold;
    transition: all 0.3s ease;
    white-space: nowrap;
    width: 100%;
    display: flex;
    justify-content: center;
    background-color: black;
    color: white;
    font-size: 13px;
    border-radius: 4px;
  }
  
  .tab-item.active {
    background-color: #ff9800;
    color: white;
    opacity: 1;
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
  margin-bottom: 10px; /* Space between image and button */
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
  
  .monkey888-details {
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