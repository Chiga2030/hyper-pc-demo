import { ItemGroup } from '@/shared/ui/item/item'
import { forwardRef, JSX, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export const CatalogGrig = forwardRef<HTMLDivElement, Props>(
  ({ children }: Props, ref): JSX.Element => {
    return (
      <ItemGroup ref={ref} className="grid grid-cols-4 gap-4">
        {children}
      </ItemGroup>
    )
  }
)

CatalogGrig.displayName = 'CatalogGrid'
