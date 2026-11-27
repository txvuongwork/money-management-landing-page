import { Button } from "@/components/ui";

export const Hero = () => {
  return (
    <div className="bg-linear-to-b from-white to-surface-primary-2 pt-14 px-2 rounded-b-lg">
      <h3 className="text-32 leading-11.5 font-medium text-center">
        Improve Your Money Management with{" "}
        <span className="font-bold text-primary">Orbix</span>
      </h3>

      <p className="mt-6 text-sm leading-normal text-black/80 text-center">
        Simplify your business's financial management with our easy-to-use,
        scalable SaaS platform. Built for U.S. companies, our tools make complex
        processes simple.
      </p>

      <Button className="mt-8.5">Get Started</Button>

      <div className="mt-13 grid grid-cols-2 gap-4">
        <div className="bg-white h-44.5" />
        <div className="bg-white h-46" />
        <div className="bg-white col-span-2 h-95.5" />
      </div>
    </div>
  );
};
