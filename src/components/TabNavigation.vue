<template>
  <div class="tab-navigation" :class="{ 'mobile': isMobile }">
    <!-- Mobile Carousel with Arrows -->
    <div v-if="isMobile" class="tab-carousel">
      <!-- Left Navigation Arrow -->
      <div class="nav-arrow left-arrow" @click="scrollTabs('left')" :class="{ 'disabled': isAtStart }">
        <span>&#10094;</span>
      </div>
      
      <!-- Tab Header Container -->
      <div class="tab-header-container">
        <div class="tab-header" ref="tabHeader">
          <div 
            v-for="tab in tabs" 
            :key="tab.id" 
            class="tab-item"
            :class="{ 'active': activeTab === tab.id }"
            @click="setActiveTab(tab.id)"
          >
            <img :src="activeTab === tab.id ? tab.activeIcon : tab.icon" :alt="tab.name">
          </div>
        </div>
      </div>
      
      <!-- Right Navigation Arrow -->
      <div class="nav-arrow right-arrow" @click="scrollTabs('right')" :class="{ 'disabled': isAtEnd }">
        <span>&#10095;</span>
      </div>
    </div>
    
    <!-- Desktop Full Tab Header -->
    <div v-else class="desktop-tab-header">
      <div 
        v-for="tab in tabs" 
        :key="tab.id" 
        class="tab-item"
        :class="{ 'active': activeTab === tab.id }"
        @click="setActiveTab(tab.id)"
      >
        <img :src="activeTab === tab.id ? tab.activeIcon : tab.icon" :alt="tab.name">
        <span>{{ tab.name }}</span>
      </div>
    </div>
    
    <div class="tab-content">
      <component :is="currentTabComponent" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, onMounted, onUnmounted, nextTick } from 'vue';

// Mobile detection
const windowWidth = ref(window.innerWidth);
const isMobile = computed(() => windowWidth.value <= 468);
const tabHeader = ref(null);
const visibleTabsCount = 4; // Show 4 tabs at a time on mobile
const isAtStart = ref(true);
const isAtEnd = ref(false);

// Handle window resize for responsive behavior
const handleResize = () => {
  windowWidth.value = window.innerWidth;
  nextTick(() => {
    if (isMobile.value && tabHeader.value) {
      updateScrollArrows();
    }
  });
};

// Import tab icons
import slotIcon from '@/assets/slot-icon.png';
import slotActiveIcon from '@/assets/slot-active-icon.png';
import eventIcon from '@/assets/event-icon.png';
import eventActiveIcon from '@/assets/event-active-icon.gif';
import hotGameIcon from '@/assets/hot-game-icon.png';
import hotGameActiveIcon from '@/assets/hot-game-active-icon.png';
import powerIcon from '@/assets/power-icon.png';
import powerActiveIcon from '@/assets/power-active-icon.png';
import liveGameIcon from '@/assets/live-game-icon.png';
import liveGameActiveIcon from '@/assets/live-game-active-icon.png';
import sportsbookIcon from '@/assets/sportsbook-icon.png';
import sportsbookActiveIcon from '@/assets/sportsbook-active-icon.png';
import fishIcon from '@/assets/fish-icon.png';
import fishActiveIcon from '@/assets/fish-active-icon.png';

// Define tabs with their icons
const tabs = [
  { 
    id: 'slot', 
    name: 'SLOT GAME', 
    icon: slotIcon, 
    activeIcon: slotActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/SlotTab.vue'))
  },
  { 
    id: 'event', 
    name: 'EVENT GAME', 
    icon: eventIcon, 
    activeIcon: eventActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/EventTab.vue'))
  },
  { 
    id: 'hot', 
    name: 'HOT GAME', 
    icon: hotGameIcon, 
    activeIcon: hotGameActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/JiliTab.vue'))
  },
  { 
    id: 'power', 
    name: 'POWER', 
    icon: powerIcon, 
    activeIcon: powerActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/PowerTab.vue'))
  },
  { 
    id: 'live', 
    name: 'LIVE GAME', 
    icon: liveGameIcon, 
    activeIcon: liveGameActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/LiveGameTab.vue'))
  },
  { 
    id: 'sportsbook', 
    name: 'SPORTSBOOK', 
    icon: sportsbookIcon, 
    activeIcon: sportsbookActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/SportsbookTab.vue'))
  },
  { 
    id: 'fish', 
    name: 'FISH', 
    icon: fishIcon, 
    activeIcon: fishActiveIcon,
    component: defineAsyncComponent(() => import('@/components/tabs/FishGameTab.vue'))
  }
];

