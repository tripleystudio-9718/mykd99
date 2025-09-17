<template> 
    <div class="promo-2">
        <img :src="vip_member_weekly_bonus" alt="unlimited event bonus">
    </div>
    <div v-if="isMobile" class="promo-2-1">
        <div class="vip-container" @click="showPopup('vip_100')"><img :src="vip_100" alt="vip 100"></div>
        <div class="vip-container" @click="showPopup('vip_200')"><img :src="vip_200" alt="vip 200"></div>
        <div class="vip-container" @click="showPopup('vip_300')"><img :src="vip_300" alt="vip 300"></div>
    </div>

    <div v-if="isMobile" class="promo-2-1">
        <div class="vip-container" @click="showPopup('vip_400')"><img :src="vip_400" alt="vip 400"></div>
        <div class="vip-container" @click="showPopup('vip_500')"><img :src="vip_500" alt="vip 500"></div>
    </div>

    <div v-if="!isMobile" class="promo-2-1">
        <div class="vip-container" @click="showPopup('vip_100')"><img :src="vip_100" alt="vip 100"></div>
        <div class="vip-container" @click="showPopup('vip_200')"><img :src="vip_200" alt="vip 200"></div>
        <div class="vip-container" @click="showPopup('vip_300')"><img :src="vip_300" alt="vip 300"></div>
        <div class="vip-container" @click="showPopup('vip_400')"><img :src="vip_400" alt="vip 400"></div>
        <div class="vip-container" @click="showPopup('vip_500')"><img :src="vip_500" alt="vip 500"></div>
    </div>

    <!-- Popup Modal -->
    <transition name="fade">
        <div v-if="showModal" class="popup" @click.self="closePopup">
            <div class="popup-content" @click.stop>
                <div v-if="popupContent === 'vip_100'">
                    <div class="pop">
                        <h1>VIP BRONZE</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Desposit Minimum RM1000,00</li>
                            <li>Had kepada 1 claim setiap minggu</li>
                          </ul>

                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Log In Apps Untuk Claim Bonus RM5</li>
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider2">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>VIP BRONZE</td>
                                    <td>RM100</td>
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
                                    <td>Min/Max. Cuci</td>
                                    <td>RM200</td>
                                </tr>
                                <tr>
                                    <td>Totals Deposit To Unlock</td>
                                    <td>Min Deposit RM1000 (1Week)</td>
                                </tr>
                                <tr class="announce-row">
                                    <td colspan="2">Total Deposit RM1000 Dalam Satu Minggu Akan Unlock Angpao Ini</td>
                                </tr>
                                <tr>
                                    <td>Reset</td>
                                    <td>Every Monday 12AM</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>✅Dibenarkan Main</td>
                                    <td>SEMUA PERMAINAN</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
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
                <div v-if="popupContent === 'vip_200'">
                    <div class="pop">
                        <h1>VIP SILVER</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Desposit Minimum RM2000,00</li>
                            <li>Had kepada 1 claim setiap minggu</li>
                          </ul>

                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider2">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>VIP SILVER</td>
                                    <td>RM200</td>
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
                                    <td>Min/Max. Cuci</td>
                                    <td>RM400</td>
                                </tr>
                                <tr>
                                    <td>Totals Deposit To Unlock</td>
                                    <td>Min Deposit RM2000 (1Week)</td>
                                </tr>
                                <tr class="announce-row">
                                    <td colspan="2">Total Deposit RM2000 Dalam Satu Minggu Akan Unlock Angpao Ini</td>
                                </tr>
                                <tr>
                                    <td>Reset</td>
                                    <td>Every Monday 12AM</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>✅Dibenarkan Main</td>
                                    <td>SEMUA PERMAINAN</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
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
                <div v-if="popupContent === 'vip_300'">
                    <div class="pop">
                        <h1>VIP GOLD</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Desposit Minimum RM3000,00</li>
                            <li>Had kepada 1 claim setiap minggu</li>
                          </ul>

                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider2">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>VIP GOLD</td>
                                    <td>RM300</td>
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
                                    <td>Min/Max. Cuci</td>
                                    <td>RM900</td>
                                </tr>
                                <tr>
                                    <td>Totals Deposit To Unlock</td>
                                    <td>Min Deposit RM3000 (1Week)</td>
                                </tr>
                                <tr class="announce-row">
                                    <td colspan="2">Total Deposit RM3000 Dalam Satu Minggu Akan Unlock Angpao Ini</td>
                                </tr>
                                <tr>
                                    <td>Reset</td>
                                    <td>Every Monday 12AM</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>✅Dibenarkan Main</td>
                                    <td>SEMUA PERMAINAN</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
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
                <div v-if="popupContent === 'vip_400'">
                    <div class="pop">
                        <h1>VIP PLATINUM</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Desposit Minimum RM4000,00</li>
                            <li>Had kepada 1 claim setiap minggu</li>
                          </ul>

                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider2">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>VIP PLATINUM</td>
                                    <td>RM400</td>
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
                                    <td>Min/Max. Cuci</td>
                                    <td>RM1600</td>
                                </tr>
                                <tr>
                                    <td>Totals Deposit To Unlock</td>
                                    <td>Min Deposit RM4000 (1Week)</td>
                                </tr>
                                <tr class="announce-row">
                                    <td colspan="2">Total Deposit RM4000 Dalam Satu Minggu Akan Unlock Angpao Ini</td>
                                </tr>
                                <tr>
                                    <td>Reset</td>
                                    <td>Every Monday 12AM</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>✅Dibenarkan Main</td>
                                    <td>SEMUA PERMAINAN</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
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
                <div v-if="popupContent === 'vip_500'">
                    <div class="pop">
                        <h1>VIP PLATINUM</h1>
                        <div class="bottom-line"></div>
                        <p>Claim Free BONUS MYR ?</p>
                        <ul>
                            <li>Desposit Minimum RM5000,00</li>
                            <li>Had kepada 1 claim setiap minggu</li>
                          </ul>

                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider2">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>VIP PLATINUM</td>
                                    <td>RM500</td>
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
                                    <td>Min/Max. Cuci</td>
                                    <td>RM2500</td>
                                </tr>
                                <tr>
                                    <td>Totals Deposit To Unlock</td>
                                    <td>Min Deposit RM5000 (1Week)</td>
                                </tr>
                                <tr class="announce-row">
                                    <td colspan="2">Total Deposit RM5000 Dalam Satu Minggu Akan Unlock Angpao Ini</td>
                                </tr>
                                <tr>
                                    <td>Reset</td>
                                    <td>Every Monday 12AM</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>Claim Limit</td>
                                    <td>1 Time Per Week</td>
                                </tr>
                                <tr>
                                    <td>✅Dibenarkan Main</td>
                                    <td>SEMUA PERMAINAN</td>
                                </tr>
                                <tr>
                                    <td>❌ Tidak Boleh</td>
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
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
            </div>
        </div>
    </transition>
