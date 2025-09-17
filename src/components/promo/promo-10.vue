<template> 
    <div class="promo-10">
        <img :src="cuci_setiap_hari_semasa_tidur" alt="unlimited event bonus">
    </div>
    <div v-if="isMobile" class="promo-10-1">
        <img :src="join_telegram" alt="unlimited event bonus" @click="showPopup('untung_cuci')">
    </div>
    <div v-if="isMobile" class="promo-10-1">
        <img :src="welcome_bonus" alt="unlimited event bonus" @click="showPopup('grand_opening')">
    </div>
    <div v-if="isMobile" class="promo-10-1">
        <img :src="rescue_bonus_p" alt="unlimited event bonus" @click="showPopup('adults_only')">
    </div>
    <div v-if="!isMobile" class="promo-10-1">
        <img :src="join_telegram" alt="unlimited event bonus" @click="showPopup('untung_cuci')">
        <img :src="welcome_bonus" alt="unlimited event bonus" @click="showPopup('grand_opening')">
    </div>
    <div v-if="!isMobile" class="promo-10-1">
        <img :src="rescue_bonus_p" alt="unlimited event bonus" @click="showPopup('adults_only')">
    </div>

    <!-- Popup Modal -->
    <transition name="fade">
        <div v-if="showModal" class="popup" @click.self="closePopup">
            <div class="popup-content" @click.stop>
                <div v-if="popupContent === 'untung_cuci'">
                    <div class="pop">
                        <h1>SQUEEN 688 PARTNERSHIP</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR?</p>
                        <p>Keperluan</p>
                        <ul class="keperluan">
                        </ul>
                        <div class="partnership">
                            <div class="partnership_banner"> <img :src="partnership_banner" alt="Provider 3" /> </div>
                            <div class="bottom-line-2"></div>
                            <div class="partnership-content">
                                <div class="partner-row">
                                    <div class="partner-item">
                                        <img :src="squeen668" alt="SQUEEN668">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="marimari444" alt="MARIMARI444">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="cuci5g" alt="5GCUCI">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="oren33" alt="OREN33">

                                    </div>
                                </div>
                                
                                <div class="partner-row">
                                    <div class="partner-item">
                                        <img :src="ongcuci" alt="ONGCUCI">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="woc44" alt="WOC44">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="waja33" alt="WAJA33">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="spinngo" alt="SPINNGO">

                                    </div>
                                </div>
                                
                                <div class="partner-row">
                                    <div class="partner-item">
                                        <img :src="mykad99" alt="MYKAD99">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="lepak44" alt="LEPAK44">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="ipayung44" alt="IPAYUNG44">
   
                                    </div>
                                    <div class="partner-item">
                                        <img :src="merah44" alt="MERAH44">

                                    </div>
                                </div>
                                
                                <div class="partner-row">
                                    <div class="partner-item">
                                        <img :src="hijau44" alt="HIJAU44">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="ez4club" alt="EZ4CLUB">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="pscuci" alt="PSCUCI">

                                    </div>
                                    <div class="partner-item">
                                        <img :src="m2cuci" alt="M2CUCI">

                                    </div>
                                </div>
                                
                                <div class="footer-text">
                                    <p class="trusted-text">MOST TRUSTED ONLINE CASINO MALAYSIA 2024</p>
                                    <p class="copyright-text">SQUEEN668 © GROUP ALL RIGHT RESERVED</p>
                                    <p class="copyright-text-1">Squeen668 Group is the most trusted Malaysia online casino group, the geographical region of Malaysia having a customer base of over a million users. We not only in the list of top online casinos of 2024, we also considered to be one of the best casino online in Malaysia.</p>
                                    <p class="warning-text">Beware Of Scam: Other Company Not in Listed Are Not Our Copyright Company</p>
                                </div>
                            </div>
                        </div>
                        <div class="btn">
                            <div class="button tutup" @click="closePopup">Tutup</div>
                            <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
                        </div>
                    </div>
                </div>
                <div v-if="popupContent === 'grand_opening'">
                    <div class="pop">
                      <h1>Grand Opening</h1>
                      <div class="bottom-line"></div>
                      
                      <p>Claim Free BONUS MYR ?</p>
                      <p>Keperluan</p>
                      <ul class="keperluan">
                        <li>Join Telegram Free TnC Anggau RM288 <span class="daftar-link">Daftar</span></li>
                        <li>Join Telegram for Game Tips Winning <span class="daftar-link">Daftar</span></li>
                      </ul>
                      
                      <div class="m2cuci-banner">
                        <img :src="m2cuci_banner" alt="M2CUCI Banner">
                      </div>
                      
                      <div class="weekly-commission">
                        <img :src="weekly_commission" alt="Weekly Commission">
                      </div>
                      
                      <div class="grand-opening-info">
                        <div class="opening-title">GRAND OPENNING</div>
                        <div class="opening-time">31-03-2025 (12:00A.M.)</div>
                        
                        <div class="website-links">
                          <a href="https://M2cuci.Shop/" class="site-link">Https://M2cuci.Shop/</a>
                          <a href="https://M2cuci.Online/" class="site-link">Https://M2cuci.Online/</a>
                          <a href="https://M2cuci.Net/" class="site-link">Https://M2cuci.Net/</a>
                        </div>
                        
                        <div class="claim-link-btn">
                          TEKAN LINK TO CLAIM FREE!
                        </div>
                        
                        <div class="footer-text">
                          <p class="trusted-text">MOST TRUSTED ONLINE CASINO MALAYSIA 2024 - SQUEEN668 GROUP</p>
                          <p class="copyright-text"><span style="text-decoration: underline;">COPYRIGHT COMPANY</span></p>
                          <p class="company-desc">SQUEEN668 Group is The Most Trusted Malaysia Online Casino, The Geographical Region Of Malaysia Having A Customer Base Of Over A Million Users. We Not Only In The List Of Top Online Casinos Of 2024, We Also Considered To Be One Of The Best Casino Online In Malaysia.</p>
                          <p class="warning-text">Beware Of Scam! Other Company Not In Listed Are Not Our Copyright Company!</p>
                        </div>
                        
                        <div class="payment-methods">
                          <img :src="game_provider" alt="Payment Methods">
                        </div>
                      </div>
                      
                      <div class="btn">
                        <div class="button tutup" @click="closePopup">Tutup</div>
                        <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
                      </div>
                    </div>
                  </div>
                  <div v-if="popupContent === 'adults_only'">
                    <div class="pop">
                      <h1>FREE 18Video</h1>
                      <div class="bottom-line"></div>
                      
                      <p>Claim Free BONUS MYR ?</p>
                      <p>Keperluan</p>
                      <ul class="keperluan">
                        <li>JOIN FREE VIDEO CHANNEL</li>
                      </ul>
                      
                      <div class="video-channel-container">
                        <img :src="free_video_channel" alt="Free Video Channel">
                      </div>
                      
                      <div class="video-channel-container">
                        <img :src="free_video_channel" alt="Free Video Channel">
                      </div>
                      
                      <div class="btn">
                        <div class="button tutup" @click="closePopup">Tutup</div>
                        <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
                      </div>
                    </div>
                  </div>
            </div>
        </div>
    </transition>
