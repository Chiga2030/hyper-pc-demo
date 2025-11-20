import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

export default {
  title: 'shared/Card',
  component: Card,
  tags: ['autodocs'],
}

export const EmptyCard = {}

export const CardWithHeader = {
  args: {
    children: (
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
        <CardAction>Card Action</CardAction>
      </CardHeader>
    ),
  },
}

export const CardWithHeaderAndBody = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>

        <CardContent>
          <p>Card Content</p>
        </CardContent>
      </>
    ),
  },
}

export const CardWithHeaderAndBodyAndFooter = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>

        <CardContent>
          <p>Card Content</p>
        </CardContent>

        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </>
    ),
  },
}
