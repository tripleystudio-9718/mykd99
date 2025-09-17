<template>
  <div class="read-more">
    <div class="read-more__content">
      <!-- Left Section -->
      <div class="read-more__left">
        <div class="read-more__title">LESEN PERMAINAN</div>
        <div class="read-more__license">
          <img :src="lesenPermainan" alt="Squeen Group Logo">
        </div>
        
        <div class="read-more__title read-more__responsible-title">RESPONSIBLE GAMING</div>
        <div class="read-more__responsible">
          <img :src="gamingResponsible" alt="Responsible Gaming">
        </div>
        
        <div class="read-more__info">
          <p class="info_title">MYKAD99: The Most Trusted Online Casino Malaysia</p>
          <p>Platform For Free Credit Slots And MEGA888 Slot Games</p>
        </div>
      </div>
      
      <!-- Right Section -->
      <div class="read-more__right">
        <div class="read-more__title">IKUT KAMI</div>
        <div class="read-more__social">
          <a href="#" class="read-more__social-link">
            <img :src="facebookIcon" alt="Facebook" @click="navigateToRegister">
          </a>
          <a href="#" class="read-more__social-link">
            <img :src="telegramIcon" alt="Telegram" @click="navigateToTelegram">
          </a>
          <a href="#" class="read-more__social-link">
            <img :src="instagramIcon" alt="Instagram" @click="navigateToRegister">
          </a>
        </div>
        
        <div class="read-more__title">PENSIJILAN</div>
        <div class="read-more__certification">
          <img :src="certificationImage" alt="Certifications" class="read-more__cert-img">
        </div>
      </div>
    </div>
    
    <!-- Main content section -->
    <div class="read-more__expanded-content">
      <div class="read-more__expanded-section">
        <h1>MyKad99: Trusted Online Casino Malaysia in 2025</h1>
        <p>The <strong>trusted online casino Malaysia</strong> platform MyKad99 offers secure login with generous free credit rewards along with a smooth gaming experience. Let's check out why thousands of active players will choose Mykad99.</p>
        
        <h2>How MyKad99 Is Better Than Others</h2>
        <p>The monthly search count at Mykad99 now exceeds <strong>50K</strong>, thus making it a notable entity. MyKad99 continues to rise in popularity in the <strong>Malaysia online casino </strong>sector because of its rapid growth.</p>
        <ul class="feature-list">
          <li>
            <span>Players can easily access through several domains such as <a href="https://www.winboxmykd99.com/register">www.winboxmykd99.com</a></span>
          </li>
          <li>
            <span>Seamless Mykad99 login on Android & iOS</span>
          </li>
          <li>
            <span>Attractive promotions including <strong>free credit</strong></span>
          </li>
          <li>
            <span>The site provides SSL secure endpoints to protect user data</span>
          </li>
        </ul>

        <h2>Top Slot Games & Providers at MyKad99</h2>
        <p>The best aspect of MyKad99 as the leading <strong>slot casino online Malaysia</strong> reveals itself through its wide selection of games and first-rate game providers, for example:</p>
        <ul class="feature-list">
          <li>
            <span><strong>Mega888 –</strong> A legendary name in the online casino Malaysia world, available in multiple app formats</span>
          </li>
          <li>
            <span><strong>918Kiss –</strong> Renowned for its high-quality slot graphics and big win potential</span>
          </li>
          <li>
            <span><strong>Pussy888 –</strong> Colorful themes and generous payouts</span>
          </li>
          <li>
            <span><strong>Playstar</strong>, <strong>KA Gaming</strong>, and <strong>Habanero –</strong> Trusted providers delivering unique gaming experiences</span>
          </li>
          <li>
            <span><strong>JOKER –</strong> A hot favorite in 2025 for action-packed slot gameplay</span>
          </li>
        </ul>

        <h2>Access Official MyKad99 Login Portal</h2>
        <p>There are a few official Mykad99 login portals you can use to access your account securely:</p>
        <ul class="feature-list">
          <li>
            <span><strong>mykad99 net login</strong> is the main access portal</span>
          </li>
          <li>
            <span><strong>mykad99 com login</strong> is the alternative</span>
          </li>
          <li>
            <span><strong>mykad99.net</strong> used for general information and redirection</span>
          </li>
        </ul>
        <p>Always make sure you're visiting the official sites to avoid scams.</p>
        
        <h2>Latest Mykad99 Free Credit Offers</h2>
        <p>Here are some of the <strong>current MyKad99 free credit promos:</strong></p>
        <ul class="feature-list">
          <li>
            <span><strong>New Register Free RM30 –</strong> Just sign up and claim instantly</span>
          </li>
          <li>
            <span><strong>Free Credit 365 Hari RM12 –</strong> Daily login = daily bonus!</span>
          </li>
          <li>
            <span><strong>Daily Apps Bonus RM5 –</strong> Claimable when playing via the official app</span>
          </li>
          <li>
            <span><strong>New Apps Free RM5 –</strong> Try new app-based games and enjoy instant credit</span>
          </li>
        </ul>
        <p>These bonuses are perfect for those exploring <strong>Malaysia online casino</strong> platforms for the first time.</p>

        <h2>Gaming Experience Beyond Slots</h2>
        <p>Apart from slot games, <strong> MyKad99</strong> also offers:</p>
        <ul class="feature-list">
          <li>
            <span><strong>Live Games –</strong> Real dealers for Baccarat, Blackjack & Roulette</span>
          </li>
          <li>
            <span><strong>Sportsbook –</strong> Bet on international and local matches</span>
          </li>
          <li>
            <span><strong>Fish Shooting –</strong> Action-packed, arcade-style gameplay</span>
          </li>
          <li>
            <span><strong>Event & Hot Games –</strong> Time-limited tournaments and trending games</span>
          </li>
        </ul>

        <h2>Join MyKad99 Online Casino Now!</h2>
        <p>Whether you're an experienced player or just starting your <a href="https://www.winboxmykd99.com/register">online casino Malaysia</a> journey, MyKad99 offers everything you need. Create your account and claim your Free Credit RM30 now!</p>
      </div>
    </div>
    
    <div class="read-more__copyright">
      2025 SQUEEN668 © ALL RIGHTS RESERVED.
    </div>
  </div>