</template>

<script setup>
    import { ref, onMounted, onUnmounted } from 'vue';
    import { useRouter } from 'vue-router';
    import cuci_setiap_hari_semasa_tidur from "@/assets/cuci-setiap-hari-semasa-tidur.png";
    import join_telegram from "@/assets/join-telegram.gif";
    import welcome_bonus from "@/assets/welcome-bonus.gif";
    import rescue_bonus_p from "@/assets/rescue-bonus-p.gif";
    import m2cuci_banner from "@/assets/m2cuci_banner.png"; // The M2CUCI banner with slot machine
    import weekly_commission from "@/assets/weekly_commission.gif";
    import game_provider from "@/assets/game-provider.png";
    import free_video_channel from "@/assets/free-video-channel.gif";
    
    // Additional imports needed for popup
    import partnership_banner from "@/assets/partnership_banner.png"; // Header with "OFFICIAL PARTNERSHIP COMPANIES"
    import squeen668 from "@/assets/squeen668.png";
    import marimari444 from "@/assets/marimari444.png";
    import cuci5g from "@/assets/5Gcuci.png";
    import oren33 from "@/assets/oren33.png";
    import ongcuci from "@/assets/ongcuci.png";
    import woc44 from "@/assets/woc44.png";
    import waja33 from "@/assets/waja33.png";
    import spinngo from "@/assets/spinngo.png";
    import mykad99 from "@/assets/mykad99.png";
    import lepak44 from "@/assets/lepak44.png";
    import ipayung44 from "@/assets/ipayung44.png";
    import merah44 from "@/assets/merah44.png";
    import hijau44 from "@/assets/hijau44.png";
    import ez4club from "@/assets/ez4club.png";
    import pscuci from "@/assets/pscuci.png";
    import m2cuci from "@/assets/m2cuci.png";

    const router = useRouter();

    // Mobile detection
const windowWidth = ref(window.innerWidth);
    const isMobile = ref(windowWidth.value <= 768);
    
    // Update window width on resize
    const handleResize = () => {
      windowWidth.value = window.innerWidth;
      isMobile.value = windowWidth.value <= 768;
    };
    
    // Setup and cleanup resize listener
    onMounted(() => {
      window.addEventListener('resize', handleResize);
    });
    
    onUnmounted(() => {
      window.removeEventListener('resize', handleResize);
    });
    
    // Reactive variables
    const showModal = ref(false);
    const popupContent = ref('');
    
//     const showPopup = (content) => {
//   if (isMobile.value) {
//     // Mobile device - redirect instead of showing popup
//     router.push('/register');
//   } else {
//     // Desktop - show popup
//     popupContent.value = content;
//     showModal.value = true;
//   }
// };

const showPopup = (content) => {
  // Both mobile and desktop - redirect to register page
  router.push('/register');
};

    const closePopup = () => {
        showModal.value = false;
    };

    const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.promo-10 {
    margin-top: 10px;
}

