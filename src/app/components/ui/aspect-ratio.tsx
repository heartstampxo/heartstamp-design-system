"use client";

import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";
import { markUsed } from "../../../usage";

function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  markUsed("AspectRatio");
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />;
}

export { AspectRatio };
