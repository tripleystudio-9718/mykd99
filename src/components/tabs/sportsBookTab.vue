<!-- src/components/tabs/SlotTab.vue -->
<template>
  <div class="sports-book-tab">
    
    <div class="game-grid">
      <div v-for="game in sportsGames" :key="game.id" class="game-card">
        <div class="game-image">
          <img :src="game.image" :alt="game.name" @click="navigateToGame(game.id)">

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import m8bet from '@/assets/m8bet.png';
  import ae_sport from '@/assets/ae-sport.png';
  import obet from '@/assets/obet.png';
  import ibc_bet from '@/assets/ibc-bet.png';

const sportsGames = [
  {
    id: 'login',
    image: m8bet
  },
  {
    id: 'login',
    image: ae_sport
  },
  {
    id: 'login',
    image: obet
  },
  {
    id: 'login',
    image: ibc_bet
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
.sports-book-tab {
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