import { endPoints, Product } from '@/shared/api'
import { Button } from '@/shared/ui/button/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from '@/shared/ui/card/card'
import { Heart } from 'lucide-react'
import Image from 'next/image'

interface Props {
  product: Product
}

export const ProductCard = ({ product }: Props) => {
  return (
    <Card className="overflow-hidden p-4 h-full">
      <CardContent className={'flex gap-4'}>
        <div
          className={
            'w-[500px] h-[100%] gap-4 flex flex-col justify-between h-auto'
          }
        >
          <div>
            <CardTitle className={'p-4'}>{product.name}</CardTitle>
            <CardDescription>{product.description}</CardDescription>
          </div>

          <div className={'flex justify-between align-center'}>
            <Button>Добавить в корзину</Button>
            <Button variant="outline" size="icon" aria-label="Submit">
              <Heart />
            </Button>
          </div>
        </div>

        <div className={'relative w-17 h-64 flex flex-col justify-center'}>
          <Image
            src={`${endPoints.images}/${product.image}`}
            alt={product.name}
            height={300}
            width={300}
          />
        </div>
      </CardContent>
    </Card>
  )
}
