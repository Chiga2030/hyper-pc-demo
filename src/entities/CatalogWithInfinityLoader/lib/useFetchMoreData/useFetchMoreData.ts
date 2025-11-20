import { RefObject, useEffect, useState } from "react"
import { debounce } from "throttle-debounce"
import { useCatalogQuery } from "../../api/useCatalogQuery/useCatalogQuery"
import { Product } from "@/shared/api"


export const useFetchMoreData = (
  page: RefObject<number>,
  container: RefObject<HTMLDivElement | null>,
  addData: (newData: Product[]) => void
) => {
  const { fetchData, isLoading } = useCatalogQuery()
  const [ isCatalogEnded, setIsCatalogEnded ] = useState(false)

  const fetchDataWhenIntersected = debounce(200, () => {
    if (!isLoading && container.current && page.current && !isCatalogEnded) {
      const children = container.current.children
      const lastElement = children[ children.length - 1 ] as HTMLElement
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
    window.addEventListener('scroll', fetchDataWhenIntersected)
    window.addEventListener('load', fetchDataWhenIntersected)
    window.addEventListener('resize', fetchDataWhenIntersected)

    return () => {
      window.removeEventListener('scroll', fetchDataWhenIntersected)
      window.removeEventListener('load', fetchDataWhenIntersected)
      window.removeEventListener('resize', fetchDataWhenIntersected)
    }
  }, [ fetchDataWhenIntersected ])

  return { isLoading }
}
