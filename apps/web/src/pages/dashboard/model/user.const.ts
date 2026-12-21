import { Locale } from '@shared/i18n'

import type { IUser } from '../types'

export const USER: Record<Locale, IUser> = {
  [Locale.Ru]: { name: 'Кирилл Михайлов', email: 'kirill@example.com' },
  [Locale.En]: { name: 'Kirill Mikhailov', email: 'kirill@example.com' },
}
