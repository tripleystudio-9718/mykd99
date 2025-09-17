<template>
    <div class="joker">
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
  
      <div class="joker-details">
          <p>🎮 EVENT GAME: JOKER</p>
          <p>🎉 Game Point <span style="text-decoration: underline;">RM1 : 100 Coins</span></p>
          <p>💰 <span style="color: red;">MAX CUCI:</span> <span style="color: gold;">RM6,888</span></p>
        </div>
  
      <!-- Game Grid - SLOT tab -->
      <div v-if="activeTab === 'SLOT'" class="game-grid" @click="navigateToRegister">
        <div
          v-for="(game, index) in slotGames"
          :key="'slot-' + index"
          class="game-card"
        >
          <div class="game-image">
            <img :src="game.image" :alt="game.name" @error="handleImageError" />
          </div>
          <div class="game-button">
            <button class="main-button">MAIN</button>
          </div>
        </div>
      </div>
  
      <!-- Game Grid - HOT tab -->
      <div v-if="activeTab === 'HOT'" class="game-grid">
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
    { id: "SLOT", name: "SLOT" },
    { id: "HOT", name: "HOT" },
  ];
  
  // Active tab state
  const activeTab = ref("SLOT");
  
  // Tab switching function
  const setActiveTab = (tabId) => {
    activeTab.value = tabId;
  };
  
  // Game collections
  const slotGames = ref([]);
  const hotGames = ref([]);
  
  // Image URL generator
  const getImageUrl = (name) => {
    try {
      return new URL(`/src/assets/joker-img/${name}.png`, import.meta.url).href;
    } catch (error) {
      console.error(`Error loading image ${name}:`, error);
      return button_frame;
    }
  };
  
  // Initialize games
  onMounted(() => {
    // Slot games (the first 206 games)
    const slotGamesCollection = Array.from({ length: 206 }, (_, i) => {
      const gameNumber = i + 1;
      return {
        name: `Joker Game ${gameNumber}`,
        image: getImageUrl(`joker${gameNumber}`)
      };
    });
    slotGames.value = slotGamesCollection;
  
    // Hot games (from 300 to 331)
    const hotGamesCollection = Array.from({ length: 31 }, (_, i) => {
      const gameNumber = 300 + i;
      return {
        name: `Joker Game ${gameNumber}`,
        image: getImageUrl(`joker${gameNumber}`)
      };
    });
    hotGames.value = hotGamesCollection;
  });

  const navigateToRegister = () => {
    router.push('/register');
};
  </script>
  
  <style scoped>
  .joker {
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
  
  .joker-details {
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