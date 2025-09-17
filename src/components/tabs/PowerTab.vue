
<template>
  <div class="power-tab">
    <div class="game-grid">
      <div v-for="game in powerGames" :key="game.id" class="game-card">
        <div class="game-image">
          <img :src="game.image" :alt="game.name">
        </div>
        <div class="game-button">
            <button class="cuba-button" @click="navigateToRegister">CUBA</button>
          <button class="main-button" @click="navigateToRegister">MAIN</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import button_frame from '@/assets/button-frame.png';
  import { useRouter } from "vue-router";
const router = useRouter();
  
  // Function to handle image loading errors
  const handleImageError = (event) => {
    // Use a fallback image when the original fails to load
    event.target.src = button_frame; // Using button frame as fallback
    console.error(`Failed to load image: ${event.target.alt}`);
  };
  
  // Create a base structure for our games with dynamic imports
  const powerGames = ref([]);
  
  // Approach 1: Using import.meta.url for Vue 3 (Vite compatible)
  const getImageUrl = (name) => {
    try {
      // This approach works with Vite
      return new URL(`/src/assets/power-img/${name}.png`, import.meta.url).href;
    } catch (error) {
      console.error(`Error loading image ${name}:`, error);
      return button_frame; // Fallback to button frame
    }
  };
  
  // Initialize games
  onMounted(() => {
    // All games with specific images
    const initialGames = [
      { id: 'power1', name: 'Power Game 1', image: getImageUrl('power1') },
      { id: 'power2', name: 'Power Game 2', image: getImageUrl('power2') },
      { id: 'power3', name: 'Power Game 3', image: getImageUrl('power3') },
      { id: 'power4', name: 'Power Game 4', image: getImageUrl('power4') },
      { id: 'power5', name: 'Power Game 5', image: getImageUrl('power5') },
      { id: 'power6', name: 'Power Game 6', image: getImageUrl('power6') },
      { id: 'power7', name: 'Power Game 7', image: getImageUrl('power7') },
      { id: 'power8', name: 'Power Game 8', image: getImageUrl('power8') },
      { id: 'power9', name: 'Power Game 9', image: getImageUrl('power9') },
      { id: 'power10', name: 'Power Game 10', image: getImageUrl('power10') },
      { id: 'power11', name: 'Power Game 11', image: getImageUrl('power11') },
      { id: 'power12', name: 'Power Game 12', image: getImageUrl('power12') },
      { id: 'power13', name: 'Power Game 13', image: getImageUrl('power13') },
      { id: 'power14', name: 'Power Game 14', image: getImageUrl('power14') },
      { id: 'power15', name: 'Power Game 15', image: getImageUrl('power15') },
      { id: 'power16', name: 'Power Game 16', image: getImageUrl('power16') },
      { id: 'power17', name: 'Power Game 17', image: getImageUrl('power17') },
      { id: 'power18', name: 'Power Game 18', image: getImageUrl('power18') },
      { id: 'power19', name: 'Power Game 19', image: getImageUrl('power19') },
      { id: 'power20', name: 'Power Game 20', image: getImageUrl('power20') },
      { id: 'power21', name: 'Power Game 21', image: getImageUrl('power21') },
      { id: 'power22', name: 'Power Game 22', image: getImageUrl('power22') },
      { id: 'power23', name: 'Power Game 23', image: getImageUrl('power23') },
      { id: 'power24', name: 'Power Game 24', image: getImageUrl('power24') },
      { id: 'power25', name: 'Power Game 25', image: getImageUrl('power25') },
      { id: 'power26', name: 'Power Game 26', image: getImageUrl('power26') },
      { id: 'power27', name: 'Power Game 27', image: getImageUrl('power27') },
      { id: 'power28', name: 'Power Game 28', image: getImageUrl('power28') },
      { id: 'power29', name: 'Power Game 29', image: getImageUrl('power29') },
      { id: 'power30', name: 'Power Game 30', image: getImageUrl('power30') },
      { id: 'power31', name: 'Power Game 31', image: getImageUrl('power31') },
      { id: 'power32', name: 'Power Game 32', image: getImageUrl('power32') },
      { id: 'power33', name: 'Power Game 33', image: getImageUrl('power33') },
      { id: 'power34', name: 'Power Game 34', image: getImageUrl('power34') },
      { id: 'power35', name: 'Power Game 35', image: getImageUrl('power35') },
      { id: 'power36', name: 'Power Game 36', image: getImageUrl('power36') },
      { id: 'power37', name: 'Power Game 37', image: getImageUrl('power37') },
      { id: 'power38', name: 'Power Game 38', image: getImageUrl('power38') },
      { id: 'power39', name: 'Power Game 39', image: getImageUrl('power39') },
      { id: 'power40', name: 'Power Game 40', image: getImageUrl('power40') },
      { id: 'power41', name: 'Power Game 41', image: getImageUrl('power41') },
      { id: 'power42', name: 'Power Game 42', image: getImageUrl('power42') },
      { id: 'power43', name: 'Power Game 43', image: getImageUrl('power43') },
      { id: 'power44', name: 'Power Game 44', image: getImageUrl('power44') },
      { id: 'power45', name: 'Power Game 45', image: getImageUrl('power45') },
      { id: 'power46', name: 'Power Game 46', image: getImageUrl('power46') },
      { id: 'power47', name: 'Power Game 47', image: getImageUrl('power47') },
      { id: 'power48', name: 'Power Game 48', image: getImageUrl('power48') },
      { id: 'power49', name: 'Power Game 49', image: getImageUrl('power49') },
      { id: 'power50', name: 'Power Game 50', image: getImageUrl('power50') },
      { id: 'power51', name: 'Power Game 51', image: getImageUrl('power51') },
      { id: 'power52', name: 'Power Game 52', image: getImageUrl('power52') },
      { id: 'power53', name: 'Power Game 53', image: getImageUrl('power53') },
      { id: 'power54', name: 'Power Game 54', image: getImageUrl('power54') },
      { id: 'power55', name: 'Power Game 55', image: getImageUrl('power55') },
      { id: 'power56', name: 'Power Game 56', image: getImageUrl('power56') },
      { id: 'power57', name: 'Power Game 57', image: getImageUrl('power57') },
      { id: 'power58', name: 'Power Game 58', image: getImageUrl('power58') },
      { id: 'power59', name: 'Power Game 59', image: getImageUrl('power59') },
      { id: 'power60', name: 'Power Game 60', image: getImageUrl('power60') },
      { id: 'power61', name: 'Power Game 61', image: getImageUrl('power61') },
      { id: 'power62', name: 'Power Game 62', image: getImageUrl('power62') },
      { id: 'power63', name: 'Power Game 63', image: getImageUrl('power63') },
      { id: 'power64', name: 'Power Game 64', image: getImageUrl('power64') },
      { id: 'power65', name: 'Power Game 65', image: getImageUrl('power65') },
      { id: 'power66', name: 'Power Game 66', image: getImageUrl('power66') },
      { id: 'power67', name: 'Power Game 67', image: getImageUrl('power67') },
      { id: 'power68', name: 'Power Game 68', image: getImageUrl('power68') },
      { id: 'power69', name: 'Power Game 69', image: getImageUrl('power69') },
      { id: 'power70', name: 'Power Game 70', image: getImageUrl('power70') },
      { id: 'power71', name: 'Power Game 71', image: getImageUrl('power71') },
      { id: 'power72', name: 'Power Game 72', image: getImageUrl('power72') },
      { id: 'power73', name: 'Power Game 73', image: getImageUrl('power73') },
      { id: 'power74', name: 'Power Game 74', image: getImageUrl('power74') },
      { id: 'power75', name: 'Power Game 75', image: getImageUrl('power75') },
      { id: 'power76', name: 'Power Game 76', image: getImageUrl('power76') },
      { id: 'power77', name: 'Power Game 77', image: getImageUrl('power77') },
      { id: 'power78', name: 'Power Game 78', image: getImageUrl('power78') },
      { id: 'power79', name: 'Power Game 79', image: getImageUrl('power79') },
      { id: 'power80', name: 'Power Game 80', image: getImageUrl('power80') },
      { id: 'power81', name: 'Power Game 81', image: getImageUrl('power81') },
      { id: 'power82', name: 'Power Game 82', image: getImageUrl('power82') },
      { id: 'power83', name: 'Power Game 83', image: getImageUrl('power83') },
      { id: 'power84', name: 'Power Game 84', image: getImageUrl('power84') },
      { id: 'power85', name: 'Power Game 85', image: getImageUrl('power85') },
      { id: 'power86', name: 'Power Game 86', image: getImageUrl('power86') },
      { id: 'power87', name: 'Power Game 87', image: getImageUrl('power87') },
      { id: 'power88', name: 'Power Game 88', image: getImageUrl('power88') },
      { id: 'power89', name: 'Power Game 89', image: getImageUrl('power89') },
      { id: 'power90', name: 'Power Game 90', image: getImageUrl('power90') },
      { id: 'power91', name: 'Power Game 91', image: getImageUrl('power91') },
      { id: 'power92', name: 'Power Game 92', image: getImageUrl('power92') },
      { id: 'power93', name: 'Power Game 93', image: getImageUrl('power93') },
      { id: 'power94', name: 'Power Game 94', image: getImageUrl('power94') },
      { id: 'power95', name: 'Power Game 95', image: getImageUrl('power95') },
      { id: 'power96', name: 'Power Game 96', image: getImageUrl('power96') },
      { id: 'power97', name: 'Power Game 97', image: getImageUrl('power97') },
      { id: 'power98', name: 'Power Game 98', image: getImageUrl('power98') },
      { id: 'power99', name: 'Power Game 99', image: getImageUrl('power99') },
      { id: 'power100', name: 'Power Game 100', image: getImageUrl('power100') },
      { id: 'power101', name: 'Power Game 101', image: getImageUrl('power101') },
      { id: 'power102', name: 'Power Game 102', image: getImageUrl('power102') }
    ];
    
    powerGames.value = initialGames;
  });

  const navigateToRegister = () => {
    router.push('/register');
};
  </script>

<style scoped>
.power-tab {
  color: white;
  min-height: 100vh;
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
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
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.cuba-button {
    width: 100px !important;
    background-image: url("@/assets/cuba-button.png");
    background-size: 100% 100%;
    background-position: center top;
    background-repeat: no-repeat;
    border-radius: 20px;
}

.main-button {
    width: calc(100% - 53px);
    background-image: url("@/assets/main-button.png");
    background-size: 100% 100%;
    background-position: center top;
    background-repeat: no-repeat;
    border-radius: 20px;
}

.game-button button {
  width: 100%;
  color: white;
  border: none;
  padding: 8px 0;
  font-weight: bold;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 12px;
  border-radius: 20px;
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