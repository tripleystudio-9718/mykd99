<template>
  <div class="promo-9">
    <img :src="bonus_kumpul_harian" alt="daily bonus" />
  </div>

  <div v-if="isMobile" class="promo-9-1">
    <div class="vip-container" @click="showPopup('topup_rm5_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm5" />
      <div class="text-overlay">
        <h3>TOPUP RM5 X3 FREE</h3>
        <div class="price">RM1</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm10_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm10" />
      <div class="text-overlay">
        <h3>TOPUP RM10 X3 FREE</h3>
        <div class="price">RM2</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm20_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm20" />
      <div class="text-overlay">
        <h3>TOPUP RM20 X3 FREE</h3>
        <div class="price">RM4</div>
      </div>
    </div>
  </div>

  <div v-if="isMobile" class="promo-9-1">
    <div class="vip-container" @click="showPopup('topup_rm30_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm30" />
      <div class="text-overlay">
        <h3>TOPUP RM30 X3 FREE</h3>
        <div class="price">RM6</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm50_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm50" />
      <div class="text-overlay">
        <h3>TOPUP RM50 X3 FREE</h3>
        <div class="price">RM10</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm100_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm100" />
      <div class="text-overlay">
        <h3>TOPUP RM100 X3 FREE</h3>
        <div class="price">RM20</div>
      </div>
    </div>
  </div>

  <div v-if="!isMobile" class="promo-9-1">
    <div class="vip-container" @click="showPopup('topup_rm5_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm5" />
      <div class="text-overlay">
        <h3>TOPUP RM5 X3 FREE</h3>
        <div class="price">RM1</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm10_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm10" />
      <div class="text-overlay">
        <h3>TOPUP RM10 X3 FREE</h3>
        <div class="price">RM2</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm20_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm20" />
      <div class="text-overlay">
        <h3>TOPUP RM20 X3 FREE</h3>
        <div class="price">RM4</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm30_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm30" />
      <div class="text-overlay">
        <h3>TOPUP RM30 X3 FREE</h3>
        <div class="price">RM6</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm50_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm50" />
      <div class="text-overlay">
        <h3>TOPUP RM50 X3 FREE</h3>
        <div class="price">RM10</div>
      </div>
    </div>
    <div class="vip-container" @click="showPopup('topup_rm100_x3')">
      <img :src="welcome_bonus_claim" alt="topup rm100" />
      <div class="text-overlay">
        <h3>TOPUP RM100 X3 FREE</h3>
        <div class="price">RM20</div>
      </div>
    </div>
  </div>

  <!-- Popup Modal -->
  <transition name="fade">
    <div v-if="showModal" class="popup" @click.self="closePopup">
      <div class="popup-content" @click.stop>
        <!-- TOPUP RM5 X3 FREE Popup -->
        <div v-if="popupContent === 'topup_rm5_x3'">
          <div class="pop">
            <h1>TOPUP RM5 X3 FREE</h1>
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
                  <td>RM1</td>
                </tr>
                <tr>
                  <td>Min. Deposit</td>
                  <td>RM5 X 3 Kali</td>
                </tr>
                <tr>
                  <td>Had Tuntutan</td>
                  <td>X1 / Sehari</td>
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
                  <td colspan="2">Contoh: RM5 (Deposit) + RM1 (Bonus) X 3 (Turnover) = RM18 (Win Over)</td>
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

        <!-- TOPUP RM10 X3 FREE Popup Content -->
        <div v-if="popupContent === 'topup_rm10_x3'">
          <div class="pop">
            <h1>TOPUP RM10 X3 FREE</h1>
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
                  <td>RM2</td>
                </tr>
                <tr>
                  <td>Min. Deposit</td>
                  <td>RM10 X 3 Kali</td>
                </tr>
                <tr>
                  <td>Had Tuntutan</td>
                  <td>X1 / Sehari</td>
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
                  <td colspan="2">Contoh: RM10 (Deposit) + RM2 (Bonus) X 3 (Turnover) = RM36 (Win Over)</td>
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

        <!-- TOPUP RM20 X3 FREE Popup Content -->
        <div v-if="popupContent === 'topup_rm20_x3'">
          <div class="pop">
            <h1>TOPUP RM20 X3 FREE</h1>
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
                  <td>RM4</td>
                </tr>
                <tr>
                  <td>Min. Deposit</td>
                  <td>RM20 X 3 Kali</td>
                </tr>
                <tr>
                  <td>Had Tuntutan</td>
                  <td>X1 / Sehari</td>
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
                  <td colspan="2">Contoh: RM20 (Deposit) + RM4 (Bonus) X 3 (Turnover) = RM72 (Win Over)</td>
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

        <!-- TOPUP RM30 X3 FREE Popup Content -->
        <div v-if="popupContent === 'topup_rm30_x3'">
          <div class="pop">
            <h1>TOPUP RM30 X3 FREE</h1>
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
                  <td>RM6</td>
                </tr>
                <tr>
                  <td>Min. Deposit</td>
                  <td>RM30 X 3 Kali</td>
                </tr>
                <tr>
                  <td>Had Tuntutan</td>
                  <td>X1 / Sehari</td>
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
                  <td colspan="2">Contoh: RM30 (Deposit) + RM6 (Bonus) X 3 (Turnover) = RM108 (Win Over)</td>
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

        <!-- TOPUP RM50 X3 FREE Popup Content -->
      <div v-if="popupContent === 'topup_rm50_x3'">
        <div class="pop">
          <h1>TOPUP RM50 X3 FREE</h1>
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
                <td>RM10</td>
              </tr>
              <tr>
                <td>Min. Deposit</td>
                <td>RM50 X 3 Kali</td>
              </tr>
              <tr>
                <td>Had Tuntutan</td>
                <td>X1 / Sehari</td>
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
                <td colspan="2">Contoh: RM50 (Deposit) + RM10 (Bonus) X 3 (Turnover) = RM180 (Win Over)</td>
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

      <div v-if="popupContent === 'topup_rm100_x3'">
        <div class="pop">
          <h1>TOPUP RM50 X3 FREE</h1>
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
                <td>RM20</td>
              </tr>
              <tr>
                <td>Min. Deposit</td>
                <td>RM100 X 3 Kali</td>
              </tr>
              <tr>
                <td>Had Tuntutan</td>
                <td>X1 / Sehari</td>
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
                <td colspan="2">Contoh: RM100 (Deposit) + RM20 (Bonus) X 3 (Turnover) = RM360 (Win Over)</td>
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
      </div>

      
    </div>
  </transition>
</template>

<script setup>
  import { ref, onMounted, onUnmounted } from 'vue';
  import { useRouter } from 'vue-router';
  import welcome_bonus_claim from "@/assets/welcome-bonus-claim.gif";
  import bonus_kumpul_harian from "@/assets/bonus-kumpulan-harian.png";
  import provider3 from "@/assets/provider3.png";
  import game_provider from "@/assets/game-provider.png"
  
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
  }

  const navigateToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.promo-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

.promo-9 {
  margin-top: 10px;
}

.promo-9 img {
  display: inline;
  height: 45px;
}

.promo-9-1 {
  margin-top: 10px;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  width: 100%;
  overflow-x: auto;
  padding-bottom: 5px;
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
  width: 100%;
  object-fit: cover;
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
  padding: 0px 10px 0px 10px;
  box-sizing: border-box;
  z-index: 1;
}

h3 {
  margin: 5px 0 5px;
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

.red-x {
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

@media screen and (max-width: 469px) and (max-width: 768px) {
  .vip-container {
  height: 120px;
  width: 103px;
}

}
</style>