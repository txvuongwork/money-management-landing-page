import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "cursor-pointer disabled:cursor-not-allowed rounded-full text-base text-text-white leading-5 font-medium w-full",
  {
    variants: {
      variant: {
        primary: "bg-primary",
        dark: "bg-black",
        ghost: "text-black bg-white",
      },
      size: {
        md: "px-10 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
