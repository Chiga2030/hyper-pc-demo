import { endPoints, } from "@/shared/api";


export const catalogQuery = (page: string, perPage: string) => fetch(endPoints.catalog + `?page=${ page }&per_page=${ perPage }`)
