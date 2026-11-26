import type { FunctionComponent } from "react";
import { Button } from "@/components/ui";

const App: FunctionComponent = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-surface-1">
      <div className="flex flex-col gap-4">
        <Button variant="primary" className="w-40">
          Primary
        </Button>
        <Button variant="dark" className="w-40">
          Dark
        </Button>
        <Button variant="ghost" className="w-40">
          Ghost
        </Button>
      </div>
    </div>
  );
};

export default App;
