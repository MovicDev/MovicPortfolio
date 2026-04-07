import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface CardImageProps {
  imageUrl: string
  title: string
  description: string
  badges: string[]
  buttonText?: string
  onButtonClick?: () => void
}

export function CardImage({ 
  imageUrl, 
  title, 
  description, 
  badges,
  buttonText = "Visit Site",
  onButtonClick 
}: CardImageProps) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 shadow-lg">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={imageUrl}
        alt={title}
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardAction>
        {badges.map((badge, index) => (
          <Badge key={index} variant="secondary">{badge}</Badge>
        ))}
      </CardAction>
      <CardFooter>
        <Button className="w-full" onClick={onButtonClick}>
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  )
}