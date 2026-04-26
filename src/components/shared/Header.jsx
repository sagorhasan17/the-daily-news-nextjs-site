import logo from "@/assets/mainLogo.png";
import { format } from "date-fns";
import Image from "next/image";

const Header = () => {
  return (
    <div className="text-center py-8 space-y-2 ">
      <Image
        src={logo}
        alt="logo"
        width={350}
        height={100}
        className="mx-auto"
      />
      <p className="text-sm">Journalism Without Fear or Favour</p>
      <p>{format(new Date(), "EEEE MMMM dd yyyy")}</p>
    </div>
  );
};
export default Header;
