<template>
  <div class="promo-5">
    <img :src="daily_jackpot_bonus" alt="daily jackpot bonus" />
  </div>

  <div v-if="isMobile" class="promo-5-1">
    <div class="vip-container" @click="showPopup('free_spin')">
      <img :src="welcome_bonus_claim" alt="vip 100" />
      <div class="text-overlay">
        <h3>IN MIN RM1 FREE SPIN</h3>
        <div class="price">RM1</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('major_lucky')">
      <img :src="welcome_bonus_claim" alt="vip 200" />
      <div class="text-overlay">
        <h3>MAJOR LUCKY JACKPOT</h3>
        <div class="price">MYR ?</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('cuci_menang')">
      <img :src="welcome_bonus_claim" alt="vip 300" />
      <div class="text-overlay">
        <h3>CUCI MENANG BONUS</h3>
        <div class="price">MYR ?</div>
      </div>
    </div>
  </div>

  <div v-if="isMobile" class="promo-5-1">
    <img
      :src="mm_group_vision"
      alt="vip 400"
      class="vision-img"
      @click="showPopup('vision')"
    />
  </div>


  <div v-if="!isMobile" class="promo-5-1">
    <div class="vip-container" @click="showPopup('free_spin')">
      <img :src="welcome_bonus_claim" alt="vip 100" />
      <div class="text-overlay">
        <h3>IN MIN RM1 FREE SPIN</h3>
        <div class="price">RM1</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('major_lucky')">
      <img :src="welcome_bonus_claim" alt="vip 200" />
      <div class="text-overlay">
        <h3>MAJOR LUCKY JACKPOT</h3>
        <div class="price">MYR ?</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('cuci_menang')">
      <img :src="welcome_bonus_claim" alt="vip 300" />
      <div class="text-overlay">
        <h3>CUCI MENANG BONUS</h3>
        <div class="price">MYR ?</div>
      </div>
    </div>
    <img
      :src="mm_group_vision"
      alt="vip 400"
      class="vision-img"
      @click="showPopup('vision')"
    />
  </div>

  <!-- Popup Modal -->
  <transition name="fade">
    <div v-if="showModal" class="popup" @click.self="closePopup">
      <div class="popup-content" @click.stop>
        <div v-if="popupContent === 'free_spin'">
          <div class="pop">
            <h1>IN MIN RM1 FREE SPIN</h1>
            <div class="bottom-line"></div>
            <p>Keperluan</p>
            <ul class="keperluan">
              <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
            </ul>
            <img :src="provider3" />
            <div class="table-container">
              <table>
                <tr>
                  <td>BONUS</td>
                  <td>RM1</td>
                </tr>
                <tr>
                  <td>Had Tuntuan</td>
                  <td>X1 / Sehari</td>
                </tr>
                <tr>
                  <td>Min. Cuci</td>
                  <td>RM50</td>
                </tr>
                <tr>
                  <td>Max. Cuci</td>
                  <td>5%(RM50)</td>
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
                  <td>✅Dibenarkan Main</td>
                  <td>SEMUA Slot Games</td>
                </tr>
                <tr>
                  <td>❌ Tidak Boleh</td>
                  <td style="color: red">
                    Beli / Simpan Free Game / Save Wild / Save Angpau
                  </td>
                </tr>
                <tr class="notes-row">
                  <td colspan="2">
                    • Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh
                    Digabung. <br />
                    <span style="color: green"
                      ><span style="color: rgb(51, 51, 51)">✔️</span>Telco Pin
                      (Digi, Maxis, Celcom, Umobile)</span
                    >
                    dibenarkan claim bonus kecuali
                    <span style="color: red">❌Telco Pin</span>
                  </td>
                </tr>
                <tr class="warning-row">
                  <td colspan="2">
                    ⚠️⚠️Bank Account / Nama Info salah akan forfeited semua
                    point .<br />⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point
                  </td>
                </tr>
                <tr>
                  <td>MM GROUP VISI & MISI</td>
                  <td>
                    <span style="color: green"
                      >Kewujudan MM Group adalah untuk menjamin setiap
                      pengeluaran anda berjaya dan selamat.</span
                    >
                  </td>
                </tr>
              </table>
            </div>
            <img :src="game_provider" />
            <div class="btn">
              <div class="button tutup" @click="closePopup">Tutup</div>
              <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
            </div>
          </div>
        </div>
        <div v-if="popupContent === 'major_lucky'">
          <div class="pop">
            <h1>MAJOR LUCKY JACKPOT</h1>
            <div class="bottom-line"></div>
            <p>Keperluan</p>
            <ul class="keperluan">
              <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
            </ul>
            <img :src="provider3" />
            <div class="table-container">
              <table>
                <tr>
                  <td>Jumlah Deposit Lebih Daripada</td>
                  <td>RM200</td>
                </tr>
                <tr>
                  <td>Max. Cuci</td>
                  <td>RM588</td>
                </tr>
                <tr>
                  <td>Cuci Tolak Bonus</td>
                  <td>✅</td>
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
                  <td>✅Dibenarkan Main</td>
                  <td>SEMUA Slot Games</td>
                </tr>
                <tr>
                  <td>❌ Tidak Boleh</td>
                  <td style="color: red">
                    Beli / Simpan Free Game / Save Wild / Save Angpau
                  </td>
                </tr>
                <tr class="notes-row">
                  <td colspan="2">
                    • Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh
                    Digabung. <br />
                    <span style="color: green"
                      ><span style="color: rgb(51, 51, 51)">✔️</span>Telco Pin
                      (Digi, Maxis, Celcom, Umobile)</span
                    >
                    dibenarkan claim bonus kecuali
                    <span style="color: red">❌Telco Pin</span>
                  </td>
                </tr>
                <tr class="warning-row">
                  <td colspan="2">
                    ⚠️⚠️Bank Account / Nama Info salah akan forfeited semua
                    point .<br />⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point
                  </td>
                </tr>
                <tr>
                  <td>MM GROUP VISI & MISI</td>
                  <td>
                    <span style="color: green"
                      >Kewujudan MM Group adalah untuk menjamin setiap
                      pengeluaran anda berjaya dan selamat.</span
                    >
                  </td>
                </tr>
              </table>
            </div>
            <img :src="game_provider" />
            <div class="btn">
              <div class="button tutup" @click="closePopup">Tutup</div>
              <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
            </div>
          </div>
        </div>
        <div v-if="popupContent === 'cuci_menang'">
          <div class="pop">
            <h1>CUCI MEMANG BONUS</h1>
            <div class="bottom-line"></div>
            <p>Keperluan</p>
            <ul class="keperluan">
              <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
            </ul>
            <img :src="provider3" />
            <div class="table-container">
              <table>
                <tr>
                  <td>Menang Reward</td>
                  <td>
                    Menang RM100 atas Dpt 2% <br />Menang RM20,000 atas dpt 3%
                  </td>
                </tr>
                <tr>
                  <td>Deposit Minimum</td>
                  <td>RM10</td>
                </tr>
                <tr>
                  <td>Max. Cuci</td>
                  <td>RM888</td>
                </tr>
                <tr>
                  <td>Turnover</td>
                  <td>X3</td>
                </tr>
                <tr>
                  <td>Rollover</td>
                  <td>❌</td>
                </tr>
                <tr class="announce-row">
                  <td colspan="2">
                    Contoh: RM50 (Bonus) X 3 (Turnover) = RM150 (Win Over)
                  </td>
                </tr>
                <tr>
                  <td>✅Dibenarkan Main</td>
                  <td>SEMUA Slot Games</td>
                </tr>
                <tr>
                  <td>❌ Tidak Boleh</td>
                  <td style="color: red">
                    Beli / Simpan Free Game / Save Wild / Save Angpau
                  </td>
                </tr>
                <tr class="notes-row">
                  <td colspan="2">
                    • Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh
                    Digabung. <br />
                    <span style="color: green"
                      ><span style="color: rgb(51, 51, 51)">✔️</span>Telco Pin
                      (Digi, Maxis, Celcom, Umobile)</span
                    >
                    dibenarkan claim bonus kecuali
                    <span style="color: red">❌Telco Pin</span>
                  </td>
                </tr>
                <tr class="warning-row">
                  <td colspan="2">
                    ⚠️⚠️Bank Account / Nama Info salah akan forfeited semua
                    point .<br />⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point
                  </td>
                </tr>
                <tr>
                  <td>MM GROUP VISI & MISI</td>
                  <td>
                    <span style="color: green"
                      >Kewujudan MM Group adalah untuk menjamin setiap
                      pengeluaran anda berjaya dan selamat.</span
                    >
                  </td>
                </tr>
              </table>
            </div>
            <img :src="game_provider" />
            <div class="btn">
              <div class="button tutup" @click="closePopup">Tutup</div>
              <div class="button claim" @click="navigateToRegister">Claim Sekarang</div>
            </div>
          </div>
        </div>
        <div v-if="popupContent === 'vision'">
          <div class="pop">
            <h1>MM Organization</h1>
            <div class="bottom-line"></div>
            <p>Claim Free Bonus MYR ?</p>
            <p>Kerpeluan</p>
            <div class="vision-section">
              <h2>VISION</h2>
              <p>
                Kewujudan MMGroup Adalah Untuk Menjamin Setiap Pengeluaran Anda
                Berjaya Dan Selamat
              </p>
              <div class="vision-1">
                <img :src="chagee" />
              </div>
              <div class="vision-1">
                <img :src="waze" />
                <img :src="my_town33" />
                <img :src="gempak99" />
                <img :src="dadu44" />
                <img :src="molek44" />
              </div>
              <div class="vision-1">
                <img :src="mybayar99" />
                <img :src="lepak44" />
                <img :src="spinngo88" />
                <img :src="mykad99" />
                <img :src="waja33" />
              </div>
              <img :src="copyright" />
              <p class="copyright-text">
                Squeen668 Group is the most trusted Malaysia online casino, the
                geographical region of Malaysia having a customer base of over a
                million users. We not only in the list of top online casinos of
                2023, we also considered to be one of the best casino online in
                Malaysia.
              </p>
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
import welcome_bonus_claim from "@/assets/welcome-bonus-claim.gif";
import daily_jackpot_bonus from "@/assets/daily-jackpot-bonus.png";
import mm_group_vision from "@/assets/mm-group-vision.gif";
import provider3 from "@/assets/provider3.png";
import game_provider from "@/assets/game-provider.png";
import chagee from "@/assets/chagee.png";
import waze from "@/assets/waze.png";
import my_town33 from "@/assets/my-town33.png";
import gempak99 from "@/assets/gempak99.png";
import dadu44 from "@/assets/dadu44.png";
import molek44 from "@/assets/molek44.png";
import mybayar99 from "@/assets/mybayar99.png";
import lepak44 from "@/assets/lepak44.png";
import spinngo88 from "@/assets/spinngo88.png";
import mykad99 from "@/assets/mykad99.png";
import waja33 from "@/assets/waja33.png";
import copyright from "@/assets/copyright.gif";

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

