import { TrendIcon } from "@/components/icons";
import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

const LINE_PATH =
  "M0.677734 29.2286L12.1417 16.1888C14.9107 13.0393 19.7718 12.9045 22.711 15.8958L23.3271 16.5228C25.7573 18.9961 29.6027 19.3918 32.4857 17.4654L40.9033 11.8407C43.8848 9.84848 47.8768 10.3471 50.2766 13.0115L62.397 26.4682C64.6398 28.9581 68.3013 29.577 71.2378 27.9624L72.747 27.1326C75.3506 25.701 78.5654 26.0112 80.8473 27.9141L86.7324 32.8218C89.898 35.4616 94.6278 34.9189 97.1132 31.6306L104.862 21.3785C107.166 18.3307 111.527 17.7783 114.518 20.1556C117.852 22.8055 122.773 21.7738 124.762 18.0081L131.765 4.74981C134.199 0.139637 140.569 -0.447446 143.806 3.63999L149.09 10.3135C151.517 13.3786 155.943 13.9541 159.073 11.6115L160.047 10.8831C163.786 8.08427 169.16 9.52109 171.003 13.8131L179.453 33.483C181.278 37.7328 186.91 38.6289 189.965 35.1555C192.488 32.2857 196.966 32.3081 199.461 35.2029L206.342 43.1873C209.379 46.7117 214.909 46.4838 217.646 42.7213L229.092 26.9875C231.668 23.4465 236.778 22.9964 239.934 26.0325L242.36 28.3667C245.873 31.7472 251.658 30.7441 253.828 26.3782L258.554 16.8704C261.439 11.0641 269.923 11.7122 271.893 17.8895L277.649 35.9325C279.533 41.8394 287.497 42.7784 290.703 37.4717L292.123 35.1214C293.831 32.2955 297.666 31.6772 300.175 33.8232C302.582 35.8821 306.242 35.4086 308.046 32.8049L311.681 27.558C314.678 23.2326 321.147 23.4647 323.826 27.9936L333.164 43.779C335.326 47.4325 340.158 48.441 343.6 45.9569L351.641 40.1542";

export const StockChartPreview = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          lineRef.current,
          { attr: { "stroke-dashoffset": 1 } },
          {
            attr: { "stroke-dashoffset": 0 },
            duration: 2,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="bg-white rounded-3xl px-6 pt-5 pb-7">
      <div className="flex items-center justify-between">
        <div className="size-9 flex items-center justify-center border rounded-full border-natural-6">
          <TrendIcon className="size-4 text-black" />
        </div>

        <p className="font-medium text-lg text-black">
          <span className="text-primary">$</span> 16, 073.49
        </p>
      </div>

      <svg
        viewBox="0 0 353 49"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block text-primary h-14 -mx-6 w-[calc(100%+3rem)] mask-[linear-gradient(to_right,transparent,black_37.5%,black_62.5%,transparent)]"
      >
        <path
          ref={lineRef}
          d={LINE_PATH}
          pathLength={1}
          strokeDasharray={1}
          strokeWidth={1.8}
          strokeLinecap="round"
          stroke="currentColor"
        />
      </svg>

      <div className="flex items-center justify-between mt-6">
        <div className="space-y-1">
          <p className="text-lg font-medium">Main Stocks</p>
          <p className="text-10 font-medium text-black/80">
            Extended & Limited
          </p>
        </div>

        <span className="inline-block px-3.5 py-2.5 rounded-full border border-black/8 text-sm text-primary">
          + 9.3%
        </span>
      </div>
    </div>
  );
};
