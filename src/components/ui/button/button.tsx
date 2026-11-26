import type { ComponentProps } from "react";
import { buttonVariants, type ButtonVariantProps } from "./button.variants";
import { cn } from "@/lib";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps;

export const Button = ({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
};
