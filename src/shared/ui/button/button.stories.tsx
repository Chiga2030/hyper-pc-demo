import { Button } from './button'

export default {
  title: 'shared/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'outline',
        'ghost',
        'destructive',
        'secondary',
        'link',
      ],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
    },
    onClick: { action: 'clicked' },
  },
}

export const DefaultButton = {
  args: {
    children: 'Default Button',
    variant: 'default',
    size: 'default',
  },
}

export const OutlinedButton = {
  args: {
    children: 'Outlined Button',
    variant: 'outline',
  },
}
