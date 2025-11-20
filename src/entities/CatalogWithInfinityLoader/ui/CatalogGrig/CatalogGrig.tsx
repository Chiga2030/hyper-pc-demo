import { ItemGroup } from '@/shared/ui/item/item'
import { forwardRef, JSX, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export const CatalogGrig = forwardRef<HTMLDivElement, Props>(
  ({ children }: Props, ref): JSX.Element => {
    return (
      <ItemGroup
        ref={ref}
        className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4"
      >
        {children}
      </ItemGroup>
    )
  }
)

CatalogGrig.displayName = 'CatalogGrid'
