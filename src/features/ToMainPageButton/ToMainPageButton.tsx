import { Button } from '@/shared/ui/button/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/shared/ui/tooltip/tooltip'
import { MoveLeft } from 'lucide-react'
import Link from 'next/link'

export const ToMainPageButton = () => {
  return (
    <Link href={'/'}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={'outline'}
            className={'absolute left-10 top-10'}
            popover={'hint'}
          >
            <MoveLeft />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>На главную страницу</p>
        </TooltipContent>
      </Tooltip>
    </Link>
  )
}
