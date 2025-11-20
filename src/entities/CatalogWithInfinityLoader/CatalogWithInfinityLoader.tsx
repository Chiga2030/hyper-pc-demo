'use client'

import { useRef, useState } from 'react'
import { CatalogGrig } from './ui/CatalogGrig/CatalogGrig'
import { CatalogItem } from './ui/CatalogItem/CatalogItem'
import { Product } from '@/shared/api'
import { Spinner } from '@/shared/ui/spinner/spinner'
import { useFetchMoreData } from './lib/useFetchMoreData/useFetchMoreData'

interface Props {
  currentPage: number
  initialData: Product[]
}

export const CatalogWithInfinityLoader = ({
  currentPage = 1,
  initialData,
}: Props) => {
  const [data, setData] = useState(initialData)
  const page = useRef(currentPage)

  const addData = (newData: Product[]) => {
    setData((prev) => prev.concat(newData))
  }

  const containerRef = useRef<HTMLDivElement>(null)

  const { isLoading } = useFetchMoreData(page, containerRef, addData)

  return (
    <>
      <CatalogGrig ref={containerRef}>
        {data.map((item) => (
          <CatalogItem key={item.id} data={item} />
        ))}
      </CatalogGrig>

      {isLoading && (
        <div className={'fixed top-10 left-10'}>
          <Spinner className={'size-8'} />
        </div>
      )}
    </>
  )
}
