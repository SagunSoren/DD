import { IoMdClose } from "react-icons/io";
const SalesBannerTop = () => {
  return (
    <div>
      <div className="bg-[#F66E6E] h-10 text-white flex items-center justify-center uppercase text-sm">
        <p>5% off on your first order - WELCOME5</p>
        <button className="absolute right-4 text-white font-bold hover:opacity-70">
          <IoMdClose />
        </button>
      </div>
    </div>
  );
};
export default SalesBannerTop;
