import { createRouter, createWebHashHistory } from 'vue-router'
import { getCurrentAccount } from '../services/wallet.service'
import homeView from '../views/Home-view.vue'
import boardView from '../views/board-view.vue'
import aboutView from '../views/about-view.vue'
import playerView from '../views/player-view.vue'
import connectionView from '../views/connection-view.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  linkActiveClass: 'active',
  routes: [
    {
      path: '/',
      name: 'home',
      component: homeView,
      // Home can be open to allow local-only play before wallet connect
      meta: { requiresAuth: false }
    },
    {
      path: '/connect',
      name: 'connect',
      component: connectionView,
    },
    {
      path: '/board/:boardId',
      name: 'board',
      component: boardView,
      // Board can require wallet only if on-chain mode is enabled
      meta: { requiresAuth: false },
      children: [
        {
          path: ':playerId',
          component: playerView,
        },
      ],
    },
    {
      path: '/about',
      name: 'about',
      component: aboutView,
    },
  ],
})

// Navigation guard can be toggled via route meta or a simple flag
router.beforeEach(async (to, from, next) => {
  if (!to.meta.requiresAuth) return next()
  try {
    const account = await getCurrentAccount()
    if (!account) return next('/connect')
  } catch (error) {
    console.error('Error checking wallet connection:', error)
    return next('/connect')
  }
  return next()
})

export default router
