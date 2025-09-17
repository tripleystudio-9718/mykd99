<!-- src/App.vue -->
<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import stickyBar from "@/components/stickyBar.vue";
import loading from "@/components/loading.vue";
import popup from "@/components/Popup.vue";
import headerImage from "@/assets/header-partnership.png";
import home_nav from "@/assets/home-nav.gif";
import home_active_nav from "@/assets/home-active-nav.gif";
import history_nav from "@/assets/history-nav.gif";
import promo_nav from "@/assets/promo-nav.gif";
import promo_active_nav from "@/assets/promo-active-nav.gif";
import chat_nav from "@/assets/chat-nav.gif";
import chat_active_nav from "@/assets/chat-active-nav.gif";
import settings_nav from "@/assets/settings-nav.gif";
import logoImage from "@/assets/logo.gif";
import whatsapps_side_stickers from "@/assets/whatsapps-side-stickers.png";
import telegram_side_stickers from "@/assets/telegram-side-stickers.gif";
import save_links from "@/assets/save-links.png";
import squeen_666 from "@/assets/squeen-666.png";
import google_translate from "@/assets/google_translate_icon.png";

const router = useRouter();
const route = useRoute();
// Track whether the popup has been shown
const showPopup = ref(false);

watch(
  () => route.path,
  () => {
    // Get the main content element
    const mainContent = document.querySelector('main');
    
    // Reset scroll position to top
    if (mainContent) {
      mainContent.scrollTo({
        top: 0,
        behavior: 'instant' // Use 'smooth' for animated scrolling
      });
    }
  }
);
// Check if it's the homepage and if the popup has been shown before
onMounted(() => {
  const isHomepage = window.location.pathname === '/'; // Check if it's the homepage
  const popupShown = localStorage.getItem('popupShown');

  if (isHomepage && !popupShown) {
    showPopup.value = true; // Show popup if it's the homepage and not shown before
  }
});

// Function to close the popup and store the state in localStorage
const handleClosePopup = () => {
  showPopup.value = false;
  localStorage.setItem('popupShown', 'true'); // Set the flag in localStorage to prevent showing it again
};

const navigateToRegister = () => {
  router.push('/register');
};
</script>

<template>
  <loading />
  <div v-if="showPopup">
    <popup @close="handleClosePopup" /> <!-- Your Popup component -->
  </div>
  <div class="app-container">
    <div class="floating-tips">
      <a @click="navigateToRegister" style="cursor: pointer;">
        <img :src="whatsapps_side_stickers" class="whatsapps" alt="whatsapps" />
      </a>
      <a href="https://t.me/wbvvipangpau" target="_blank">
        <img :src="telegram_side_stickers" class="telegram" alt="telegram" />
      </a>
    </div>

    <div class="floating-bsg">
      <a @click="navigateToRegister" style="cursor: pointer;">
        <img :src="save_links" alt="telegram" />
      </a>
    </div>
    <div class="floating-sqg">
      <a @click="navigateToRegister" style="cursor: pointer;">
        <img :src="squeen_666" alt="telegram" />
      </a>
    </div>

    <stickyBar />

    <div class="top-header">
      <header>
        <div>
          <div class="heading">
            <div class="partner-left">
              <router-link to="/">
                <a @click="navigate" class="nav-link"> </a>
                <img :src="headerImage" alt="Partnership Image" />
              </router-link>
            </div>
            <div class="logo-center">
              <router-link to="/">
                <a @click="navigate" class="nav-link"> </a>
                <img :src="logoImage" alt="Logo" />
              </router-link>
            </div>
            <div class="google-translate">
              <img :src="google_translate" alt="google translate" @click="navigateToRegister"/>
            </div>
          </div>
        </div>
      </header>

      <div class="marquee-text">
        <marquee>
          MyKad99 Asia Biggest Online Casino | Slot Game | Live Game |
          Sportsbook | Lottery 🥉AUTO EWALLET is back online, please try our
          Ewallet deposit without scan QR CODE! Super fast! 🏆We highly
          recommend deposit using ''AUTO Ewallet'' [TouchnGo, Boostpay, Grabpay,
          Shopeepay, Duitnow, VISA card, Master card, Credit card]. NO SCAM, NO
          WAITING, NO SCAN QR. 🎁🎁🎁 Earn extra income at here just click
          "SHARE" button to your friends, the more you SHARE the more you
          GET!😘😘😘
        </marquee>
      </div>
    </div>

    <main>
      <router-view />
    </main>

    <footer>
      <nav>
        <ul>
          <li>
            <router-link to="/" custom v-slot="{ isActive, navigate }">
              <a
                @click="navigate"
                class="nav-link"
                :class="{ active: isActive }"
              >
                <img
                  v-if="isActive"
                  :src="home_active_nav"
                  alt="Home"
                  class="nav-icon"
                />
                <img v-else :src="home_nav" alt="Home" class="nav-icon" />
              </a>
            </router-link>
          </li>
          <li>
            <router-link to="/register" custom v-slot="{ isActive, navigate }">
            <a
                @click="navigate"
                class="nav-link"
                :class="{ active: isActive }"
              >
              <img :src="history_nav" alt="history" class="nav-icon" />
            </a>
          </router-link>
          </li>
          <li>
            <router-link to="/promo" custom v-slot="{ isActive, navigate }">
              <a
                @click="navigate"
                class="nav-link"
                :class="{ active: isActive }"
              >
                <div class="nav-icon-container">
                  <img
                    v-if="isActive"
                    :src="promo_active_nav"
                    alt="promo"
                    class="nav-icon"
                  />
                  <img v-else :src="promo_nav" alt="promo" class="nav-icon" />
                  <span class="notification-badge">1</span>
                </div>
              </a>
            </router-link>
          </li>
          <li>
            <router-link to="/chat" custom v-slot="{ isActive, navigate }">
              <a
                @click="navigate"
                class="nav-link"
                :class="{ active: isActive }"
              >
                <div class="nav-icon-container">
                  <img
                    v-if="isActive"
                    :src="chat_active_nav"
                    alt="chat"
                    class="nav-icon"
                  />
                  <img v-else :src="chat_nav" alt="chat" class="nav-icon" />
                  <span class="notification-badge">1</span>
                </div>
              </a>
            </router-link>
          </li>
          <li>
            <router-link to="/register" custom v-slot="{ isActive, navigate }">
              <a
                  @click="navigate"
                  class="nav-link"
                  :class="{ active: isActive }"
                >
                <img :src="settings_nav" alt="history" class="nav-icon" />
              </a>
            </router-link>
          </li>
        </ul>
      </nav>
    </footer>
  </div>
