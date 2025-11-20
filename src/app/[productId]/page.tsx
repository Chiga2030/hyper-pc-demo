import { ToMainPageButton } from '@/features'
import { SearchParams } from '@/shared/api/model/types'
import { ProductWidget } from '@/widgets'

interface Props {
  searchParams?: Promise<SearchParams>
  params: Promise<{
    productId: string
  }>
}

export default async function ProductPage({ params }: Props) {
  const { productId } = (await params) || {}

  return (
    <>
      <ToMainPageButton />
      <ProductWidget productId={productId} />
    </>
  )
}