</template>

<script setup>
    import { ref, onMounted, onUnmounted } from 'vue';
    import { useRouter } from 'vue-router';
    import vip_member_weekly_bonus from "@/assets/vip-member-weekly-bonus.gif";
    import provider2 from "@/assets/provider2.png";
    import vip_100 from "@/assets/vip-100.gif";
    import vip_200 from "@/assets/vip-200.gif";
    import vip_300 from "@/assets/vip-300.gif";
    import vip_400 from "@/assets/vip-400.gif";
    import vip_500 from "@/assets/vip-500.gif";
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

    const scrollToTop = () => {
  // When showing popup, scroll to the top
  window.scrollTo(0, 0);
};
    
    const showPopup = (content) => {
  if (isMobile.value) {
    // Mobile device - redirect instead of showing popup
    router.push('/register');
  } else {
    // Desktop - show popup
    popupContent.value = content;
    showModal.value = true;
    scrollToTop(); // Add this line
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
.promo-2 {
    margin-top: 10px;
}

.promo-2 img {
    display: inline;
    height: 45px;
}

.promo-2-1 {
    margin-top: 10px;
    display: flex;
    gap: 10px;
}

.vip-container {
    position: relative;
    height: 120px;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
}

.vip-container img {
    height: 100%;
    display: block;
}

.vip-container::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, .6);
    pointer-events: none;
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

/* Popup Modal Styling - only updating the positioning */
.popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: block; /* Changed from flex to block */
    z-index: 1000;
    overflow-y: auto;
    padding: 0; /* Remove padding */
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
    margin: 30px auto; /* Center horizontally with auto margins */
    position: relative; /* Add position relative */
}

/* Hide scrollbar but keep functionality */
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

/* ----- Table Styling ----- */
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
    font-size: 15px; /* Font size set to 15px as requested */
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
    color: #ffd300;
    text-align: center;
}

.announce-row td, .notes-row td, .warning-row td {
    background-color: transparent !important;
    color: black;
}

.announce-row td {
    font-size: 11px; /* Keeping announce-row at 11px as requested */
}

.notes-row td {
    font-size: 15px; /* Matching the table font size */
}

.warning-row td {
    font-size: 15px; /* Matching the table font size */
    color: #ff0000; /* Red text for warnings */
    font-weight: bold;
}

/* Fade Transition */
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter, .fade-leave-to {
    opacity: 0;
}
</style>