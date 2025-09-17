<template> 
    <div class="promo-6">
        <img :src="agent_comission" alt="welcome bonus">
    </div>

    <div v-if="isMobile" class="promo-6-1">
      <div class="img-wrapper no-gradient" @click="showPopup('new_register')">
          <img :src="welcome_bonus_claim_1" alt="vip 400">
          <div class="text-overlay">
              <h3>NEW REGISTER FREE</h3>
              <div class="price-2">RM30</div>
          </div>
      </div>
  </div>

  <div v-if="isMobile" class="promo-6-1">
    <div class="img-wrapper no-gradient" @click="showPopup('free_credit_365')">
        <img :src="welcome_bonus_claim" alt="vip 200">
        <div class="text-overlay">
            <h3>FREE CREDIT 365 HARI</h3>
            <div class="price">RM12</div>
        </div>
    </div>
    <div class="vip-container" @click="showPopup('free_share_bonus')">
        <img :src="welcome_bonus_claim" alt="vip 300">
        <div class="text-overlay">
            <h3>FREE SHARE BONUS</h3>
            <div class="price">RM10</div>
        </div>
    </div>

    <div class="vip-container" @click="showPopup('downline_deposit_bonus')">
      <img :src="welcome_bonus_claim" alt="vip 300">
      <div class="text-overlay">
          <h3>Downline 1st Deposit Bonus</h3>
          <div class="price">RM2</div>
      </div>
  </div>
</div>

  <div v-if="isMobile" class="promo-6-1">
    <div class="vip-container" @click="showPopup('two_day_rebate')">
        <img :src="welcome_bonus_claim" alt="vip 300">
        <div class="text-overlay">
            <h3>2 Days Rebate</h3>
            <div class="price-2">6%</div>
        </div>
    </div>
    <div class="vip-container" @click="showPopup('weekly_commission')">
        <img :src="welcome_bonus_claim" alt="vip 300">
        <div class="text-overlay">
            <h3>Weekly Commission</h3>
            <div class="price">5%</div>
        </div>
    </div>
    <div class="vip-container" @click="showPopup('lucky_draw')">
      <img :src="welcome_bonus_claim" alt="vip 300">
      <div class="text-overlay">
          <h3>LUCKY DRAW</h3>
          <div class="price-2">MYR ?</div>
      </div>
  </div>
</div>

<div v-if="isMobile" class="promo-6-1">
  <div class="img-wrapper no-gradient" @click="showPopup('free_credit_telegram_channel')">
      <img :src="welcome_bonus_claim_1" alt="vip 400">
      <div class="text-overlay">
          <h3>FREE Credit Trusted Telegram Channel</h3>
      </div>
  </div>
