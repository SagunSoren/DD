import Image from "next/image";

const ImageCard = ({ imagesrc }: { imagesrc: string }) => {
  return (
    <div>
      <div className="relative h-120 max-lg:h-100  w-full group mt-4 overflow-hidden">
        <Image
          src={imagesrc}
          alt="saree image"
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover group-hover:translate-x-2 scale-105 duration-400"
        />
      </div>
      <div className="text-center ">
        <h2 className="uppercase">Chandrika</h2>
        <p>Rs. 3,600</p>
      </div>
    </div>
  );
};
export default ImageCard;
