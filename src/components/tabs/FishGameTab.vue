<!-- src/components/tabs/SlotTab.vue -->
<template>
  <div class="fish-tab">
    
    <div class="game-grid">
      <div v-for="game in fishGames" :key="game.id" class="game-card">
        <div class="game-image">
          <img :src="game.image" :alt="game.name" @click="navigateToGame(game.id)">

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
    import ygr from '@/assets/ygr.png';
    import yl_fishing from '@/assets/yl-fishing.png';
    import jili from '@/assets/jili.jpg';

const fishGames = [
  {
    id: 'login',
    image: yl_fishing
  },
  {
    id: 'jili',
    image: jili
  },
];

import { useRouter } from "vue-router";
const router = useRouter();


const navigateToGame = (gameId) => {
  if (gameId === 'login') {
    router.push('/register');
  } else {
    router.push(`/${gameId}`);
  }
};
</script>

<style scoped>
.fish-tab {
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
}

.game-image img {
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  display: block;
  cursor: pointer;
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
    
    