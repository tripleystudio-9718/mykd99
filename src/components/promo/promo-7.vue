<!-- Modified template section to add popup modal and click handlers -->
<template>
  <div class="promo-7">
    <img :src="special_bonus" alt="welcome bonus" />
  </div>

  <div v-if="isMobile" class="promo-7-1">
    <div class="vip-container wide-container" @click="showPopup('welcome_50_bonus')">
      <img :src="agent_claim" alt="welcome bonus" />
      <div class="text-overlay">
        <h3>50% Welcome Bonus</h3>
        <div class="price">50%</div>
      </div>
    </div>
  </div>

  <div v-if="isMobile" class="promo-7-1">
    <div class="vip-container" @click="showPopup('welcome_100_bonus')">
      <img :src="welcome_bonus_claim" alt="100% welcome bonus" />
      <div class="text-overlay">
        <h3>100% Welcome Bonus</h3>
        <div class="price">100%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('weekend_bonus')">
      <img :src="agent_claim_1_1" alt="weekend bonus" />
      <div class="text-overlay">
        <h3>Weekend Bonus</h3>
        <div class="price">30%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('daily_bonus')">
      <img :src="agent_claim_1_1" alt="daily bonus" />
      <div class="text-overlay">
        <h3>Daily Bonus</h3>
        <div class="price">20%</div>
      </div>
    </div>
  </div>

  <div v-if="isMobile" class="promo-7-1">
    <div class="vip-container" @click="showPopup('slot_unlimited_bonus')">
      <img :src="welcome_bonus_claim" alt="slot unlimited bonus" />
      <div class="text-overlay">
        <h3>SLOT UNLIMITED BONUS</h3>
        <div class="price">10%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('tembak_ikan_bonus')">
      <img :src="welcome_bonus_claim" alt="tembak ikan bonus" />
      <div class="text-overlay">
        <h3>TEMBAK IKAN BONUS</h3>
        <div class="price">5%</div>
      </div>
    </div>
  </div>

  <div v-if="!isMobile" class="promo-7-1">
    <div class="vip-container wide-container" @click="showPopup('welcome_50_bonus')">
      <img :src="agent_claim" alt="welcome bonus" />
      <div class="text-overlay">
        <h3>50% Welcome Bonus</h3>
        <div class="price">50%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('welcome_100_bonus')">
      <img :src="welcome_bonus_claim" alt="100% welcome bonus" />
      <div class="text-overlay">
        <h3>100% Welcome Bonus</h3>
        <div class="price">100%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('weekend_bonus')">
      <img :src="agent_claim_1_1" alt="weekend bonus" />
      <div class="text-overlay">
        <h3>Weekend Bonus</h3>
        <div class="price">30%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('daily_bonus')">
      <img :src="agent_claim_1_1" alt="daily bonus" />
      <div class="text-overlay">
        <h3>Daily Bonus</h3>
        <div class="price">20%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('slot_unlimited_bonus')">
      <img :src="welcome_bonus_claim" alt="slot unlimited bonus" />
      <div class="text-overlay">
        <h3>SLOT UNLIMITED BONUS</h3>
        <div class="price">10%</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('tembak_ikan_bonus')">
      <img :src="welcome_bonus_claim" alt="tembak ikan bonus" />
      <div class="text-overlay">
        <h3>TEMBAK IKAN BONUS</h3>
        <div class="price">5%</div>
      </div>
    </div>
  </div>

  <!-- Popup Modal -->
  <transition name="fade">
    <div v-if="showModal" class="popup" @click.self="closePopup">
      <div class="popup-content" @click.stop>
        <!-- 50% Welcome Bonus Popup -->
        <div v-if="popupContent === 'welcome_50_bonus'">
          <div class="pop">
            <h1>50% Welcome Bonus</h1>
            <div class="bottom-line"></div>
            
            <p>Keperluan</p>
            <ul class="keperluan">
              <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
            </ul>
            
            <img :src="provider3">
            
            <div class="table-container">
              <table>
                <tr>
                  <td>Bonus</td>
                  <td>50%</td>
                </tr>
                <tr>
                  <td>Had Tuntutan</td>
                  <td>X1</td>
                </tr>
                <tr>
                  <td>Min. Deposit</td>
                  <td>RM1</td>
                </tr>
                <tr>
                  <td>Max. Bonus</td>
                  <td>RM388</td>
                </tr>
                <tr>
                  <td>Cuci Tolak Bonus</td>
                  <td>✅</td>
                </tr>
                <tr>
                  <td>Turnover</td>
                  <td>X3</td>
                </tr>
                <tr>
                  <td>Rollover</td>
                  <td class="red-x">❌</td>
                </tr>
                <tr class="announce-row">
                  <td colspan="2">Contoh: RM50 (Deposit) + RM25 (Bonus) X 3 (Turnover) = RM225 (Win Over)</td>
                </tr>
                <tr>
                  <td>✅ Dibenarkan Main</td>
                  <td>Semua Slot Games</td>
                </tr>
                <tr>
                  <td>❌ Tidak Boleh</td>
                  <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpaw</td>
                </tr>
                <tr class="notes-row">
                  <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
                </tr>
                <tr class="warning-row">
                  <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
                </tr>
                <tr>
                  <td>MM GROUP VISI & MISI</td>
                  <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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

        <!-- 100% Welcome Bonus Popup Content -->
