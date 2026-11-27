import logo from "@/assets/logo.svg";
import { MenuToggle } from "./menu-toggle";
import { useState } from "react";

export const Navbar = () => {
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  return (
    <nav className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img className="w-10 aspect-square" src={logo} alt="Logo" />
        <h3 className="font-semibold text-2xl leading-6 text-black">Orbix</h3>
      </div>

      <MenuToggle
        open={openMenu}
        onToggle={() => setOpenMenu((prev) => !prev)}
      />
    </nav>
  );
};
