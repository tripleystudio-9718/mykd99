<template>
  <div class="homepage">
    <div v-if="isMobile" class="s1-slider">
      <div class="slider-container">
        <div class="slider-content">
          <div class="slides-wrapper">
            <transition-group name="fade" tag="div" class="slides">
              <div 
                v-for="(slide, index) in slides" 
                :key="slide.img"
                v-show="currentSlide === index"
                class="slide"
              >
                <img :src="slide.img" :alt="slide.alt" class="slide-image" @click="navigateToRegister">
              </div>
            </transition-group>
          </div>
          
          <div class="slider-dots">
            <span 
              v-for="(slide, index) in slides" 
              :key="index"
              :class="['dot', { active: currentSlide === index }]"
              @click="goToSlide(index)"
            ></span>
          </div>
        </div>
        
        <div class="slider-progress">
          <div class="progress-bar" :style="{ width: `${progressPercent}%` }"></div>
        </div>
      </div>
    </div>
    <div class="column-left">
      <div v-if="!isMobile" class="s1-slider">
        <div class="slider-container">
          <div class="slider-content">
            <div class="slides-wrapper">
              <transition-group name="fade" tag="div" class="slides">
                <div 
                  v-for="(slide, index) in slides" 
                  :key="slide.img"
                  v-show="currentSlide === index"
                  class="slide"
                >
                  <img :src="slide.img" :alt="slide.alt" class="slide-image" @click="navigateToRegister">
                </div>
              </transition-group>
            </div>
            
            <div class="slider-dots">
              <span 
                v-for="(slide, index) in slides" 
                :key="index"
                :class="['dot', { active: currentSlide === index }]"
                @click="goToSlide(index)"
              ></span>
            </div>
          </div>
          
          <div class="slider-progress">
            <div class="progress-bar" :style="{ width: `${progressPercent}%` }"></div>
          </div>
        </div>
      </div>

      <div class="column-left-2">
        <img :src="left_banner" alt="Partnership Image" @click="navigateToRegister"/>
      </div>

      <!-- <div v-if="isMobile" class="right-image">
        <img :src="mega_giveaway" alt="telco deposit" @click="navigateToRegister">
      </div> -->

      <div class="s1-table">
        <div class="table-container">
          <div class="header-container">
            <div class="header-text">LIVE TRANSACTION</div>
            <div class="live-indicator">
              <div class="live-text">LIVE</div>
              <div class="recording-status"></div>
            </div>
          </div>
          
          <table class="transaction-table">
            <colgroup>
              <col style="width: 20%;" /> <!-- Top Up ID -->
              <col style="width: 18%;" /> <!-- Top Up Amount -->
              <col style="width: 20%;" /> <!-- Withdraw ID -->
              <col style="width: 18%;" /> <!-- Withdraw Amount -->
              <col style="width: 30%;" /> <!-- Provider -->
            </colgroup>
            
            <tr>
              <td colspan="2" class="section-header topup-header">TOP UP</td>
              <td colspan="3" class="section-header withdraw-header">WITHDRAW</td>
            </tr>
            <tbody>
              <tr v-for="(transaction, index) in transactions" 
                  :key="index" 
                  class="transaction-row dark-row">
                <!-- Top Up side -->
                <td class="transaction-id" :class="{ highlight: highlightedCells['topUp-' + index] }">
                  {{ transaction.topUpId }}
                </td>
                <td class="amount" :class="{ highlight: highlightedCells['topUp-' + index] }">
                  {{ transaction.topUpAmount }}
                </td>
                
                <!-- Withdraw side -->
                <td class="transaction-id" :class="{ highlight: highlightedCells['withdraw-' + index] }">
                  {{ transaction.withdrawId }}
                </td>
                <td class="amount" :class="{ highlight: highlightedCells['withdraw-' + index] }">
                  {{ transaction.withdrawAmount }}
                </td>
                <td class="provider" :class="{ highlight: highlightedCells['withdraw-' + index] }">
                  {{ transaction.provider }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="isMobile" class="login-register">
        <div class="lr-button">
          <img :src="login_button" alt="telco deposit" @click="navigateToLogin">
          <img :src="register_button" alt="telco deposit" @click="navigateToRegister">
        </div>

        <div class="amount-management">
          <div class="amount-balance">
            <p>Baki:</p>
            <h2>RM0.00</h2>
            <p>Deposit Minimum: RM1.00</p>
            <p>Withdraw Minimum: RM25.00</p>
          </div>

          <div class="amount-withdraw">
            <img :src="deposit_button" alt="telco deposit" @click="navigateToRegister">
            <img :src="withdraw_button" alt="telco deposit" @click="navigateToRegister">
            <img :src="refresh_button" alt="telco deposit" @click="navigateToRegister">
          </div>
        </div>
      </div>

      <div v-if="isMobile" class="latest-game-tips">
        <img :src="mega_giveaway" alt="telco deposit" @click="navigateToRegister">
      </div>
      <div v-if="isMobile" class="dragon-tiger-ranking">
        <img :src="dragon_tiger_ranking" alt="telco deposit" @click="navigateToRegister">
      </div>

      <div class="column-left-4">
        <img :src="rescue_bonus" alt="Rescue Bonus" @click="navigateToRegister" />
      </div>

      <div class="button-section">
        <div class="button-sec">
          <div class="button-left">
            <img :src="share_buton" alt="Share Button" @click="navigateToRegister" />
          </div>
          <div class="button-left">
            <img :src="downline_button" alt="Downline Button" @click="navigateToRegister"/>
          </div>
        </div>
        <div class="button-sec">
          <div class="button-left">
            <img :src="copy_referral_button" alt="Copy Referral Button" @click="navigateToRegister"/>
          </div>
          <div class="button-left">
            <img :src="game_tips_button" alt="Game Tips Button" @click="navigateToRegister"/>
          </div>
        </div>
      </div>

      <div class="image-button">
        <img :src="claim_angpao_now" alt="Lucky Draw Deposit" @click="navigateToRegister"/>
        <img :src="mahjiong_coming" alt="Lucky Draw Deposit" @click="navigateToRegister"/>
      </div>

      <div class="game-marquee-container">
        <div class="swiper swiper-horizontal" id="game-marquee" ref="gameMarquee">
          <div class="game-banners swiper-wrapper">
            <div 
              v-for="(game, index) in games" 
              :key="game.id" 
              class="game-banner swiper-slide" 
              :role="`group`" 
              :aria-label="`${index + 1} / ${games.length}`"
              :data-game-id="game.id"
              @click="handleGameClick(game.id)"
            >
              <img :src="game.image" :alt="game.alt" @click="navigateToRegister">
            </div>
          </div>
        </div>
      </div>

      <!-- <div v-if="isMobile" class="soccer-betting">
        <img :src="scocer_banner" alt="telco deposit" @click="goToSoccer" style="cursor: pointer;">
      </div> -->
    </div>


    <div class="column-center">
      <TabNavigation />
      <read_more />
    </div>

    <div class="column-right">
      <div v-if="!isMobile" class="right-image">
        <img :src="rescue_bonus_50000" alt="telco deposit" @click="navigateToRegister">
      </div>

      <div v-if="!isMobile" class="login-register">
        <div class="lr-button">
          <img :src="login_button" alt="telco deposit" @click="navigateToLogin">
          <img :src="register_button" alt="telco deposit" @click="navigateToRegister">
        </div>

        <div class="amount-management">
          <div class="amount-balance">
            <p>Baki:</p>
            <h2>RM0.00</h2>
            <p>Deposit Minimum: RM1.00</p>
            <p>Withdraw Minimum: RM25.00</p>
          </div>

          <div class="amount-withdraw">
            <img :src="deposit_button" alt="telco deposit" @click="navigateToRegister">
            <img :src="withdraw_button" alt="telco deposit" @click="navigateToRegister">
            <img :src="refresh_button" alt="telco deposit" @click="navigateToRegister">
          </div>
        </div>
      </div>

      <!-- <div v-if="!isMobile" class="soccer-betting">
        <img :src="scocer_banner" alt="telco deposit" @click="goToSoccer" style="cursor: pointer;">
      </div> -->

      <div v-if="!isMobile" class="latest-game-tips">
        <img :src="mega_giveaway" alt="telco deposit" @click="navigateToRegister">
      </div>
      <div v-if="!isMobile" class="dragon-tiger-ranking">
        <img :src="dragon_tiger_ranking" alt="telco deposit" @click="navigateToRegister">
      </div>
    </div>

</div>

</template>

<script setup>
  import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
  import { useRouter } from 'vue-router'; // Add this import
  import Swiper from 'swiper/bundle';
  import 'swiper/css/bundle';
  import TabNavigation from '@/components/TabNavigation.vue';
  import read_more from '@/components/readmore.vue';
    
  // Image Imports
  import banner1 from '@/assets/banner-1.jpg';
import banner2 from '@/assets/banner-2.jpg';
import banner3 from '@/assets/banner-3.jpg';
import banner4 from '@/assets/banner-4.jpg';
import banner5 from '@/assets/banner-5.jpg';
  import left_banner from '@/assets/column-left-banner.png';
  import rescue_bonus from '@/assets/rescue-bonus.gif';
  import share_buton from '@/assets/share-button.gif';
  import downline_button from '@/assets/downline-button.png';
  import copy_referral_button from '@/assets/copy-referral-link-button.png';
  import game_tips_button from '@/assets/game-tips-button.gif';
  import my_lucky_draw_number_button from '@/assets/my-lucky-number-button.gif';
  import login_button from '@/assets/login-button.png';
  import register_button from '@/assets/register-button.png';
  import deposit_button from '@/assets/deposit-button.gif';
  import withdraw_button from '@/assets/withdraw-button.gif';
  import refresh_button from '@/assets/refresh-button.gif';
  import mega_giveaway from '@/assets/mega-giveaway.gif';
  import scocer_banner from '@/assets/soccer-betting-bg.jpg';
  import claim_angpao_now from "@/assets/claim-angpao-now.gif";
  import mahjiong_coming from "@/assets/mahjiong-coming.gif";
  import dragon_tiger_ranking from "@/assets/dragon-tiger-ranking.gif";
  import rescue_bonus_50000 from '@/assets/rescue-bonus-50000.gif';
    
  // Game Banners
  const games = ref([
    { 
      id: 'game1', 
      image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/6fb694be31e764c603e4b.gif', 
      alt: 'Game 1' 
    },
    { 
      id: 'game2', 
      image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/3a0490ce31e76786052d2.gif', 
      alt: 'Game 2' 
    },
    { 
      id: 'game3', 
      image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/ad72d5ce31e76745a0101.gif', 
      alt: 'Game 3' 
    },
    { 
      id: 'game4', 
      image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/876c29ce31e7618ae6f1d-1.gif', 
      alt: 'Game 4' 
    },
    { 
      id: 'game5', 
      image: 'http://tripleys19.sg-host.com/wp-content/uploads/2025/03/36242dbe31e76d7711255-3.gif', 
      alt: 'Game 5' 
    }
  ]);
  
  // Swiper instance for game marquee
  const gameMarquee = ref(null);
  const swiperInstance = ref(null);
  
  // Track current direction (true = forward, false = backward)
  const movingForward = ref(true);
  
  // Handle game click
  const handleGameClick = (gameId) => {
    const clickedGames = JSON.parse(localStorage.getItem('clickedGames') || '[]');
    const newClickedGame = {
      id: gameId,
      timestamp: Date.now()
    };
    
    const updatedClickedGames = [...clickedGames, newClickedGame]
      .slice(-20);
    
    localStorage.setItem('clickedGames', JSON.stringify(updatedClickedGames));
    
    console.log(`Game ${gameId} clicked`);
  };
  
  // Function to check slide position and reverse if needed
  const checkBoundaries = () => {
    if (!swiperInstance.value) return;
  
    const totalSlides = swiperInstance.value.slides.length;
    const currentIndex = swiperInstance.value.activeIndex;
    
    // If we're moving forward and reached the last slide
    if (movingForward.value && currentIndex >= totalSlides - 3) {
      console.log("Reached end, reversing direction");
      movingForward.value = false;
      swiperInstance.value.params.autoplay.reverseDirection = true;
      // No need to stop/start since we're using continuous movement
    }
    // If we're moving backward and reached the first slide
    else if (!movingForward.value && currentIndex <= 0) {
      console.log("Reached beginning, moving forward again");
      movingForward.value = true;
      swiperInstance.value.params.autoplay.reverseDirection = false;
      // No need to stop/start since we're using continuous movement
    }
  };
  
  // Slider Logic
  const slides = ref([
  { img: banner1, alt: 'Free Prizes Promotion' },
  { img: banner2, alt: 'RM50,000 Promotion' },
  { img: banner3, alt: '100% Bonus Promotion' },
  { img: banner4, alt: 'Claim Now Promotion' },
  { img: banner5, alt: 'More Bonuses Promotion' }
]);
  
  const currentSlide = ref(0);
  const progressPercent = ref(0);
  const autoplayInterval = ref(null);
  const progressInterval = ref(null);
  const autoplayDuration = 5000; // 5 seconds per slide
  const progressUpdateInterval = 50; // Update progress every 50ms
  
  // For highlighting cells in the transaction table
  const highlightedCells = ref({});
  
  // Transaction Table Logic
  const transactions = ref([
    { 
      topUpId: '60******25', 
      topUpAmount: 'RM10.00',
      withdrawId: '60******84', 
      withdrawAmount: 'RM108.00', 
      provider: 'PRAGMATIC' 
    },
    { 
      topUpId: '60******25',
      topUpAmount: 'RM10.00',
      withdrawId: '60******14', 
      withdrawAmount: 'RM110.00', 
      provider: 'VP' 
    },
    { 
      topUpId: '60******21', 
      topUpAmount: 'RM5.00',
      withdrawId: '60******27', 
      withdrawAmount: 'RM45.00', 
      provider: 'JILI' 
    },
    { 
      topUpId: '60******61', 
      topUpAmount: 'RM30.00',
      withdrawId: '60******36', 
      withdrawAmount: 'RM45.00', 
      provider: 'MEGA888' 
    },
    { 
      topUpId: '60******08', 
      topUpAmount: 'RM5.00',
      withdrawId: '60******97', 
      withdrawAmount: 'RM150.00', 
      provider: 'JILI' 
    }
  ]);
  
  // Helper functions for transactions
  const generateTransactionId = () => {
    return '60******' + Math.floor(Math.random() * 100).toString().padStart(2, '0');
  };
  
  const generateAmount = () => {
    const amount = Math.floor(Math.random() * 196) + 5;
    return Math.random() < 0.3 
      ? `RM${amount}.` + Math.floor(Math.random() * 100).toString().padStart(2, '0')
      : `RM${amount}.00`;
  };
  
  const providers = ['PRAGMATIC', 'VP', 'JILI', 'MEGA888', 'PUSSY888', 'JOKER', 'SPADEGAMING'];
  
  const getRandomProvider = () => {
    return providers[Math.floor(Math.random() * providers.length)];
  };
  
  const updateTransactionTable = () => {
    const numRowsToUpdate = Math.floor(Math.random() * 2) + 1;
    const rowsToUpdate = new Set();
  
    while (rowsToUpdate.size < numRowsToUpdate) {
      rowsToUpdate.add(Math.floor(Math.random() * transactions.value.length));
    }
  
    const updatedTransactions = [...transactions.value];
    const updatedHighlightedCells = { ...highlightedCells.value };
    
    rowsToUpdate.forEach(index => {
      const updateSide = Math.floor(Math.random() * 3);
      
      if (updateSide === 0 || updateSide === 2) {
        // Update TOP UP side
        updatedTransactions[index].topUpId = generateTransactionId();
        updatedTransactions[index].topUpAmount = generateAmount();
        
        // Highlight the updated top up cells
        updatedHighlightedCells['topUp-' + index] = true;
        
        // Remove highlight after animation completes
        setTimeout(() => {
          highlightedCells.value['topUp-' + index] = false;
        }, 1000);
      }
      
      if (updateSide === 1 || updateSide === 2) {
        // Update WITHDRAW side
        updatedTransactions[index].withdrawId = generateTransactionId();
        updatedTransactions[index].withdrawAmount = generateAmount();
        updatedTransactions[index].provider = getRandomProvider();
        
        // Highlight the updated withdraw cells
        updatedHighlightedCells['withdraw-' + index] = true;
        
        // Remove highlight after animation completes
        setTimeout(() => {
          highlightedCells.value['withdraw-' + index] = false;
        }, 1000);
      }
    });
  
    transactions.value = updatedTransactions;
    highlightedCells.value = updatedHighlightedCells;
  };
  
  // Slider Progress Logic
  const progressIncrement = computed(() => {
    return (100 / (autoplayDuration / progressUpdateInterval));
  });
  
  const startAutoplay = () => {
    stopAutoplay();
    progressPercent.value = 0;
    
    progressInterval.value = setInterval(() => {
      progressPercent.value += progressIncrement.value;
      
      if (progressPercent.value >= 100) {
        progressPercent.value = 100;
        clearInterval(progressInterval.value);
        nextSlide();
      }
    }, progressUpdateInterval);
  };
  
  const stopAutoplay = () => {
    if (autoplayInterval.value) {
      clearTimeout(autoplayInterval.value);
    }
    if (progressInterval.value) {
      clearInterval(progressInterval.value);
    }
  };
  
  const nextSlide = () => {
    currentSlide.value = (currentSlide.value + 1) % slides.value.length;
    startAutoplay();
  };
  
  const goToSlide = (index) => {
    currentSlide.value = index;
    startAutoplay();
  };
  
  // Lifecycle Hooks
  onMounted(() => {
    startAutoplay();
    
    // Start transaction updates
    setInterval(updateTransactionTable, 5000);
  
    // Ensure the ref is available
    nextTick(() => {
      if (gameMarquee.value) {
        swiperInstance.value = new Swiper(gameMarquee.value, {
          slidesPerView: 3,
          spaceBetween: 15,
          speed: 3000, // Slow continuous movement like a marquee
          allowTouchMove: true, // Disable manual swiping
      grabCursor: true,
          autoplay: {
            delay: 0, // No delay for continuous movement
            disableOnInteraction: false
          }
        });
    
        // Check boundaries on every slide change
        swiperInstance.value.on('slideChange', checkBoundaries);
      }
    });
  });
  
  // Clean up Swiper instance
  onUnmounted(() => {
    stopAutoplay();
  
    // Destroy Swiper instance
    if (swiperInstance.value) {
      swiperInstance.value.destroy();
    }
  });

// Add this with your other imports
const router = useRouter();

// Add a method to handle soccer betting click
const goToSoccer = () => {
  // Navigate to the soccer betting page
  router.push('/soccer');
};

const navigateToLogin = () => {
  router.push('/login');
};

const navigateToRegister = () => {
  router.push('/register');
};

// Mobile detection
const windowWidth = ref(window.innerWidth);
const isMobile = computed(() => windowWidth.value <= 468);
const isTablet = computed(() => windowWidth.value > 468 && windowWidth.value <= 768);
const isDesktop = computed(() => windowWidth.value > 768);

// Update window width on resize
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

// Setup resize listener
onMounted(() => {
  window.addEventListener('resize', handleResize);
});

// Clean up resize listener
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.homepage {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  align-items: stretch;
}

img {
  cursor: pointer;
}

.column-left, .column-center, .column-right {
  min-height: auto; /* Remove fixed min-height */
}

.column-left {
  width: 20%;
  background: rgba(0, 0, 0, .3);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.column-left img {
  width: 100%;
}

.column-center {
  width: 60%;
}

.column-right {
  width: 20%;
  background: rgba(0, 0, 0, .3);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.slider-container {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  overflow: hidden;
  font-family: Arial, sans-serif;
}

.slider-content {
  position: relative;
  width: 100%;
  aspect-ratio: 2.3/1;
}

.slides-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.slides {
  position: relative;
  width: 100%;
  height: 100%;
}

.slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slider-dots {
  position: absolute;
  bottom: 15px;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: background-color 0.3s;
}

.dot.active {
  background-color: white;
}

.slider-progress {
  position: relative;
  width: 100%;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
}

.progress-bar {
  height: 100%;
  background-color: #ffc107;
  transition: width 0.05s linear;
}

.s1-table {
  width: 100%;
  height: auto;
  margin: 0 auto;
}

.table-container {
  width: 100%;
  height: auto;
  margin: 0 auto;
  border-top: 1px solid #238aa1;
  border-left: 1px solid #238aa1;
  border-right: 1px solid #238aa1;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #238aa1;
  padding: 3px 5px;
}

.header-text {
  color: black;
  font-weight: 600;
  font-size: 12px;
  font-family: Poppin, sans-serif;
  font-weight: 900;
}

.live-indicator {
  display: flex;
  align-items: center;
  background-color: #ff0000;
  animation: blink 1.2s infinite;
  border-radius: 3px;
  padding: 1px 4px;
}

.live-text {
  color: #ffffff;
  font-weight: 500;
  font-size: 11px;
  margin-right: 5px;
}

.recording-status {
  width: 7px;
  height: 7px;
  background-color: #ffffff;
  border-radius: 40%;
}

@keyframes blink {
  0% { opacity: 1; }
  50% { opacity: 0; }
  100% { opacity: 1; }
}

.transaction-table {
  border-collapse: collapse;
  font-size: 11px;
  font-family: Poppin, sans-serif;
  padding: 3px 5px;
  width: 100%;
  table-layout: fixed;
}

.section-header {
  padding: 3px 5px;
  border: 1px solid #238aa1;
  text-align: left;
  word-wrap: break-word;
}

.topup-header {
  background-image: linear-gradient(to right, #8d8f11, #d7c965);
  color: #fff;
}

.withdraw-header {
  background-image: linear-gradient(to left, #374439, #28ab3f);
  color: #fff;
}

.transaction-row td {
  border: 1px solid #238aa1;
  text-align: left;
  word-wrap: none;
  padding: 3px 5px;
}

.transaction-id {
  color: black;
  text-align: left !important;
  width: 30%; /* Fixed width for transaction ID column */
}

.amount {
  color: red;
  text-align: right !important;
  width: 10% !important; /* Fixed width for amount column */
}

.provider {
  color: black;
  text-align: left !important;
  width: 20%; /* Fixed width for provider column */
}

.transaction-row {
  height: 22px;
  width: 100%;
}

.highlight {
  animation: highlight 1s ease-out;
}

@keyframes highlight {
  0% { background-color: rgba(255, 255, 0, 0.5); }
  100% { background-color: transparent; }
}

.button-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 10px; 
}

.button-sec {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
}

.button-left {
  width: 100%;
}

.button-left img {
  width: 100%;
  cursor: pointer;
}

.image-button img {
  max-width: 100%;
  height: auto;
  border-radius: 20px;
}

.dragon-tiger-ranking img {
  width: 100%;
  height: auto;
}

.game-marquee-container {
  width: 100%;
  margin: 10px 0;
}

.game-banner {
  width: 113.333px !important;
  margin-right: 15px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}

.game-banner img {
  width: 100%;
  display: block;
  border-radius: 8px;
}

.game-banners.swiper-wrapper {
  transition-timing-function: linear !important;
}

.right-image img {
  width: 100%;
  border-radius: 20px;
}

.login-register {
  background: linear-gradient(0deg, #f0f0f0, #f0f0f0);
    box-shadow: 2px 4px 20px rgb(14 14 14 / 61%);
    line-height: 23px;
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 13px;
    gap: 20px;
    display: flex;
    flex-direction: column;
}

.lr-button {
  display: flex;
  justify-content: center;
  align-items: center;
}

.lr-button img {
  width: 50%;
  height: auto;
}

.amount-management{
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px !important;
}

.amount-balance {
  width: 55%;
}

.amount-withdraw {
  width: 40%;
}

.amount-balance p {
  font-size: 11px;
}

.amount-balance h2 {
  color:gold; 
}

.amount-withdraw img {
  width: 100%;
}

.soccer-betting img{
    width: 100%;
    border-radius: 8px;
}

.latest-game-tips img{
  width: 100%;
  border-radius: 20px;
}

/* Tablet Styles (469px - 768px) */
@media screen and (min-width: 469px) and (max-width: 768px) {
  .homepage {
    flex-wrap: wrap;
  }
  
  .column-left {
    width: 100%;
    order: 1;
    padding: 8px;
    background-color: white;
  }
  
  .column-center {
    width: 100%;
    order: 2;
    background-color: white;
  }
  
  .column-right {
    width: 100%;
    order: 3;
    padding: 8px;
    background-color: white;
  }
  
  /* Adjust game banners for tablet */
  .game-banner {
    width: calc(33.333% - 10px) !important;
  }
  
  /* Button adjustments */
  .button-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  
  .button-sec {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  
  /* Transaction table adjustments */
  .transaction-table {
    font-size: 10px;
  }
  
  /* Login/Register area adjustments */
  .amount-management {
    gap: 10px !important;
  }
  
  .amount-balance, .amount-withdraw {
    width: 100%;
  }
  
  .lr-button img {
    width: 45%;
  }
}

/* Mobile Styles (max-width: 468px) */
@media screen and (max-width: 468px) {
  .homepage {
    flex-direction: column;
  }
  
  .column-left, .column-center, .column-right {
    width: 100%;
    padding: 5px;
  }
  
  .column-left {
    order: 1;
    background-color: white;
  }
  
  .column-center {
    order: 2;
    background-color: white;
  }
  
  .column-right {
    order: 3;
    background-color: white;
  }
  
  /* Slider adjustments */
  .slider-content {
    aspect-ratio: 1.8/1;
  }
  
  .slider-dots {
    bottom: 5px;
  }
  
  .dot {
    width: 6px;
    height: 6px;
  }
  
  /* Transaction table adjustments */
  .transaction-table {
    font-size: 9px;
  }
  
  .header-text {
    font-size: 10px;
  }
  
  .transaction-row {
    height: 18px;
  }
  
  /* Button section adjustments */
  .button-section {
    flex-direction: column;
    gap: 5px;
  }
  
  .button-sec {
    flex-direction: row;
  }
  
  /* Game carousel adjustments */
  .game-banner {
    width: 105px !important;
  }
  
  /* Login/Register area adjustments */
  .lr-button {
    justify-content: space-between;
  }
  
  .amount-management {
    gap: 10px !important;
  }
  
  .amount-balance, .amount-withdraw {
    width: 100%;
  }
  
  .amount-balance p {
    font-size: 11px;
    margin: 2px 0;
  }
  
  .amount-balance h2 {
    font-size: 18px;
    margin: 5px 0;
  }
  
  .amount-withdraw {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
  }
  
  .amount-withdraw img {
    width: 90%;
  }
}
</style>