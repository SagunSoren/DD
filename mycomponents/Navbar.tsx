import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-md w-full">
      <div className="flex items-center  justify-between lg:px-8 py-6 max-lg:px-4">
        <div className="max-lg:hidden"></div>
        <div className="lg:hidden">
          <Drawer direction="left">
            <DrawerTrigger>
              <GiHamburgerMenu size={20} className="text-gray-500" />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerClose className="flex justify-end">
                  <button className="text-2xl">
                    <IoMdClose />
                  </button>
                </DrawerClose>
                <DrawerDescription className="flex flex-col gap-4 mt-10">
                  <p className="text-xl uppercase">salwar</p>
                  <p className="text-xl uppercase">suit</p>
                  <p className="text-xl uppercase">kurtis</p>
                  <p className="text-xl uppercase">co-ord sets</p>
                  <p className="text-xl uppercase">sarees</p>
                  <div className="h-0.5 bg-gray-300 w-full"></div>
                  <p className="text-xl uppercase">About Us</p>
                  <p className="text-xl uppercase">Contact Us</p>
                </DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </div>
        <Image src="/logo.png" alt="Logo" width={100} height={50} />
        <FaPhoneAlt className="text-gray-500" />
      </div>
      <div className="flex gap-10 uppercase items-center justify-center pb-4 max-lg:hidden">
        <p>shop</p>
        <p>New Arrivals</p>
        <p>Bestsellers</p>
        <p>meet the team</p>
        <p>contact us</p>
      </div>
    </div>
  );
};
export default Navbar;
