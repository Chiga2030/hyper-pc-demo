import { PartialStoryFn } from 'storybook/internal/csf'
import { CatalogItem } from './CatalogItem'
import { ReactRenderer } from '@storybook/react'
import { CatalogGrig } from '../CatalogGrig/CatalogGrig'

export default {
  title: 'entities/Catalog/CatalogItem',
  component: CatalogItem,
  tags: ['autodocs'],
  decorators: [
    (Story: PartialStoryFn<ReactRenderer>) => (
      <CatalogGrig>
        <Story />
      </CatalogGrig>
    ),
  ],
  args: {
    data: {
      id: 1,
      description: 'description',
      image: '001.png',
      name: 'name',
    },
  },
}

export const Default = {}
