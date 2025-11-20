import { useState } from "react"
import { catalogQuery } from "../catalogQuery"
import { useSearchParams } from 'next/navigation'


export const useCatalogQuery = () => {
  const [ isLoading, setIsLoading ] = useState(false)
  const params = useSearchParams()


  const fetchData = async (page?: string, perPage?: string) => {
    setIsLoading(true)

    const newData = (await catalogQuery(page || params.get('page') || '1', perPage || params.get('per_page') || '12')).json()

    setIsLoading(false)

    return newData
  }

  return {
    isLoading,
    fetchData
  }
}
