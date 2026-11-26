import logo from "@/assets/logo.svg";

export const Navbar = () => {
  return (
    <nav className="">
      <div className="flex items-center gap-2">
        <img className="w-10 aspect-square" src={logo} alt="Logo" />
        <h3 className="font-semibold text-2xl leading-6 text-black">Orbix</h3>
      </div>
    </nav>
  );
};