// Active tab state
const activeTab = ref('slot'); // Default active tab

// Update the scroll arrows state
const updateScrollArrows = () => {
  if (!tabHeader.value) return;
  
  const { scrollLeft, scrollWidth, clientWidth } = tabHeader.value;
  isAtStart.value = scrollLeft <= 0;
  isAtEnd.value = scrollLeft + clientWidth >= scrollWidth - 5; // 5px tolerance
};

// Scroll the tabs left or right
const scrollTabs = (direction) => {
  if (!tabHeader.value) return;
  
  const tabWidth = tabHeader.value.clientWidth / visibleTabsCount;
  const scrollAmount = tabWidth * (direction === 'left' ? -1 : 1);
  
  tabHeader.value.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
  
  // Update the arrows after scrolling
  setTimeout(() => {
    updateScrollArrows();
  }, 300); // After the scroll animation completes
};

// Function to change active tab
const setActiveTab = (tabId) => {
  activeTab.value = tabId;
  
  // Scroll to the selected tab if on mobile
  if (isMobile.value) {
    nextTick(() => {
      if (tabHeader.value) {
        const tabItems = Array.from(tabHeader.value.children);
        const selectedTabIndex = tabs.findIndex(tab => tab.id === tabId);
        
        if (selectedTabIndex >= 0) {
          const selectedTab = tabItems[selectedTabIndex];
          const tabWidth = tabHeader.value.clientWidth / visibleTabsCount;
          
          // Calculate which "page" the tab is on
          const page = Math.floor(selectedTabIndex / visibleTabsCount);
          const scrollPosition = page * (tabWidth * visibleTabsCount);
          
          tabHeader.value.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
          
          setTimeout(() => {
            updateScrollArrows();
          }, 300);
        }
      }
    });
  }
};

// Compute the current component to display
const currentTabComponent = computed(() => {
  const tab = tabs.find(t => t.id === activeTab.value);
  return tab ? tab.component : null;
});

// Add scroll event listener to update arrows
const handleScroll = () => {
  updateScrollArrows();
};

// Lifecycle hooks
onMounted(() => {
  window.addEventListener('resize', handleResize);
  
  if (isMobile.value && tabHeader.value) {
    tabHeader.value.addEventListener('scroll', handleScroll);
    
    // Initial update of arrows
    nextTick(() => {
      updateScrollArrows();
    });
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  
  if (tabHeader.value) {
    tabHeader.value.removeEventListener('scroll', handleScroll);
  }
});
</script>

<style scoped>
.tab-navigation {
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  padding: 10px;
  min-height: 100vh;
}

/* Desktop Full Tab Header */
.desktop-tab-header {
  display: flex;
  padding: 5px;
  justify-content: flex-start;
  flex-wrap: nowrap;
  overflow-x: visible;
}

.desktop-tab-header .tab-item {
  width: 12%;
  padding: 8px;
  flex-shrink: 0;
}

/* Mobile Carousel */
.tab-carousel {
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
}

.tab-header-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.tab-header {
  display: flex;
  padding: 5px;
  overflow-x: auto;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Hide scrollbar Firefox */
  -ms-overflow-style: none; /* Hide scrollbar IE/Edge */
}

/* Hide scrollbar WebKit browsers */
.tab-header::-webkit-scrollbar {
  display: none;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  text-align: center;
}

/* Mobile specific tab item */
.tab-carousel .tab-item {
  flex: 0 0 calc(100% / 4); /* Exactly 4 tabs visible */
  max-width: calc(100% / 4);
}

.tab-item.active {
  background: rgba(255, 255, 255, 0.1);
}

.tab-item img {
  width: 100%;
  max-width: 120px;
  margin-bottom: 5px;
}

.tab-item span {
  font-size: 11px;
  color: #fff;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  width: 100%;
}

.nav-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  z-index: 10;
  transition: all 0.3s ease;
}

.nav-arrow.left-arrow {
  left: 0;
}

.nav-arrow.right-arrow {
  right: 0;
}

.nav-arrow.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.nav-arrow:not(.disabled):hover {
  background: rgba(0, 0, 0, 0.7);
}

.tab-content {
  padding: 0px;
  min-height: 300px;
}

/* Mobile styles */
@media screen and (max-width: 468px) {
  .tab-navigation {
    min-height: auto;
    padding: 5px;
  }
  
  .tab-item {
    padding: 5px;
  }
  
  .tab-item img {
    max-width: 80px;
  }
  
  .tab-content {
    padding: 0;
    min-height: auto;
  }
  
  .nav-arrow {
    width: 25px;
    height: 25px;
  }
}
</style>