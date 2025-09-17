<!-- src/components/tabs/SlotTab.vue -->
<template>
  <div class="slot-tab">
    <div class="game-grid">
      <div v-for="game in slotGames" :key="game.id" class="game-card">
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
import megah5 from "@/assets/megah5.png";
import acewin from "@/assets/acewin.png";
import funta_gaming from "@/assets/funta-gaming.png";
import pengasus from "@/assets/pengasus.png";
import ka_gaming from "@/assets/ka-gaming.png";
import money888 from "@/assets/money888.png";
import habanero from "@/assets/habanero.png";
import mega888 from "@/assets/mega888.png";
import kiss from "@/assets/918kiss.png";
import playstar from "@/assets/playstar.png";
import pussy888 from "@/assets/pussy888.png";
import joker from "@/assets/joker.png";
import uu_slot from "@/assets/uu-slot.png";
import epic_win from "@/assets/epic-win.png";
import bt_gaming from "@/assets/bt-gaming.png";
import lucky365 from "@/assets/lucky365.png";
import live22 from "@/assets/live22.png";
import rsg from "@/assets/rsg.png";
import lion_king from "@/assets/lion-king.png";
import spadegaming from "@/assets/spadegaming.png";
import playtech from "@/assets/playtech.png";
import next_spin from "@/assets/nextspin.png";
import pragmatic_play from "@/assets/pragmatic-play.png";

const slotGames = [
  {
    id: "acewin",
    image: acewin,
  },
  {
    id: "megah5",
    image: megah5,
  },
  {
    id: "epicwin",
    image: epic_win,
  },
  {
    id: "funta-gaming",
    image: funta_gaming,
  },
  {
    id: "pengasus",
    image: pengasus,
  },
  {
    id: "ka-gaming",
    image: ka_gaming,
  },
  {
    id: "monkey888",
    image: money888,
  },
  {
    id: "login",
    image: habanero,
  },
  {
    id: "login",
    image: mega888,
  },
  {
    id: "login",
    image: mega888,
  },
  {
    id: "login",
    image: mega888,
  },
  {
    id: "login",
    image: kiss,
  },
  {
    id: "login",
    image: kiss,
  },
  {
    id: "playstar",
    image: playstar,
  },
  {
    id: "login",
    image: pussy888,
  },
  {
    id: "joker",
    image: joker,
  },
  {
    id: "login",
    image: pussy888,
  },
  {
    id: "login",
    image: pussy888,
  },
  {
    id: "uu-slot",
    image: uu_slot,
  },
  {
    id: "bt-gaming",
    image: bt_gaming,
  },
  {
    id: "login",
    image: lucky365,
  },
  {
    id: "live22",
    image: live22,
  },
  {
    id: "rsg",
    image: rsg,
  },
  {
    id: "login",
    image: lion_king,
  },
  {
    id: "spadegaming",
    image: spadegaming,
  },
  {
    id: "playtech",
    image: playtech,
  },
  {
    id: "nextspin",
    image: next_spin,
  },
  {
    id: "pragmatic-play",
    image: pragmatic_play,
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
.slot-tab {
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
