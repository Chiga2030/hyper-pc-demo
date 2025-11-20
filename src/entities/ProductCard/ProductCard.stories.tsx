import { PartialStoryFn } from 'storybook/internal/csf'
import { ProductCard } from './ProductCard'
import { ReactRenderer } from '@storybook/react'
import { MainTemplate } from '../MainTemplate/MainTemplate'

export default {
  title: 'entities/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  decorators: [
    (Story: PartialStoryFn<ReactRenderer>) => (
      <MainTemplate>
        <Story />
      </MainTemplate>
    ),
  ],
  args: {
    product: {
      id: 1,
      description: 'description',
      image: '001.png',
      name: 'name',
    },
  },
}

export const Default = {}