</div>

    <div v-if="!isMobile" class="promo-6-1">
        <div class="img-wrapper no-gradient" @click="showPopup('new_register')">
            <img :src="welcome_bonus_claim_1" alt="vip 400">
            <div class="text-overlay">
                <h3>NEW REGISTER FREE</h3>
                <div class="price-2">RM30</div>
            </div>
        </div>
        <div class="img-wrapper no-gradient" @click="showPopup('free_credit_365')">
            <img :src="welcome_bonus_claim" alt="vip 200">
            <div class="text-overlay">
                <h3>FREE CREDIT 365 HARI</h3>
                <div class="price">RM12</div>
            </div>
        </div>
        <div class="vip-container" @click="showPopup('free_share_bonus')">
            <img :src="welcome_bonus_claim" alt="vip 300">
            <div class="text-overlay">
                <h3>FREE SHARE BONUS</h3>
                <div class="price">RM10</div>
            </div>
        </div>
        <div class="vip-container" @click="showPopup('downline_deposit_bonus')">
            <img :src="welcome_bonus_claim" alt="vip 300">
            <div class="text-overlay">
                <h3>Downline 1st Deposit Bonus</h3>
                <div class="price">RM2</div>
            </div>
        </div>
        <div class="vip-container" @click="showPopup('two_day_rebate')">
            <img :src="welcome_bonus_claim" alt="vip 300">
            <div class="text-overlay">
                <h3>2 Days Rebate</h3>
                <div class="price-2">6%</div>
            </div>
        </div>
        <div class="vip-container" @click="showPopup('weekly_commission')">
            <img :src="welcome_bonus_claim" alt="vip 300">
            <div class="text-overlay">
                <h3>Weekly Commission</h3>
                <div class="price">5%</div>
            </div>
        </div>
    </div>
    <div v-if="!isMobile" class="promo-6-1">
        <div class="vip-container" @click="showPopup('lucky_draw')">
            <img :src="welcome_bonus_claim" alt="vip 300">
            <div class="text-overlay">
                <h3>LUCKY DRAW</h3>
                <div class="price-2">MYR ?</div>
            </div>
        </div>
        <div class="img-wrapper no-gradient" @click="showPopup('free_credit_telegram_channel')">
            <img :src="welcome_bonus_claim_1" alt="vip 400">
            <div class="text-overlay">
                <h3>FREE Credit Trusted Telegram Channel</h3>
            </div>
        </div>
    </div>

    <!-- Popup Modal -->
    <transition name="fade">
        <div v-if="showModal" class="popup" @click.self="closePopup">
            <div class="popup-content" @click.stop>
                <!-- New Register Free Popup -->
                <div v-if="popupContent === 'new_register'">
                    <div class="pop">
                        <h1>NEW REGISTER FREE RM30</h1>
                        <div class="bottom-line"></div>
                          <p>Keperluan</p>
                          <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                          </ul>
                          <img :src="provider3">  
                          <div class="table-container">
                            <table>
                                <tr>
                                    <td>BONUS</td>
                                    <td>RM30</td>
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
                                    <td style="color: red;">Beli / Simpan Free Game / Save Wild / Save Angpau</td>
                                </tr>
                                <tr class="notes-row">
                                    <td colspan="2">• Deposit, Free Credit, Rebate Dan Komisen Tidak Boleh Digabung. <br> <span style="color:green"><span style="color: rgb(51, 51, 51);">✔️</span>Telco Pin (Digi, Maxis, Celcom, Umobile)</span> dibenarkan claim bonus kecuali <span style="color: red;">❌Telco Pin</span></td>
                                </tr>
                                <tr class="warning-row">
                                    <td colspan="2">⚠️⚠️Bank Account / Nama Info salah akan forfeited semua point .<br>⚠️⚠️ Langgar Syarat Akan Forfeited Semua Point</td>
                                </tr>
                                <tr>
                                    <td>MM GROUP VISI & MISI</td>
                                    <td><span style="color:green">Kewujudan MM Group adalah untuk menjamin setiap pengeluaran anda berjaya dan selamat.</span></td>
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

                <div v-if="popupContent === 'free_credit_365'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>FREE CREDIT 365 HARI</h1>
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
                            <td>RM12</td>
                            </tr>
                            <tr>
                            <td>Had Tuntutan</td>
                            <td>X1 / Sehari</td>
                            </tr>
                            <tr>
                            <td>Min. Cuci</td>
                            <td>RM600</td>
                            </tr>
                            <tr>
                            <td>Max. Cuci</td>
                            <td>RM12</td>
                            </tr>
                            <tr>
                            <td>Turnover</td>
                            <td class="red-x">❌</td>
                            </tr>
                            <tr>
                            <td>Rollover</td>
                            <td class="red-x">❌</td>
                            </tr>
                            <tr>
                            <td>✅ Dibenarkan Main</td>
                            <td>MEGAH5 & ACEWIN & EPICWIN SLOT GAME Sahaja</td>
                            </tr>
                            <tr>
                            <td>❌ Tidak Boleh</td>
                            <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpau</td>
                            </tr>
                            <tr>
                            <td>❌ Game Yang Tidak Boleh Main</td>
                            <td style="color: red;">⚠️⚠️ Kalau Dapat Check Main Game Selain MEGAH5 Slots, Semua Point Akan Forfeited, Tidak Terima Sebarang Alasan</td>
                            </tr>
                            <tr class="notes-row">
                            <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'free_share_bonus'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>FREE SHARE BONUS</h1>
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
                                <td>RM10 / Downline</td>
                              </tr>
                              <tr>
                                <td>Turnover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Rollover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Max. Cuci</td>
                                <td>5%</td>
                              </tr>
                              <tr>
                                <td>Cuci Terus</td>
                                <td>✅</td>
                              </tr>
                              <tr class="deposit-row">
                                <td colspan="2">Deposit Min. RM10 Untuk Membuka Bonus</td>
                              </tr>
                              <tr>
                                <td>✅ Dibenarkan Main</td>
                                <td>Jili<br>(Slot Game Sahaja)</td>
                              </tr>
                              <tr>
                                <td>❌ Tidak Boleh</td>
                                <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpau</td>
                              </tr>
                              <tr class="notes-row">
                                <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'downline_deposit_bonus'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>Downline 1st Deposit Bonus</h1>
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
                                <td>RM3 / Downline</td>
                              </tr>
                              <tr>
                                <td>Min. Downline Deposit</td>
                                <td>RM30</td>
                              </tr>
                              <tr>
                                <td>Turnover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Rollover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Max. Cuci</td>
                                <td>RM1,888</td>
                              </tr>
                              <tr>
                                <td>Cuci Terus</td>
                                <td>✅</td>
                              </tr>
                              <tr>
                                <td>✅ Dibenarkan Main</td>
                                <td>Semua Slot Games</td>
                              </tr>
                              <tr>
                                <td>❌ Tidak Boleh</td>
                                <td style="color: red;">Beli / Simpan Free Game /Save Wild / Save Angpau</td>
                              </tr>
                              <tr class="notes-row">
                                <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'two_day_rebate'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>2 Days Rebate</h1>
                        <div class="bottom-line"></div>
                        
                        <p>Keperluan</p>
                        <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                        </ul>
                        
                        <img :src="provider3">
                        
                        <div class="table-container">
                            <table>
                              <tr>
                                <td>Lose Rebat</td>
                                <td>3% / Sehari</td>
                              </tr>
                              <tr>
                                <td>Win Rebat</td>
                                <td>0.1% / Sehari</td>
                              </tr>
                              <tr>
                                <td>Tempoh Rebat</td>
                                <td>2 Hari</td>
                              </tr>
                              <tr class="announce-row">
                                <td colspan="2">
                                  Contoh: Anda Menang RM1000, Akan Menerima RM1 (0.1%) Untuk 2 Hari.<br>
                                  Anda Kalah RM100, Akan Menerima RM3 (3%) Untuk 2 Hari.
                                </td>
                              </tr>
                              <tr>
                                <td>Max. Cuci</td>
                                <td>RM1,888</td>
                              </tr>
                              <tr>
                                <td>Turnover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Rollover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Cuci Terus</td>
                                <td>✅</td>
                              </tr>
                              <tr>
                                <td>✅ Dibenarkan Main</td>
                                <td>Semua Games</td>
                              </tr>
                              <tr>
                                <td>❌ Tidak Boleh</td>
                                <td style="color: red;">Simpan / Beli Free Game /Save Wild / Save Angpaw</td>
                              </tr>
                              <tr class="notes-row">
                                <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'weekly_commission'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>Weekly Commission</h1>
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
                                <td>X1 / Setiap Isnin 12pm</td>
                              </tr>
                              <tr>
                                <td>Max. Withdraw</td>
                                <td>RM2,888</td>
                              </tr>
                              <tr>
                                <td>Turnover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Rollover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Cuci Terus</td>
                                <td>✅</td>
                              </tr>
                              <tr>
                                <td>✅ Dibenarkan Main</td>
                                <td>Semua Games</td>
                              </tr>
                              <tr>
                                <td>❌ Tidak Boleh</td>
                                <td style="color: red;">Simpan / Beli Free Game /Save Wild / Save Angpaw</td>
                              </tr>
                              <tr class="notes-row">
                                <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'lucky_draw'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>LUCKY DRAW</h1>
                        <div class="bottom-line"></div>
                        
                        <p>Keperluan</p>
                        <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                        </ul>
                        
                        <img :src="provider3">
                        
                        <div class="table-container">
                            <table>
                              <tr>
                                <td>Keperluan</td>
                                <td>Setiap Topup <span class="highlight">RM10</span> Akan Dpt 1 Nombor , Topup <span class="highlight">RM20</span> Akan Dpt 2 Nombor</td>
                              </tr>
                              <tr>
                                <td>4D Result</td>
                                <td>Grand Lotto</td>
                              </tr>
                              <tr>
                                <td>Masa Keputusan</td>
                                <td>Setiap Hari 9pm</td>
                              </tr>
                              <tr>
                                <td>Max. Withdraw</td>
                                <td>RM888</td>
                              </tr>
                              <tr>
                                <td>Turnover</td>
                                <td class="red-x">❌</td>
                              </tr>
                              <tr>
                                <td>Rollover</td>
                                <td>X3</td>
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
                                <td colspan="2">• Deposit, Free Kredit, Rebate Dan Komisen Tidak Boleh Digabung.</td>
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

                <div v-if="popupContent === 'free_credit_telegram_channel'">
                    <!-- FREE CREDIT 365 HARI Popup Content -->
                    <div class="pop">
                        <h1>FREE Credit Trusted Telegram Channel</h1>
                        <div class="bottom-line"></div>
                        
                        <p>Keperluan</p>
                        <ul class="keperluan">
                            <li>Join Telegram for Game Tips Winning ➡️ Daftar</li>
                            <li style="font-style: normal;">JOIN TRUSTED WALLET CHANNEL</li>
                            <li style="font-style: normal;">NOT FREE CREDIT / BONUS</li>
                        </ul>
                        
                        <img :src="telegram_img">
                        <p class="telegram-p-1">MM GROUP VISI & MISI</p>
                        <p class="telegram-p-2">Kewujudan MM Group adalah untuk menjamin setiap pengeluaran anda berjaya dan selamat.</p>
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
import welcome_bonus_claim_1 from "@/assets/welcome_bonus_claim_1.gif";
import agent_comission from "@/assets/agent-comission.png";
import provider3 from "@/assets/provider3.png";
import game_provider from "@/assets/game-provider.png";
import telegram_img from "@/assets/telegram_img.png";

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
    
    // Add this to your script section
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
.promo-6 {
    margin-top: 10px;
}

