<template>
  <div class="jili-tab">
    <div class="game-grid">
      <div v-for="game in jiliGames" :key="game.id" class="game-card">
        <div class="game-image">
          <img :src="game.image" :alt="game.name" @error="handleImageError">
        </div>
        <div class="game-button">
          <button @click="navigateToRegister">MAIN</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from "vue-router";
import button_frame from '@/assets/button-frame.png';

const router = useRouter();

// Function to handle image loading errors
const handleImageError = (event) => {
  // Use a fallback image when the original fails to load
  event.target.src = button_frame; // Using button frame as fallback
  console.error(`Failed to load image: ${event.target.alt}`);
};

// Create a base structure for our games with dynamic imports
const jiliGames = ref([]);

// Approach 1: Using import.meta.url for Vue 3 (Vite compatible)
const getImageUrl = (name) => {
  try {
    // This approach works with Vite
    return new URL(`/src/assets/jili-img/${name}.png`, import.meta.url).href;
  } catch (error) {
    console.error(`Error loading image ${name}:`, error);
    return button_frame; // Fallback to button frame
  }
};

// Initialize games
onMounted(() => {
  // First 6 games with specific images
  const initialGames = [
  { id: 'jili1', name: 'Jili Game 1', image: getImageUrl('jili1') },
  { id: 'jili2', name: 'Jili Game 2', image: getImageUrl('jili2') },
  { id: 'jili3', name: 'Jili Game 3', image: getImageUrl('jili3') },
  { id: 'jili4', name: 'Jili Game 4', image: getImageUrl('jili4') },
  { id: 'jili5', name: 'Jili Game 5', image: getImageUrl('jili5') },
  { id: 'jili6', name: 'Jili Game 6', image: getImageUrl('jili6') },
  { id: 'jili7', name: 'Jili Game 7', image: getImageUrl('jili7') },
  { id: 'jili8', name: 'Jili Game 8', image: getImageUrl('jili8') },
  { id: 'jili9', name: 'Jili Game 9', image: getImageUrl('jili9') },
  { id: 'jili10', name: 'Jili Game 10', image: getImageUrl('jili10') },
  { id: 'jili11', name: 'Jili Game 11', image: getImageUrl('jili11') },
  { id: 'jili12', name: 'Jili Game 12', image: getImageUrl('jili12') },
  { id: 'jili13', name: 'Jili Game 13', image: getImageUrl('jili13') },
  { id: 'jili14', name: 'Jili Game 14', image: getImageUrl('jili14') },
  { id: 'jili15', name: 'Jili Game 15', image: getImageUrl('jili15') },
  { id: 'jili16', name: 'Jili Game 16', image: getImageUrl('jili16') },
  { id: 'jili17', name: 'Jili Game 17', image: getImageUrl('jili17') },
  { id: 'jili18', name: 'Jili Game 18', image: getImageUrl('jili18') },
  { id: 'jili19', name: 'Jili Game 19', image: getImageUrl('jili19') },
  { id: 'jili20', name: 'Jili Game 20', image: getImageUrl('jili20') },
  { id: 'jili21', name: 'Jili Game 21', image: getImageUrl('jili21') },
  { id: 'jili22', name: 'Jili Game 22', image: getImageUrl('jili22') },
  { id: 'jili23', name: 'Jili Game 23', image: getImageUrl('jili23') },
  { id: 'jili24', name: 'Jili Game 24', image: getImageUrl('jili24') },
  { id: 'jili25', name: 'Jili Game 25', image: getImageUrl('jili25') },
  { id: 'jili26', name: 'Jili Game 26', image: getImageUrl('jili26') },
  { id: 'jili27', name: 'Jili Game 27', image: getImageUrl('jili27') },
  { id: 'jili28', name: 'Jili Game 28', image: getImageUrl('jili28') },
  { id: 'jili29', name: 'Jili Game 29', image: getImageUrl('jili29') },
  { id: 'jili30', name: 'Jili Game 30', image: getImageUrl('jili30') },
  { id: 'jili31', name: 'Jili Game 31', image: getImageUrl('jili31') },
  { id: 'jili32', name: 'Jili Game 32', image: getImageUrl('jili32') },
  { id: 'jili33', name: 'Jili Game 33', image: getImageUrl('jili33') },
  { id: 'jili34', name: 'Jili Game 34', image: getImageUrl('jili34') },
  { id: 'jili35', name: 'Jili Game 35', image: getImageUrl('jili35') },
  { id: 'jili36', name: 'Jili Game 36', image: getImageUrl('jili36') },
  { id: 'jili37', name: 'Jili Game 37', image: getImageUrl('jili37') },
  { id: 'jili38', name: 'Jili Game 38', image: getImageUrl('jili38') },
  { id: 'jili39', name: 'Jili Game 39', image: getImageUrl('jili39') },
  { id: 'jili40', name: 'Jili Game 40', image: getImageUrl('jili40') },
  { id: 'jili41', name: 'Jili Game 41', image: getImageUrl('jili41') },
  { id: 'jili42', name: 'Jili Game 42', image: getImageUrl('jili42') },
  { id: 'jili43', name: 'Jili Game 43', image: getImageUrl('jili43') },
  { id: 'jili44', name: 'Jili Game 44', image: getImageUrl('jili44') },
  { id: 'jili45', name: 'Jili Game 45', image: getImageUrl('jili45') },
  { id: 'jili46', name: 'Jili Game 46', image: getImageUrl('jili46') },
  { id: 'jili47', name: 'Jili Game 47', image: getImageUrl('jili47') },
  { id: 'jili48', name: 'Jili Game 48', image: getImageUrl('jili48') },
  { id: 'jili49', name: 'Jili Game 49', image: getImageUrl('jili49') },
  { id: 'jili50', name: 'Jili Game 50', image: getImageUrl('jili50') },
  { id: 'jili51', name: 'Jili Game 51', image: getImageUrl('jili51') },
  { id: 'jili52', name: 'Jili Game 52', image: getImageUrl('jili52') },
  { id: 'jili53', name: 'Jili Game 53', image: getImageUrl('jili53') },
  { id: 'jili54', name: 'Jili Game 54', image: getImageUrl('jili54') },
  { id: 'jili55', name: 'Jili Game 55', image: getImageUrl('jili55') },
  { id: 'jili56', name: 'Jili Game 56', image: getImageUrl('jili56') },
  { id: 'jili57', name: 'Jili Game 57', image: getImageUrl('jili57') },
  { id: 'jili58', name: 'Jili Game 58', image: getImageUrl('jili58') },
  { id: 'jili59', name: 'Jili Game 59', image: getImageUrl('jili59') },
  { id: 'jili60', name: 'Jili Game 60', image: getImageUrl('jili60') },
  { id: 'jili61', name: 'Jili Game 61', image: getImageUrl('jili61') },
  { id: 'jili62', name: 'Jili Game 62', image: getImageUrl('jili62') },
  { id: 'jili63', name: 'Jili Game 63', image: getImageUrl('jili63') },
  { id: 'jili64', name: 'Jili Game 64', image: getImageUrl('jili64') },
  { id: 'jili65', name: 'Jili Game 65', image: getImageUrl('jili65') },
  { id: 'jili66', name: 'Jili Game 66', image: getImageUrl('jili66') },
  { id: 'jili67', name: 'Jili Game 67', image: getImageUrl('jili67') },
  { id: 'jili68', name: 'Jili Game 68', image: getImageUrl('jili68') },
  { id: 'jili69', name: 'Jili Game 69', image: getImageUrl('jili69') },
  { id: 'jili70', name: 'Jili Game 70', image: getImageUrl('jili70') },
  { id: 'jili71', name: 'Jili Game 71', image: getImageUrl('jili71') },
  { id: 'jili72', name: 'Jili Game 72', image: getImageUrl('jili72') },
  { id: 'jili73', name: 'Jili Game 73', image: getImageUrl('jili73') },
  { id: 'jili74', name: 'Jili Game 74', image: getImageUrl('jili74') },
  { id: 'jili75', name: 'Jili Game 75', image: getImageUrl('jili75') },
  { id: 'jili76', name: 'Jili Game 76', image: getImageUrl('jili76') },
  { id: 'jili77', name: 'Jili Game 77', image: getImageUrl('jili77') },
  { id: 'jili78', name: 'Jili Game 78', image: getImageUrl('jili78') },
  { id: 'jili79', name: 'Jili Game 79', image: getImageUrl('jili79') },
  { id: 'jili80', name: 'Jili Game 80', image: getImageUrl('jili80') },
  { id: 'jili81', name: 'Jili Game 81', image: getImageUrl('jili81') },
  { id: 'jili82', name: 'Jili Game 82', image: getImageUrl('jili82') },
  { id: 'jili83', name: 'Jili Game 83', image: getImageUrl('jili83') },
  { id: 'jili84', name: 'Jili Game 84', image: getImageUrl('jili84') },
  { id: 'jili85', name: 'Jili Game 85', image: getImageUrl('jili85') },
  { id: 'jili86', name: 'Jili Game 86', image: getImageUrl('jili86') },
  { id: 'jili87', name: 'Jili Game 87', image: getImageUrl('jili87') },
  { id: 'jili88', name: 'Jili Game 88', image: getImageUrl('jili88') },
  { id: 'jili89', name: 'Jili Game 89', image: getImageUrl('jili89') },
  { id: 'jili90', name: 'Jili Game 90', image: getImageUrl('jili90') },
  { id: 'jili91', name: 'Jili Game 91', image: getImageUrl('jili91') },
  { id: 'jili92', name: 'Jili Game 92', image: getImageUrl('jili92') },
  { id: 'jili93', name: 'Jili Game 93', image: getImageUrl('jili93') },
  { id: 'jili94', name: 'Jili Game 94', image: getImageUrl('jili94') },
  { id: 'jili95', name: 'Jili Game 95', image: getImageUrl('jili95') },
  { id: 'jili96', name: 'Jili Game 96', image: getImageUrl('jili96') },
  { id: 'jili97', name: 'Jili Game 97', image: getImageUrl('jili97') },
  { id: 'jili98', name: 'Jili Game 98', image: getImageUrl('jili98') },
  { id: 'jili99', name: 'Jili Game 99', image: getImageUrl('jili99') },
  { id: 'jili100', name: 'Jili Game 100', image: getImageUrl('jili100') },
  { id: 'jili101', name: 'Jili Game 101', image: getImageUrl('jili101') },
  { id: 'jili102', name: 'Jili Game 102', image: getImageUrl('jili102') }
];
  
  jiliGames.value = initialGames;
  
  // Add remaining games with default image
  const defaultImage = getImageUrl('jili1');
  
  for (let i = 7; i <= 6; i++) {
    jiliGames.value.push({
      id: `jili${i}`,
      name: `Jili Game ${i}`,
      image: defaultImage
    });
  }
});
const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.jili-tab {
  color: white;
  min-height: 100vh;
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
  padding: 15px;
}

.game-card {
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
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
}

.game-button button {
  width: 100%;
  background-image: url("@/assets/main-button.png");
  background-size: 100% 100%;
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

@media screen and (min-width: 469px) and (max-width: 768px) {
  .game-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    padding: 0;
  }
}

/* Mobile styles - 3 items per row */
@media screen and (max-width: 468px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    padding: 0;
  }
  
  .game-card {
    border-radius: 6px;
  }
}
</style>