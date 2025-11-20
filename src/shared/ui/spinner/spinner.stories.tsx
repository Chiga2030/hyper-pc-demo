import { Spinner } from './spinner'

export default {
  title: 'shared/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'select',
      options: [
        'size-3',
        'size-4',
        'size-6',
        'size-8',
        'text-red-500',
        'text-green-500',
        'text-blue-500',
        'text-yellow-500',
        'text-purple-500',
      ],
    },
  },
  args: {
    className: 'size-4',
  },
}

export const DefaultSpinner = {}

export const LargeSpinner = {
  args: {
    className: 'size-10',
  },
}

export const ColorSpinner = {
  args: {
    className: 'text-purple-500',
  },
}
