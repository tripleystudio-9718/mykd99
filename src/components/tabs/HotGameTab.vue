<!-- src/components/tabs/HotGameTab.vue -->
<template>
  <div class="hot-game-tab">
    <h2>Hot Games</h2>
    
    <div class="trending-section">
      <h3><i class="fire-icon"></i> TRENDING NOW</h3>
      
      <div class="trending-games">
        <div v-for="game in trendingGames" :key="game.id" class="game-banner">
          <div class="game-image">
            <img :src="game.image" :alt="game.name">
            <div class="game-overlay">
              <div class="game-stats">
                <div class="stat">
                  <span class="label">Players:</span>
                  <span class="value">{{ game.players }}</span>
                </div>
                <div class="stat">
                  <span class="label">Win Rate:</span>
                  <span class="value">{{ game.winRate }}</span>
                </div>
              </div>
              <button class="play-btn">PLAY NOW</button>
            </div>
          </div>
          <div class="game-info">
            <div class="game-name">{{ game.name }}</div>
            <div class="game-provider">{{ game.provider }}</div>
            <div class="hot-meter">
              <div class="hot-bar" :style="{ width: game.popularity + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="categories-section">
      <div class="categories-header">
        <h3>Popular Categories</h3>
      </div>
      
      <div class="categories-list">
        <div 
          v-for="category in categories" 
          :key="category.id"
          class="category-item"
          :class="{ active: category.id === activeCategory }"
          @click="activeCategory = category.id"
        >
          {{ category.name }}
        </div>
      </div>
      
      <div class="category-games-grid">
        <div v-for="game in categoryGames" :key="game.id" class="category-game">
          <img :src="game.thumbnail" :alt="game.name">
          <div class="game-name">{{ game.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// Trending games data
const trendingGames = [
  {
    id: 'trending1',
    name: 'Fortune Tiger',
    provider: 'PG SOFT',
    players: '2,456',
    winRate: '97.5%',
    popularity: 95,
    image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/fortune-tiger-wide.jpg'
  },
  {
    id: 'trending2',
    name: 'Zeus vs Hades',
    provider: 'PRAGMATIC',
    players: '1,875',
    winRate: '96.3%',
    popularity: 88,
    image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/zeus-hades-wide.jpg'
  },
  {
    id: 'trending3',
    name: 'Mahjong Ways 2',
    provider: 'PG SOFT',
    players: '1,632',
    winRate: '95.8%',
    popularity: 82,
    image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/mahjong-ways-wide.jpg'
  }
];

// Categories data
const categories = [
  { id: 'new', name: 'New Releases' },
  { id: 'jackpot', name: 'Jackpot' },
  { id: 'table', name: 'Table Games' },
  { id: 'megaways', name: 'Megaways' },
  { id: 'asian', name: 'Asian Games' }
];

const activeCategory = ref('new');

// Games for the currently selected category
const categoryGames = computed(() => {
  const gamesMap = {
    'new': [
      { id: 'new1', name: 'Golden Dragon', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/golden-dragon-thumb.jpg' },
      { id: 'new2', name: 'Wild Heist', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/wild-heist-thumb.jpg' },
      { id: 'new3', name: 'Crystal Gems', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/crystal-gems-thumb.jpg' },
      { id: 'new4', name: 'Fire & Ice', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/fire-ice-thumb.jpg' },
      { id: 'new5', name: 'Space Quest', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/space-quest-thumb.jpg' },
      { id: 'new6', name: 'Dragon Legend', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/dragon-legend-thumb.jpg' }
    ],
    'jackpot': [
      { id: 'jp1', name: 'Mega Fortune', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/mega-fortune-thumb.jpg' },
      { id: 'jp2', name: 'Divine Riches', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/divine-riches-thumb.jpg' },
      { id: 'jp3', name: 'Gold Rush', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/gold-rush-thumb.jpg' },
      { id: 'jp4', name: 'Diamond Jackpot', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/diamond-jackpot-thumb.jpg' },
      { id: 'jp5', name: 'Treasure Vault', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/treasure-vault-thumb.jpg' },
      { id: 'jp6', name: 'Royal Gems', thumbnail: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/royal-gems-thumb.jpg' }
    ],
    // Other categories would have their own game arrays
    'table': [], 
    'megaways': [],
    'asian': []
  };
  
  return gamesMap[activeCategory.value] || [];
});
</script>

<style scoped>
.hot-game-tab {
  color: white;
}

h2 {
  margin-bottom: 20px;
  color: #00e5ff;
  font-size: 24px;
  text-align: center;
}

h3 {
  display: flex;
  align-items: center;
  font-size: 18px;
  margin-bottom: 15px;
  color: #ffeb3b;
}

.fire-icon {
  display: inline-block;
  width: 18px;
  height: 18px;
  background-color: #ff5722;
  margin-right: 8px;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}

.trending-section {
  margin-bottom: 30px;
}

.trending-games {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.game-banner {
  position: relative;
  background-color: #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
}

.game-image {
  position: relative;
  overflow: hidden;
}

.game-image img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.game-banner:hover .game-image img {
  transform: scale(1.05);
}

.game-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.game-banner:hover .game-overlay {
  opacity: 1;
}

.game-stats {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
}

.stat {
  font-size: 12px;
  margin-bottom: 5px;
}

.label {
  color: #aaa;
}

.value {
  color: #ffeb3b;
  margin-left: 5px;
}

.play-btn {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  font-size: 12px;
}

.game-info {
  padding: 10px;
}

.game-name {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 5px;
}

.game-provider {
  font-size: 12px;
  color: #aaa;
  margin-bottom: 8px;
}

.hot-meter {
  background-color: #444;
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
}

.hot-bar {
  height: 100%;
  background: linear-gradient(to right, #ffeb3b, #ff9800, #f44336);
}

.categories-section {
  background-color: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 15px;
}

.categories-header {
  margin-bottom: 15px;
}

.categories-list {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.category-item {
  background-color: #333;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.3s ease;
}

.category-item.active {
  background-color: #00e5ff;
  color: black;
  font-weight: bold;
}

.category-games-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.category-game {
  background-color: #222;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.category-game:hover {
  transform: translateY(-5px);
}

.category-game img {
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
}

.category-game .game-name {
  padding: 8px;
  font-size: 12px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>