/**
 * Предполагается расширение данного компонента до полноценной страницы
 * с хедером, футером и подобными элементами.
 */

import { JSX, ReactNode } from 'react'
import styles from './MainTemplate.module.css'
import { cn } from '@/shared/lib/utils/cn'

interface Props {
  children: ReactNode
}

export const MainTemplate = ({ children }: Props): JSX.Element => {
  return (
    <main
      className={cn(
        styles.contentWrapper,
        'max-w-7xl',
        'bg-gray-100',
        'min-h-screen'
      )}
    >
      {children}
    </main>
  )
}
