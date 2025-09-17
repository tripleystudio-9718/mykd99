<!-- src/components/tabs/SlotTab.vue -->
<template>
  <div class="live-game-tab">
    <div class="game-grid">
      <div v-for="game in liveGames" :key="game.id" class="game-card">
        <div class="game-image">
          <img
            :src="game.image"
            :alt="game.name"
            @click="navigateToGame(game.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import wm_casino from "@/assets/wm-casino.png";
import gameplay from "@/assets/gameplay.png";
import sa_gaming from "@/assets/sa-gaming.png";

const liveGames = [
  {
    id: "login",
    image: wm_casino,
  },
  {
    id: "login",
    image: gameplay,
  },
  {
    id: "login",
    image: sa_gaming,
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
.live-game-tab {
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