.promo-6 img {
    display: inline;
    height: 45px;
}

.promo-6-1 {
    margin-top: 10px;
    display: flex;
    gap: 10px;
}

.img-wrapper {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
}

.img-wrapper img {
    height: 120px;
    position: relative;
    display: block;
}

.overlay-dark {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, .4);
    pointer-events: none;
    z-index: 2;
}

/* Normal img-wrapper gets the overlay */
.img-wrapper:not(.no-gradient)::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, .4);
    pointer-events: none;
    z-index: 2;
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
    background: rgba(0, 0, 0, .4);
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
    padding: 10px 0px 0px 0px;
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
    margin-bottom: 30px; /* Add space at bottom to push text up */
}

.price-2 {
    font-weight: bold;
    font-size: 15px;
    color: #d61d28;
    position: relative;
    z-index: 0;
    text-align: center;
    width: 100%;
    margin-top: 15px;
    margin-bottom: 30px; /* Add space at bottom to push text up */
}

p {
    min-height: 35px;
}

/* Increase z-index for text on non-gradient cards so text is visible */
.no-gradient .text-overlay {
    z-index: 3;
}

/* Popup Modal Styling */
.popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex; /* Keep flex for centering */
  justify-content: center;
  align-items: flex-start; /* Align to top, but with padding */
  z-index: 1000;
  overflow-y: auto;
  padding: 0;
}

.popup-content {
  background-color: white;
  margin: auto; /* This will center vertically for short content */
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

/* Hide scrollbars but maintain functionality */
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

/* ----- Table Styling for Agent Commission Popups ----- */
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

/* Additional CSS for Lucky Draw popup */
.highlight {
  background-color: #ffff00; /* Yellow highlight */
  padding: 2px 5px;
  font-weight: bold;
  color: #000;
  border-radius: 3px;
}

/* Style for the X3 rollover - different from red X */
tr:nth-child(6) td:nth-child(2) {
  color: #000;
  font-weight: bold;
}

/* Fade Transition */
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter, .fade-leave-to {
    opacity: 0;
}

.telegram-p-1, .telegram-p-2{
    text-align: center !important;
}

.telegram-p-1 {
    font-weight: 100;
    font-size: 13px;
}

.telegram-p-2 {
    font-weight: 100;
    font-size: 13px;
    color: green;
}
</style>