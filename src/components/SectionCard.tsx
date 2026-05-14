import { forwardRef, type HTMLAttributes } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SectionCardProps = HTMLAttributes<HTMLDivElement>;

export const SectionCard = forwardRef<HTMLDivElement, SectionCardProps>(({ className, ...props }, ref) => (
  <Card ref={ref} className={cn("p-4", className)} {...props} />
));

SectionCard.displayName = "SectionCard";
