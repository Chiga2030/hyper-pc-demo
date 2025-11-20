import { ProductCatalog } from "@/entities";
import { SearchParams } from "@/shared/api/model/types";
import { redirect } from "next/navigation";


interface Props {
  searchParams?: Promise<SearchParams>
}



export default async function Main ({ searchParams }: Props) {
  const params = await searchParams || {}

  if (Number(params.per_page) < 10) {
    redirect(`/?per_page=10`);
  } else if (Number(params.per_page) > 80) {
    redirect(`/?per_page=80`);
  }


  return (
    <ProductCatalog searchParams={ params } />
  );
}