<div v-if="popupContent === 'welcome_100_bonus'">
  <div class="pop">
    <h1>100% Welcome Bonus</h1>
    <div class="bottom-line"></div>
    
    <p>Keperluan</p>
    <ul class="keperluan">
      <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
    </ul>
    
    <img :src="provider3">
    
    <div class="table-container">
      <table>
        <tr>
          <td>Bonus</td>
          <td>100%</td>
        </tr>
        <tr>
          <td>Had Tuntutan</td>
          <td>X1</td>
        </tr>
        <tr>
          <td>Min/Max. Deposit</td>
          <td>RM500</td>
        </tr>
        <tr>
          <td>Min/Max. Withdraw</td>
          <td>RM7000</td>
        </tr>
        <tr>
          <td>Cuci Tolak Bonus</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>Rollover</td>
          <td class="red-x">❌</td>
        </tr>
        <tr class="announce-row">
          <td colspan="2">Contoh: RM500 (Deposit) + RM500 (Bonus) X 7 (Turnover) = RM7000 (Win Over)</td>
        </tr>
        <tr>
          <td>✅ Dibenarkan Main</td>
          <td>Semua Slot Games</td>
        </tr>
        <tr>
          <td>❌ Tidak Boleh</td>
          <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpaw</td>
        </tr>
        <tr class="notes-row">
          <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
        </tr>
        <tr class="warning-row">
          <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
        </tr>
        <tr>
          <td>MM GROUP VISI & MISI</td>
          <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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

<!-- Weekend Bonus Popup Content (No Game Icons) -->
<div v-if="popupContent === 'weekend_bonus'">
  <div class="pop">
    <h1>Weekend Bonus</h1>
    <div class="bottom-line"></div>
    
    <p>Keperluan</p>
    <ul class="keperluan">
      <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
    </ul>
    
    <img :src="provider3">
    
    <div class="table-container">
      <table>
        <tr>
          <td>Bonus</td>
          <td>30%</td>
        </tr>
        <tr>
          <td>Had Tuntutan</td>
          <td>X1 / Sabtu Atau Ahad</td>
        </tr>
        <tr>
          <td>Min. Deposit</td>
          <td>RM1</td>
        </tr>
        <tr>
          <td>Max. Bonus</td>
          <td>RM288</td>
        </tr>
        <tr>
          <td>Cuci Tolak Bonus</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>Turnover</td>
          <td>X3</td>
        </tr>
        <tr>
          <td>Rollover</td>
          <td class="red-x">❌</td>
        </tr>
        <tr class="announce-row">
          <td colspan="2">Contoh: RM50 (Deposit) + RM15 (Bonus) X 3 (Turnover) = RM195 (Win Over)</td>
        </tr>
        <tr>
          <td>✅ Dibenarkan Main</td>
          <td>Semua Slot Games</td>
        </tr>
        <tr>
          <td>❌ Tidak Boleh</td>
          <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpaw</td>
        </tr>
        <tr class="notes-row">
          <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
        </tr>
        <tr class="warning-row">
          <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
        </tr>
        <tr>
          <td>MM GROUP VISI & MISI</td>
          <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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

