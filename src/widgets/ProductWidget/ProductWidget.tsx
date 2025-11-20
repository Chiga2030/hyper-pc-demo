import { ProductCard } from '@/entities'
import { endPoints, type Product } from '@/shared/api'

interface Props {
  productId: string
}

export const ProductWidget = async ({ productId }: Props) => {
  const product: Product = await fetch(
    `${endPoints.catalog}/${productId}`
  ).then((answer) => answer.json())

  return <ProductCard product={product} />
}
