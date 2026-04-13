import ImageCard from "./ImageCard";

const Kurtis = () => {
  return (
    <div className="mx-auto">
      <div className="text-center mt-20 mb-10">
        <h1 className="text-xl uppercase tracking-wide max-lg:px-4">
          tales of effertless yards wrapped in love
        </h1>
        <h1 className="text-2xl uppercase tracking-widest mt-2">Kurtis</h1>
      </div>
      <div className="grid grid-cols-4 max-w-400 mx-auto gap-4 max-lg:grid-cols-2 max-lg:gap-2">
        <ImageCard imagesrc="/Kurti/kurti1.jpg" />
        <ImageCard imagesrc="/Kurti/kurti2.jpg" />
        <ImageCard imagesrc="/Kurti/kurti3.jpg" />
        <ImageCard imagesrc="/Kurti/kurti4.jpg" />
      </div>
      <div className="text-center mt-10 mb-20">
        <button className="bg-[#f66e6e] px-4 py-2 text-white hover:bg-[#e55a5a]">
          View All Products
        </button>
      </div>
      {/* <div className="h-1 w-full bg-gray-200 my-20"></div> */}
    </div>
  );
};
export default Kurtis;
