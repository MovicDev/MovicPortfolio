import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ServiceItem {
  value: string
  trigger: string
  content: string
}

interface AccordionBordersProps {
  services?: ServiceItem[]
  defaultValue?: string
  className?: string
}

export function AccordionBorders({ 
  services = [],
  defaultValue = "billing",
  className = ""
}: AccordionBordersProps) {
  // Default services if none provided
  const defaultServices = [
    {
      value: "Development",
      trigger: "How does development work?",
      content: "Our development process is designed to be efficient and scalable. We use modern technologies and best practices to ensure high-quality deliverables.",
    },
    {
      value: "Design",
      trigger: "What design services do you offer?",
      content: "We offer UI/UX design services to create intuitive and visually appealing interfaces. Our design team works closely with clients to understand their needs and deliver custom solutions.",
    },
    {
      value: "Integrations",
      trigger: "What integrations do you support?",
      content: "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
    }   
  ]

  const itemsToRender = services.length > 0 ? services : defaultServices

  return (
    <Accordion
      type="single"
      collapsible
      className={`w-full rounded-lg mt-4 ${className}`}
      defaultValue={defaultValue}
    >
      {itemsToRender.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="border-b px-4 last:border-b-0 data-[state=open]:bg-black/95 data-[state=open]:text-white rounded-lg transition-colors"
        >
          <AccordionTrigger className="data-[state=open]:text-white lg:text-3xl ">
            {item.trigger}
          </AccordionTrigger>
          <AccordionContent className="data-[state=open]:text-white/80 lg:text-lg">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}