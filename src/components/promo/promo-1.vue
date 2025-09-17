<template>
    <div class="promo-1">
        <img :src="unlimited_event_bonus" alt="unlimited event bonus">
    </div>
    <div v-if="isMobile" class="promo-1-1">
        <img :src="daily_app_bonus" alt="daily app bonus" @click="showPopup('daily_app_bonus')">
    </div>

    <div v-if="isMobile" class="promo-1-1">
        <img :src="new_app_free" alt="new app free" @click="showPopup('new_app_free')">
        <img :src="telegram_free_bonus" alt="telegram free bonus" @click="showPopup('telegram_free_bonus')">
    </div>

    <div v-if="!isMobile" class="promo-1-1">
        <img :src="daily_app_bonus" alt="daily app bonus" @click="showPopup('daily_app_bonus')">
        <img :src="new_app_free" alt="new app free" @click="showPopup('new_app_free')">
        <img :src="telegram_free_bonus" alt="telegram free bonus" @click="showPopup('telegram_free_bonus')">
    </div>

    <!-- Popup Modal -->
    <transition name="fade">
        <div v-if="showModal" class="popup" @click.self="closePopup">
            <div class="popup-content" @click.stop>
                <div v-if="popupContent === 'daily_app_bonus'">
                    <div class="pop">
                        <h1>DOWNLOAD APPS FREE</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Had kepada 1 claim setiap hari </li>
                          </ul>
                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>DOWNLOAD Apps (ANDRIOD ONLY) Untuk Claim Bonus RM5 </li>
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>New Apps Free RM5</td>
                                    <td>RM5</td>
                                </tr>
                                <tr>
                                    <td>Turnover</td>
                                    <td>❌</td>
                                </tr>
                                <tr>
                                    <td>Rollover</td>
                                    <td>❌</td>
                                </tr>
                                <tr>
                                    <td>Minimum Cuci</td>
                                    <td>RM300</td>
                                </tr>
                                <tr>
                                    <td>Max Cuci</td>
                                    <td>RM15</td>
                                </tr>
                                <tr>
                                    <td>✅ Dibenarkan Main</td>
                                    <td>MegaH5 & Acewin & Epicwin<br> (Slot Game Sahaja)</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
                                </tr>
                            </table>
                        </div>   
                        <img :src="game_provider">  
                        <div class="btn">
                            <div class="button tutup" @click="closePopup">Tutup</div>
                            <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
                        </div>                  
                    </div>
                </div>
                <div v-if="popupContent === 'new_app_free'">
                    <div class="pop">
                        <h1>New Apps Free RM5</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>DOWNLOAD Apps (ANDRIOD ONLY) Untuk Claim Bonus RM5 </li>
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>Download Apps Free</td>
                                    <td>RM5</td>
                                </tr>
                                <tr>
                                    <td>Turnover</td>
                                    <td>❌</td>
                                </tr>
                                <tr>
                                    <td>Rollover</td>
                                    <td>❌</td>
                                </tr>
                                <tr>
                                    <td>Minimum Cuci</td>
                                    <td>RM300</td>
                                </tr>
                                <tr>
                                    <td>Max Cuci</td>
                                    <td>RM15</td>
                                </tr>
                                <tr>
                                    <td>✅ Dibenarkan Main</td>
                                    <td>MegaH5 & Acewin & Epicwin (Slot Game Sahaja)</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
                                </tr>
                            </table>
                        </div>   
                        <img :src="game_provider">  
                        <div class="btn">
                            <div class="button tutup" @click="closePopup">Tutup</div>
                            <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
                        </div>                  
                    </div>
                </div>
                <div v-if="popupContent === 'telegram_free_bonus'">
                    <div class="pop">
                        <h1>New Apps Free RM5</h1>
                        <div class="bottom-line"></div>
                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <div class="terms-container">
                            <div class="terms-row">
                                <div class="terms-label">SUBSCRIBE TELEGRAM FREE</div>
                                <div class="terms-value">RM10 ~ RM30</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label" style="color: white;">HAD TUNTUTAN</div>
                                <div class="terms-value">X1 / ID</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label" style="color: white;">KEPERLUAN</div>
                                <div class="terms-value">SUBSCRIBE BOT DAN CHANNEL DAHULU</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">TURNOVER</div>
                                <div class="terms-value cross-mark">❌</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">ROLLOVER</div>
                                <div class="terms-value cross-mark">❌</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">MINIMUM CUCI</div>
                                <div class="terms-value">RM600</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">MAXIMUM CUCI</div>
                                <div class="terms-value">RM12</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">DIBENARKAN MAIN</div>
                                <div class="terms-value">MEGAH5 & ACEWIN & EPICWIN (Slot Game Only)</div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">TIDAK BOLEH DIGABUNG</div>
                                <div class="terms-value-1">
                                    • REBATE<br>
                                    • FREE CREDIT<br>
                                    • COMMISSION BONUS
                                </div>
                            </div>
                            <div class="terms-row">
                                <div class="terms-label">TIDAK BOLEH</div>
                                <div class="terms-value-1">
                                    • MAIN BUG GAME<br>
                                    • BELI FREE GAME & SAVE FREE GAME & SAVE WILD & SAVE ANGPAU
                                </div>
                            </div>
                        </div>
                        <img :src="game_provider">  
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
    import unlimited_event_bonus from "@/assets/unlimited-event-bonus.gif";
    import daily_app_bonus from "@/assets/daily-app-bonus.gif";
    import new_app_free from "@/assets/new-app-free.gif";
    import telegram_free_bonus from "@/assets/telegram-free-bonus.png";
    import game_provider from "@/assets/game-provider.png";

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
    
    const showPopup = (content) => {
  if (isMobile.value) {
    // Mobile device - redirect instead of showing popup
    router.push('/register');
  } else {
    // Desktop - show popup
    popupContent.value = content;
    showModal.value = true;
  }
};
    
    const closePopup = () => {
        showModal.value = false;
    }

    const navigateToRegister = () => {
  router.push('/register');
};
    </script>