<!-- Daily Bonus Popup Content (No Game Icons) -->
<div v-if="popupContent === 'daily_bonus'">
  <div class="pop">
    <h1>Daily Bonus</h1>
    <div class="bottom-line"></div>
    
    <p>Keperluan</p>
    <ul class="keperluan">
      <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
    </ul>
    
    <img :src="provider3">
    
    <div class="table-container">
      <table>
        <tr>
          <td>Bonus</td>
          <td>20%</td>
        </tr>
        <tr>
          <td>Had Tuntutan</td>
          <td>X1 / Sehari</td>
        </tr>
        <tr>
          <td>Min. Deposit</td>
          <td>RM1</td>
        </tr>
        <tr>
          <td>Max. Bonus</td>
          <td>RM188</td>
        </tr>
        <tr>
          <td>Cuci Tolak Bonus</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>Turnover</td>
          <td>X2</td>
        </tr>
        <tr>
          <td>Rollover</td>
          <td class="red-x">❌</td>
        </tr>
        <tr class="announce-row">
          <td colspan="2">Contoh: RM50 (Deposit) + RM10 (Bonus) X 2 (Turnover) = RM120 (Win Over)</td>
        </tr>
        <tr>
          <td>✅ Dibenarkan Main</td>
          <td>Semua Slot Games</td>
        </tr>
        <tr>
          <td>❌ Tidak Boleh</td>
          <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpaw</td>
        </tr>
        <tr class="notes-row">
          <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
        </tr>
        <tr class="warning-row">
          <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
        </tr>
        <tr>
          <td>MM GROUP VISI & MISI</td>
          <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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

<!-- Slot Unlimited Bonus Popup Content (No Game Icons) -->
<div v-if="popupContent === 'slot_unlimited_bonus'">
  <div class="pop">
    <h1>SLOT UNLIMITED BONUS</h1>
    <div class="bottom-line"></div>
    
    <p>Keperluan</p>
    <ul class="keperluan">
      <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
    </ul>
    
    <img :src="provider3">
    
    <div class="table-container">
      <table>
        <tr>
          <td>Bonus</td>
          <td>10%</td>
        </tr>
        <tr>
          <td>Had Tuntutan</td>
          <td>∞ Unlimited</td>
        </tr>
        <tr>
          <td>Min. Deposit</td>
          <td>RM1</td>
        </tr>
        <tr>
          <td>Cuci Tolak Bonus</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>Turnover</td>
          <td>X2</td>
        </tr>
        <tr>
          <td>Rollover</td>
          <td class="red-x">❌</td>
        </tr>
        <tr class="announce-row">
          <td colspan="2">Contoh: RM50 (Deposit) + RM5 (Bonus) X 2 (Turnover) = RM110 (Win Over)</td>
        </tr>
        <tr>
          <td>✅ Dibenarkan Main</td>
          <td>Semua Slot Games</td>
        </tr>
        <tr>
          <td>❌ Tidak Boleh</td>
          <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpaw</td>
        </tr>
        <tr class="notes-row">
          <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
        </tr>
        <tr class="warning-row">
          <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
        </tr>
        <tr>
          <td>MM GROUP VISI & MISI</td>
          <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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

