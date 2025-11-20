import { Product, SearchParams } from '@/shared/api/model/types'
import { CatalogWithInfinityLoader } from '../../entities/ProductCatalog/CatalogWithInfinityLoader/CatalogWithInfinityLoader'
import { catalogQuery } from '../../entities/ProductCatalog/api/catalogQuery'

interface Props {
  searchParams: SearchParams
}

export const ProductCatalog = async ({ searchParams }: Props) => {
  const { per_page: perPage = '12', page = '1' } = searchParams
  const initialData: Product[] = await (
    await catalogQuery(page, perPage)
  ).json()

  return (
    <CatalogWithInfinityLoader
      currentPage={Number(page)}
      initialData={initialData}
    />
  )
}
