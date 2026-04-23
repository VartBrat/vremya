"use client";

import { ShoppingCart } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  productId: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  className?: string;
  preventLinkNavigation?: boolean;
};

export function AddToCartButton({ className, preventLinkNavigation = false, ...props }: Props) {
  const { addItem } = useCart();

  return (
    <Button
      className={cn("h-10 w-full rounded-lg bg-zinc-100 text-zinc-900 hover:bg-zinc-200", className)}
      onClick={(event) => {
        if (preventLinkNavigation) {
          event.preventDefault();
          event.stopPropagation();
        }
        addItem(props);
      }}
    >
      <ShoppingCart className="size-4" />
      В корзину
    </Button>
  );
}