<!-- Tembak Ikan Bonus Popup Content (No Game Icons) -->
<div v-if="popupContent === 'tembak_ikan_bonus'">
  <div class="pop">
    <h1>TEMBAK IKAN BONUS</h1>
    <div class="bottom-line"></div>
    
    <p>Keperluan</p>
    <ul class="keperluan">
      <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
    </ul>
    
    <img :src="provider3">
    
    <div class="table-container">
      <table>
        <tr>
          <td>Bonus</td>
          <td>5%</td>
        </tr>
        <tr>
          <td>Had Tuntutan</td>
          <td>∞ Unlimited</td>
        </tr>
        <tr>
          <td>Min. Deposit</td>
          <td>RM1</td>
        </tr>
        <tr>
          <td>Turnover</td>
          <td>X2</td>
        </tr>
        <tr>
          <td>Rollover</td>
          <td class="red-x">❌</td>
        </tr>
        <tr class="announce-row">
          <td colspan="2">Contoh: RM100 (Deposit) + RM5 (Bonus) X 2 (Turnover) = RM210 (Win Over)</td>
        </tr>
        <tr>
          <td>✅ Dibenarkan Main</td>
          <td>Tembak Ikan Sahaja</td>
        </tr>
        <tr>
          <td>❌ Tidak Boleh</td>
          <td style="color: red;">Beli / Simpan Free Game</td>
        </tr>
        <tr>
          <td>❌ Game Yang Tidak Boleh Main</td>
          <td style="color: red;">⚠️⚠️ Kalau Dapat Check Main Game Selain Tembak Ikan, Semua Point Akan Forfeited, Tidak Terima Sebarang Alasan</td>
        </tr>
        <tr class="notes-row">
          <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.<br>• Semua Kaedah Deposit Dibenarkan Claim Bonus Kecuali ❌Telco Pin</td>
        </tr>
        <tr class="warning-row">
          <td colspan="2">⚠️⚠️ Bank Account / Nama Info Salah Akan Forfeited Semua Point.<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
        </tr>
        <tr>
          <td>MM GROUP VISI & MISI</td>
          <td><span style="color:green">Kewujudan MM Group Adalah Untuk Menjamin Setiap Pengeluaran Anda Berjaya Dan Selamat.</span></td>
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
  import special_bonus from "@/assets/special-bonus.png";
  import welcome_bonus_claim from "@/assets/welcome-bonus-claim.gif";
  import welcome_bonus_claim_1 from "@/assets/welcome_bonus_claim_1.gif";
  import agent_comission from "@/assets/agent-comission.png";
  import agent_claim from "@/assets/agent-claim.gif";
  import agent_claim_1_1 from "@/assets/agent-claim-1-1.gif";
  import provider3 from "@/assets/provider3.png";
  import game_provider from "@/assets/game-provider.png";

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
  }

  const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.promo-7 {
  margin-top: 10px;
}

.promo-7 img {
  display: inline;
  height: 45px;
}

.promo-7-1 {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.promo-7-1 img {
  height: 120px;
  position: relative;
  display: block;
}

.vip-container {
  position: relative;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}

.wide-container {
  width: 300px;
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
  background: rgba(0, 0, 0, 0.4);
  pointer-events: none;
  z-index: 2;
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
  padding: 10px 10px 0px 10px;
  box-sizing: border-box;
  z-index: 1;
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

.pop {
  display: flex;
  flex-direction: column;
}

.pop h1 {
  font-size: 18px;
  text-align: left;
  color: #00bdbf; /* Teal/turquoise color */
  margin-bottom: 5px;
  text-transform: uppercase;
  font-weight: bold;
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

.game-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 25%;
}

.icon-container {
  background-color: #00ffff; /* Bright cyan background */
  border-radius: 15px;
  padding: 10px;
  width: 100%;
  text-align: center;
  position: relative;
}

.icon-container img {
  width: 40px !important;
  height: 40px !important;
  margin-bottom: 5px;
}

.icon-label {
  display: block;
  color: white;
  font-size: 11px;
  font-weight: bold;
}

.check {
  color: #2fb843; /* Green */
  font-size: 24px;
  font-weight: bold;
  margin-top: 8px;
}

.cross {
  color: #e63946; /* Red */
  font-size: 24px;
  font-weight: bold;
  margin-top: 8px;
}

.red-x {
  color: #ff0000;
  font-weight: bold;
}

/* Table Styling */
.table-container {
  width: 100%;
  max-width: 1000px;
  margin: 15px 0;
}

table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #000;
  table-layout: fixed;
  font-size: 15px;
}

tr {
  display: table-row;
}

td {
  padding: 10px;
  text-align: center;
  width: 50%;
  border: 1px solid #000;
}

td:first-child {
  background-color: #1ebebc;
  color: #ffd300;
  text-align: center;
}

.announce-row td, .notes-row td, .warning-row td {
  background-color: transparent !important;
}

.announce-row td {
  font-size: 11px;
  color: #777777;
}

.notes-row td {
  font-size: 15px;
  color: black;
}

.warning-row td {
  font-size: 15px;
  color: #ff0000;
  font-weight: bold;
}

/* Fade Transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
}

.pop img {
  width: 100%;
}
</style>