.promo-10 img {
    display: inline;
    height: 45px;
}

.promo-10-1 {
    margin-top: 10px;
    display: flex;
    gap: 10px;
}

.promo-10-1 img {
    display: inline;
    height: 120px;
    border-radius: 12px;
    cursor: pointer;
}

/* Popup Modal Styling */
.popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    overflow-y: auto;
    padding: 100px;
}

.popup-content {
    background-color: white;
    margin-top: 500px;
    padding: 15px;
    border-radius: 10px;
    text-align: center;
    max-width: 800px;
    width: 90%;
    border: 2px solid #1ebebc;
    font-family: "Montserrat", sans-serif;
    scrollbar-width: thin;
    scrollbar-color: #1ebebc #f0f0f0;
}

.popup::-webkit-scrollbar {
    width: 8px;
    display: none !important;
}

.popup::-webkit-scrollbar-track {
    background: #f0f0f0;
}

.popup::-webkit-scrollbar-thumb {
    background-color: #1ebebc;
    border-radius: 4px;
}

.pop ul {
    list-style-type: disc;
    padding-left: 20px;
    text-align: left;
    font-style: italic;
}

.pop p {
    text-align: left;
}

.pop h1 {
    font-size: 15px;
    text-align: left;
    color: #1ebebc;
}

.pop img {
    width: 100%;
}

.bottom-line {
    border-bottom: 2px solid #1ebebc;
    width: 100%;
    height: 10px;
    margin-bottom: 10px;
}

.btn {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    width: 100%;
    padding: 10px 0 10px 0;
}

.button {
    text-decoration: none;
    padding: 12px 24px;
    border-radius: 5px;
    font-weight: bold;
    text-align: center;
    cursor: pointer;
    transition: opacity 0.3s ease;
}

.tutup {
    background-color: #f44336;
    color: white;
    width: 20%;
}

.claim {
    background-color: #4ba614;
    color: white;
    width: 80%;
}

.button:hover {
    opacity: 0.9;
}

.partnership {
    background-color: black;
    border: 1px solid gold;
}

.partnership_banner {
    padding: 10px;
}

.bottom-line-2 {
    border-bottom: 1px solid gold;
}

.partnership-content {
    width: 100%;
    background-color: black;
    color: white;
}

.partner-row {
    display: flex;
    justify-content: space-between;
    padding: 10px;
}

.partner-row:last-child {
    border-bottom: none;
}

.partner-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 30%;
    padding: 5px;
}

.partner-item img {
    width: 80%;
    max-height: 150px;
    object-fit: contain;
}

.partner-item p {
    margin-top: 5px;
    font-size: 12px;
    color: white;
    text-align: center;
}

.footer-text {
    padding: 15px 10px;
    text-align: center;
    background-color: black;
    border-top: 1px solid gold;
}

.trusted-text {
    font-size: 12px;
    color: white;
    margin: 5px 0;
    text-align: center !important;
}

.copyright-text {
    font-size: 10px;
    color: white;
    margin: 5px 0;
    text-decoration: underline;
    text-align: center !important;
}

.copyright-text-1 {
    font-size: 10px;
    color: white;
    margin: 5px 0;
    text-align: center !important;
}

.warning-text {
    font-size: 12px;
    color: #f00;
    margin: 20px 0 5px;
    font-weight: bold;
    background-color: white;
    width: 80%;
    margin: 20px auto;
    border-radius: 0;
    text-align: center !important;
    text-transform: uppercase;
}

.grand-opening-info {
  text-align: center;
  margin: 15px 0;
  background-color: white;
}

.opening-title {
  background-color: yellow;
  color: black;
  font-size: 16px;
  font-weight: bold;
  width: 25%;
  padding: 5px 0;
  margin: 0 auto;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.opening-time {
  color: black;
  font-size: 16px;
  font-weight: bold;
  margin: 0 auto;
  width: 25%;
  padding: 5px 0;
  background-color: yellow;
}

.website-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 0;
  margin: 0;
  background-color: white;
}

.site-link {
  color: #00a0e4;
  text-decoration: none;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}

.claim-link-btn {
  background-color: black;
  color: yellow;
  width: 30%;
  padding: 8px 0;
  font-weight: bold;
  margin: 0 auto;
  text-transform: uppercase;
  font-size: 14px;
}

.footer-text {
  padding: 10px 5px;
  text-align: center;
  background-color: white;
}

.trusted-text {
  font-size: 11px;
  margin: 5px 0;
  color: #999;
  text-align: center !important;
}

.copyright-text {
  font-size: 11px;
  margin: 2px 0;
  color: #999;
  text-align: center !important;
}

.company-desc {
  font-size: 9px;
  color: #999;
  margin: 5px 0;
  padding: 0 10px;
  line-height: 1.3;
  text-align: center !important;
}


.video-channel-container {
  margin: 15px 0;
  border-radius: 25px;
  overflow: hidden;
  text-align: center;
}

.video-channel-container img {
  width: 100%;
  display: block;
  margin: 0 auto;
}

/* Fade Transition */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter,
.fade-leave-to {
    opacity: 0;
}
</style>