import { endPoints, Product } from '@/shared/api'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from '@/shared/ui/item/item'
import Image from 'next/image'
import Link from 'next/link'
import { JSX } from 'react'

interface Props {
  data: Product
}

export const CatalogItem = ({ data }: Props): JSX.Element => {
  return (
    <Link href={`/${data.id}`}>
      <Item variant="outline" className={'hover:bg-red-100 cursor-pointer'}>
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
    </Link>
  )
}
