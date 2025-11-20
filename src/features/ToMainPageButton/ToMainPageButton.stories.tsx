import { ToMainPageButton } from './ToMainPageButton'
import type { ReactRenderer } from '@storybook/react'
import { PartialStoryFn } from 'storybook/internal/csf'

export default {
  title: 'features/ToMainPageButton',
  component: ToMainPageButton,
  tags: ['autodocs'],
  decorators: [
    (Story: PartialStoryFn<ReactRenderer>) => (
      <div className="h-14">
        <Story />
      </div>
    ),
  ],
}

export const Default = {}
