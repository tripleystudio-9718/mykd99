import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/components/HomePage.vue';
import Login from '@/components/Login.vue';
import Register from '@/components/Register.vue';
import Chat from '@/components/chat.vue';
import Promo from '@/components/Promo.vue';
import Soccer from '@/components/Soccer.vue';
import About from '@/components/About.vue';
import megah5 from '@/components/slot-game/megah5.vue';
import acewin from '@/components/slot-game/acewin.vue';
import funta_gaming from '@/components/slot-game/funta-gaming.vue';
import epic_win from '@/components/slot-game/epicwin.vue';
import pengasus from '@/components/slot-game/pengasus.vue';
import ka_gaming from '@/components/slot-game/ka-gaming.vue';
import monkey888 from '@/components/slot-game/monkey888.vue';
import joker from '@/components/slot-game/joker.vue';
import uu_slot from '@/components/slot-game/uu-slot.vue';
import playstar from '@/components/slot-game/playstar.vue';
import jili from '@/components/fish-game/jili.vue';
import bt_gaming from '@/components/slot-game/bt-gaming.vue';
import live22 from '@/components/slot-game/live22.vue';
import rsg from '@/components/slot-game/rsg.vue';
import spadegaming from '@/components/slot-game/spadegaming.vue';
import playtech from '@/components/slot-game/playtech.vue';
import nextspin from '@/components/slot-game/nextspin.vue';
import pragmatic_play from '@/components/slot-game/pragmatic-play.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
  },
  {
    path: '/promo',
    name: 'Promo',
    component: Promo,
  },
  {
    path: '/chat',
    name: 'chat',
    component: Chat,
  },
  {
    path: '/soccer',
    name: 'soccer',
    component: Soccer,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/megah5',
    name: 'megah5',
    component: megah5,
  },
  {
    path: '/acewin',
    name: 'acewin',
    component: acewin,
  },
  {
    path: '/funta-gaming',
    name: 'funta-gaming',
    component: funta_gaming,
  },
  {
    path: '/epicwin',
    name: 'epicwin',
    component: epic_win,
  },
  {
    path: '/pengasus',
    name: 'pengasus',
    component: pengasus,
  },
  {
    path: '/ka-gaming',
    name: 'ka-gaming',
    component: ka_gaming,
  },
  {
    path: '/monkey888',
    name: 'monkey888',
    component: monkey888,
  },
  {
    path: '/playstar',
    name: 'playstar',
    component: playstar,
  },
  {
    path: '/jili',
    name: 'jili',
    component: jili,
  },
  {
    path: '/joker',
    name: 'joker',
    component: joker,
  },
  {
    path: '/uu-slot',
    name: 'uu-slot',
    component: uu_slot,
  },
  {
    path: '/bt-gaming',
    name: 'bt-gaming',
    component: bt_gaming,
  },
  {
    path: '/live22',
    name: 'live22',
    component: live22,
  },
  {
    path: '/rsg',
    name: 'rsg',
    component: rsg,
  },
  {
    path: '/spadegaming',
    name: 'spadegaming',
    component: spadegaming,
  },
  {
    path: '/playtech',
    name: 'playtech',
    component: playtech,
  },
  {
    path: '/nextspin',
    name: 'nextspin',
    component: nextspin,
  },
  {
    path: '/pragmatic-play',
    name: 'pragmatic-play',
    component: pragmatic_play,
  },
  // {
  //   path: '/:gameId',
  //   name: 'SlotGame',
  //   component: () => {
  //     return new Promise((resolve, reject) => {
  //       const gameId = window.location.pathname.substring(1);
  //       import(`@/components/slot-game/${gameId}.vue`)
  //         .then(component => {
  //           resolve(component.default);
  //         })
  //         .catch(error => {
  //           console.error(`Failed to load game: ${gameId}`, error);
  //         });
  //     });
  //   }
  // }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
