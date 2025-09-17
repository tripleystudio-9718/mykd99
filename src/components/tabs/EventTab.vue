
<!-- src/components/tabs/EventTab.vue -->
<template>
    <div class="event-tab">
  
      <div class="game-grid">
        <div 
          v-for="game in eventGames" 
          :key="game.id" 
          class="game-card"
          @click="navigateToGame(game.id)"
        >
          <div class="game-image">
            <img :src="game.image" :alt="game.name">
          </div>
        </div>
      </div>
    </div>
  </template>
    
  <script setup>
  import { useRouter } from 'vue-router';
  import megah5 from '@/assets/megah5.png';
  import acewin from '@/assets/acewin.png';
  import epic_win from '@/assets/epic-win.png';
  
  const router = useRouter();
  
  const navigateToGame = (gameId) => {
  router.push(`/${gameId}`);
};
  
  const eventGames = [
    {
      id: 'megah5',
      image: megah5
    },
    {
      id: 'acewin',
      image: acewin
    },
    {
      id: 'epicwin',
      image: epic_win
    },
    // You can add more event games here
  ];
  </script>
    
  <style scoped>
  .event-tab {
    color: white;
  }
    
  .game-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
  }
    
  .game-card {
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
  }
  
    
  .game-image img {
    width: 100%;
    aspect-ratio: 1/1;
    object-fit: cover;
    display: block;
  }

  @media screen and (min-width: 469px) and (max-width: 768px) {
  .game-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
}

/* Mobile styles - 3 items per row */
@media screen and (max-width: 468px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  
  .game-card {
    border-radius: 6px;
  }
}
  </style>