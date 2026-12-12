// les mois commencent à 0 en JS : 11 = décembre
export const DEADLINE = new Date(2026, 11, 12, 23, 0, 0)

// le pseudo "resultat" est converti en email dans Login.vue
export const RESULT_EMAIL = 'resultat@monsite.app'

export const isClosed = () => Date.now() >= DEADLINE.getTime()
export const hasFullAccess = (user) => user?.email === RESULT_EMAILn