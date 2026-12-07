import { cn } from "./utils";
import { markUsed } from "../../../usage";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  markUsed("Skeleton");
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