// Update your showPopup method
const showPopup = (content) => {
  if (isMobile.value) {
    // Mobile device - redirect instead of showing popup
    router.push('/register');
  } else {
    // Desktop - show popup
    popupContent.value = content;
    showModal.value = true;
    scrollToTop(); // Add this line to scroll to top when popup opens
  }
};

const closePopup = () => {
  showModal.value = false;
};

const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.promo-5 {
  margin-top: 10px;
}

.promo-5 img {
  display: inline;
  height: 45px;
}

.promo-5-1 {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.promo-5-1 > img.vision-img {
  height: 120px;
  border-radius: 8px;
  cursor: pointer;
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

.text-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0px 0px 0px;
  box-sizing: border-box;
  z-index: 1;
}

.vip-container::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  pointer-events: none;
  z-index: 2;
}

h3 {
  margin: 0 0 4px;
  font-size: 12px;
  color: #29439d;
  text-align: center;
  width: 100%;
  position: relative;
  z-index: 0;
}

.price {
  font-weight: bold;
  font-size: 15px;
  color: #d61d28;
  position: relative;
  z-index: 0;
  text-align: center;
  width: 100%;
  margin-top: 2px;
  margin-bottom: 30px; /* Add space at bottom to push text up */
}

/* Popup Modal Styling */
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
  margin: 30px auto; /* Replace margin-top: 500px with centered margins */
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

/* ----- Table Styling for Daily Jackpot Bonus Popups ----- */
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

.announce-row td,
.notes-row td,
.warning-row td {
  background-color: transparent !important;
}

.announce-row td {
  font-size: 11px; /* Keeping announce-row at 11px as requested */
  color: #777777; /* Grey color for announce-row as requested */
}

.notes-row td {
  font-size: 15px; /* Matching the table font size */
  color: black;
}

.warning-row td {
  font-size: 15px; /* Matching the table font size */
  color: #ff0000; /* Red text for warnings */
  font-weight: bold;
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

.vision-section {
  width: 100%;
  border: 1px solid gold;
  background-color: black;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px 0 0 0;
}

.vision-section h2,
.vision-section p {
  font-style: italic;
  color: gold;
}

.vision-section h2 {
  font-size: 21px;
  line-height: 2.5;
}

.vision-section p {
  font-size: 12px;
}

.vision-1 {
  display: flex;
  justify-content: center;
  align-items: centers;
}

.vision-1 img {
  width: 20%;
}

.copyright-text {
  font-size: 9px !important;
  color: white !important;
  font-style: normal !important;
}
</style>
