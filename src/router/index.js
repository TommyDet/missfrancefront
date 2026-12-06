import {createRouter, createWebHistory} from 'vue-router'
import {supabase} from '@/lib/supabase'
import {isClosed, hasFullAccess} from '@/lib/config'
import Login from '@/views/Login.vue'
import Accueil from '@/views/Accueil.vue'
import Resultat from '@/views/Resultat.vue'

const routes = [
    { path: '/', redirect: '/accueil' },
    { path: '/login', component: Login },
    { path: '/accueil', component: Accueil },
    { path: '/resultat', component: Resultat },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to) => {
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) return to.path !== '/login' ? '/login' : true

    // après la fin du timer : seule la page résultats, sauf pour le compte "resultat"
    if (isClosed() && !hasFullAccess(session.user)) {
        return to.path === '/resultat' ? true : '/resultat'
    }

    if (to.path === '/login') return '/accueil'
})

export default router