</template>

<script setup>
// Import the images dynamically
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import lesenPermainan from "@/assets/lesen-permainan.png";
import gamingResponsible from "@/assets/gaming-responsible.png";
import facebookIcon from "@/assets/facebook-icon.png";
import telegramIcon from "@/assets/telegram-icon.png";
import instagramIcon from "@/assets/instagram-icon.png";
import certificationImage from "@/assets/certification.png";

const router = useRouter();

const navigateToRegister = () => {
  router.push('/register');
};

const navigateToTelegram = () => {
  window.open('https://t.me/wbvvipangpau', '_blank');
};
</script>

<style scoped>
.read-more {
  padding: 20px;
  font-family: Arial, sans-serif;
  color: #000;
  max-width: 720px;
  margin: 0 auto;
  box-sizing: border-box;
}

.read-more__content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.read-more__left, .read-more__right {
  flex: 1;
  min-width: 300px;
}

.read-more__title {
  font-weight: bold;
  margin-bottom: 15px;
  font-size: 16px;
}

.read-more__responsible-title {
  margin-top: 25px;
}

.read-more__license {
  display: inline-block;
  margin-bottom: 15px;
}

.read-more__license img {
  max-width: 150px;
  height: auto;
}

.read-more__responsible {
  margin-bottom: 25px;
}

.read-more__responsible img {
  max-width: 170px;
  height: auto;
}

.read-more__info {
  margin-bottom: 20px;
}

.info_title {
  font-size: 14px !important;
  font-weight: bold;
  margin-bottom: 10px;
}

.read-more__info p {
  font-size: 12px;
  margin: 0;
}

.read-more__expanded-content {
  margin-top: 20px;
  padding-top: 20px;
}

.read-more__expanded-section h1 {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
}

.read-more__expanded-section h2 {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
}

.read-more__expanded-section p {
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
}

.feature-list {
  list-style-type: disc;
  padding-left: 20px;
  margin: 0 0 20px 0;
  font-size: 14px;
}

.feature-list li {
  display: list-item;
  margin-bottom: 12px;
  padding-left: 10px;
}

.read-more__social {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.read-more__social-link img {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  animation: pulse 1.5s infinite ease-in-out;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.read-more__certification {
  margin-bottom: 15px;
}

.read-more__cert-img {
  max-width: 100%;
  height: auto;
}

.read-more__copyright {
  text-align: center;
  font-size: 12px;
  margin-top: 20px;
  padding-top: 15px;
}

@media (max-width: 720px) {
  .read-more__content {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .read-more__left, .read-more__right {
    min-width: 100%;
  }
}
</style>