</template>

<style>
/* Reset styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  min-height: 100vh;
  width: 100%;
  overflow: hidden !important; /* Prevent scrolling on the body */
  font-family: "Montserrat", sans-serif;
}

/* Container styles */
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh; /* Exactly viewport height */
  width: 100%;
  overflow: hidden !important; /* No overflow at container level */
}

img {
  cursor: pointer;
}

.top-header {
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
}

/* Header styles */
header {
  z-index: 2;
  background-color: #fff;
  padding: 0 15px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-image: url("@/assets/hari-raya-header-banner.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  visibility: visible;
}

.heading {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.marquee-text {
  color: black;
  font-family: "Montserrat", sans-serif;
  background-color: #ffd43c;
  border-bottom: 1px solid black;
  font-size: 11px;
}

.marquee-text marquee {
  margin-top: 5px;
}

.partner-left img {
  width: 50px;
  height: 50px;
}

.logo-center img {
  width: 120px;
  height: 50px;
}

.google-translate img {
  width: 50px;
  height: auto;
}

/* Main content styles */
main {
  top: 70px; /* height of header */
  bottom: 70px; /* height of footer */
  left: 0;
  right: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background-image: url("@/assets/background-img.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
}

/* Hide scrollbar but keep scrolling functionality */
main::-webkit-scrollbar {
  display: none !important; /* Chrome, Safari and Opera */
}

/* Footer styles */
footer {
  position: sticky;
  bottom: 0;
  z-index: 10;
  width: 100%;
  background-color: #20bcbc;
  color: white;
  text-align: center;
  height: 50px;
  box-shadow: 0 -1px 5px rgba(0, 0, 0, 1);
}

footer ul {
  list-style: none;
  display: flex;
  justify-content: center;
  align-items: center;
}

footer li {
  display: inline-block;
  margin: 0 10px;
  width: 20%;
  cursor: pointer;
}

.nav-link img {
  width: 60px;
  height: auto;
}

footer a {
  color: white;
  text-decoration: none;
}

.floating-tips {
  width: 44px; /* Increased to accommodate the wider telegram icon */
  position: fixed;
  bottom: 358px;
  right: 0px;
  z-index: 1000;
  animation: movemove 30s infinite;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

@keyframes movemove {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-180px);
  }
  100% {
    transform: translateY(0); /* Fixed: was missing 'px' */
  }
}

.whatsapp-link {
  position: relative;
  right: 9px; /* Adjust this value to move the WhatsApp icon */
  display: block;
}

.whatsapps {
  width: 35px;
  display: block;
}

.telegram {
  width: 44px;
  display: block;
}

.floating-bsg {
  position: fixed;
  width: 25px;
  bottom: 245px;
  z-index: 1000;
  right: 0px;
}

.floating-sqg {
  position: fixed;
  width: 25px;
  bottom: 133px;
  z-index: 1000;
  right: 0px;
}

.floating-bsg img,
.floating-sqg img {
  width: 25px;
}

.nav-icon-container {
  position: relative;
  display: inline-block;
}

.notification-badge {
  position: absolute;
  top: 5px;
  right: -7px;
  background-color: #FF6700;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  font-weight: bold;
}

@media screen and (min-width: 469px) and (max-width: 768px) {
  header {
    background-image: none !important;
    background: none !important;
    background-color: #28bcbc !important;
    margin: 76px 0;
  }
  .partner-left img {
    height: 35px;
    width: auto;
  }

  .logo-center img {
    height: 46px;
    width: auto;
  }

  .google-translate img {
    height: 40px;
    width: auto;
  }

  footer {
    margin-bottom: 55px;
  }

  .notification-badge {
    width: 18px;
    height: 18px;
    font-size: 10px;
    top: 50px;
    right: 0;
  }
}

@media screen and (max-width: 480px) {
  header {
    background-image: none !important;
    background: none !important;
    background-color: #28bcbc !important;
  }

  .partner-left img {
    height: 35px;
    width: auto;
  }

  .logo-center img {
    height: 46px;
    width: auto;
  }

  .google-translate img {
    height: 40px;
    width: auto;
  }

  .floating-tips {
    bottom: 300px;
    animation: movemove 10s infinite;
  }

  .floating-bsg {
    bottom: 200px;
  }

  .floating-sqg {
    bottom: 90px;
  }

  @keyframes movemove {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-40px);
    }
    100% {
      transform: translateY(0);
    }
  }

  main {
    padding-top: 80px;
    padding-bottom: 140px;
  }

  .top-header {
    position: fixed;
    height: 70px;
  }

  footer {
    position: fixed;
  }
}
</style>
