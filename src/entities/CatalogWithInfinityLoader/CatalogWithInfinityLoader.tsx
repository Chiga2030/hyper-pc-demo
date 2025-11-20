'use client'

import { RefObject, useEffect, useRef, useState } from 'react'
import { CatalogGrig } from './ui/CatalogGrig/CatalogGrig'
import { CatalogItem } from './ui/CatalogItem/CatalogItem'
import { Product } from '@/shared/api'
import { Spinner } from '@/shared/ui/spinner/spinner'
import { debounce } from 'throttle-debounce'
import { useCatalogQuery } from './api/useCatalogQuery/useCatalogQuery'

const useFetchMoreData = (
  page: RefObject<number>,
  container: RefObject<HTMLDivElement | null>,
  addData: (newData: Product[]) => void
) => {
  const { fetchData, isLoading } = useCatalogQuery()
  const [isCatalogEnded, setIsCatalogEnded] = useState(false)

  const checkIntersection = debounce(200, () => {
    if (!isLoading && container.current && page.current && !isCatalogEnded) {
      const children = container.current.children
      const lastElement = children[children.length - 1] as HTMLElement
      const delta = window.innerHeight - lastElement.offsetTop + window.scrollY

      if (delta >= 0) {
        fetchData(String(page.current + 1)).then((newData) => {
          if (!newData.length) {
            setIsCatalogEnded(true)
          }

          addData(newData)
          page.current++
        })
      }
    }
  })

  useEffect(() => {
    window.addEventListener('scroll', checkIntersection)
    window.addEventListener('load', checkIntersection)
    window.addEventListener('resize', checkIntersection)

    return () => {
      window.removeEventListener('scroll', checkIntersection)
      window.removeEventListener('load', checkIntersection)
      window.removeEventListener('resize', checkIntersection)
    }
  }, [checkIntersection])

  return { isLoading }
}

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