<style scoped>
.promo-1 {
    margin-top: 10px;
}

.promo-1 img {
    display: inline;
    height: 45px;
}

.promo-1-1 {
    margin-top: 10px;
    display: flex;
    gap: 10px;
}

.promo-1-1 img {
    display: inline;
    height: 120px;
    cursor: pointer;
}

/* Popup Modal Styling */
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
    padding: 15px;
    border-radius: 10px;
    text-align: center;
    max-width: 800px;
    width: 90%;
    border: 2px solid #1ebebc;
    font-family: 'Montserrat', sans-serif;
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

.pop {
    display: flex;
    flex-direction: column;
}

.pop h1 {
    font-size: 15px;
    text-align: left;
    color: #1ebebc;
}

.pop p {
    text-align: left;
}

.pop ul {
    list-style-type: disc;
    padding-left: 20px;
    text-align: left;
    margin-bottom: 10px;
}

.pop-1 ul li {
    position: relative;
    margin: 5px 0; 
}

.keperluan {
    font-style: italic;
}


/* Table styling optimization */
.table-container {
    width: 100%;
    max-width: 1000px;
    margin: 15px 0;
}

table {
    width: 100%;
    border-collapse: collapse; /* Changed from separate to collapse */
    border: 1px solid #000;
    table-layout: fixed;
    font-size: 13px; /* Added font size as requested */
}

tr {
    display: table-row;
}

td {
    padding: 10px;
    text-align: center;
    width: 50%;
    border: 1px solid #000; /* Keep single border */
}

td:first-child {
    background-color: #1ebebc;
    color: #ffd300; /* Yellow text for left column */
    text-align: center;
}

.notes-row td, .warning-row td {
    background-color: transparent !important;
    color: black;
    font-size: 13px;
}

/* Warning row styling */
.warning-row td {
    color: #ff0000;
    font-weight: bold;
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
            background-color: #F44336;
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

/* Fade Transition */
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter, .fade-leave-to {
    opacity: 0;
}

/* Terms container styling optimization */
.terms-container {
    width: 100%;
    max-width: 900px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 15px 0;
    font-size: 15px;
}

.terms-row {
    display: flex;
    border-radius: 10px; /* Reduced from 15px */
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1); /* Lighter shadow */
}

.terms-label {
    width: 40%;
    background-color: #1ebebc;
    padding: 10px; /* Reduced padding */
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: bold;
    color: black;
}

.terms-value, .terms-value-1 {
    width: 60%;
    padding: 10px; /* Reduced padding */
    background-color: #bdc0c1;
    display: flex;
    align-items: center;
}

.terms-value {
    justify-content: center;
}

.terms-value-1 {
    text-align: left;
}
        .cross-mark {
            color: red;
            font-weight: bold;
        }
        .terms-label::before {
            content: '';
            display: inline-block;
            width: 20px;
            height: 20px;
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
        }
        .terms-label:nth-child(1)::before {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>');
            filter: brightness(0) invert(1);
        }
        .terms-label:not(:nth-child(1)):not(:nth-child(2)):not(:nth-child(3))::before {
            filter: brightness(0);
        }
</style>
