import { cn } from "@/lib";

const base = "transition-transform duration-200 ease-[cubic-bezier(.4,0,.2,1)]";

type MenuToggleProps = {
  className?: string;
  open: boolean;
  onToggle: () => void;
};

export const MenuToggle = ({ className, open, onToggle }: MenuToggleProps) => {
  const moveDelay = open ? "delay-0" : "delay-200";
  const rotateDelay = open ? "delay-200" : "delay-0";

  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onToggle}
      className={cn(
        "grid size-7.5 place-items-center rounded-lg text-gray-900 hover:bg-gray-100 cursor-pointer",
        className,
      )}
    >
      <svg
        viewBox="0 0 30 30"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className="size-7.5 overflow-visible"
      >
        <g
          className={cn("origin-[15px_15px]", base, rotateDelay, {
            "rotate-45": open,
          })}
        >
          <line
            x1="3.75"
            y1="7.5"
            x2="26.25"
            y2="7.5"
            className={cn(base, moveDelay, { "translate-y-[7.5px]": open })}
          />
        </g>

        <line
          x1="3.75"
          y1="15"
          x2="18.75"
          y2="15"
          className={cn("origin-[3.75px_15px] transition-all duration-200", {
            "scale-x-0 opacity-0": open,
          })}
        />

        <g
          className={cn("origin-[15px_15px]", base, rotateDelay, {
            "-rotate-45": open,
          })}
        >
          <line
            x1="3.75"
            y1="22.5"
            x2="26.25"
            y2="22.5"
            className={cn(base, moveDelay, { "translate-y-[-7.5px]": open })}
          />
        </g>
      </svg>
    </button>
  );
};
