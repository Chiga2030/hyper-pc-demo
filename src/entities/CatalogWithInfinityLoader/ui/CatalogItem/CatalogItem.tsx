import { endPoints, Product } from '@/shared/api'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from '@/shared/ui/item'
import Image from 'next/image'
import { JSX } from 'react'

interface Props {
  data: Product
}

export const CatalogItem = ({ data }: Props): JSX.Element => {
  return (
    <Item variant="outline">
      <ItemHeader>
        <Image
          src={endPoints.images + '/' + data.image}
          alt={data.name}
          loading={'eager'}
          width={300}
          height={300}
          className="aspect-square w-full rounded-sm object-contain"
        />
      </ItemHeader>
      <ItemContent>
        <ItemTitle>{data.name}</ItemTitle>
        <ItemDescription>{data.description}</ItemDescription>
      </ItemContent>
    </Item>
  )
}
