import Image from "next/image";

const CategoryCard = ({
  category,
  imagesrc,
}: {
  category: string;
  imagesrc: string;
}) => {
  return (
    <div>
      <div className="relative h-150 max-lg:h-100 w-full group overflow-hidden">
        <Image
          src={imagesrc}
          alt="Category Image"
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover group-hover:scale-105 duration-400 "
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-80" />

        <div className="absolute inset-0 flex items-center flex-col justify-end">
          <h2 className="text-white text-4xl  drop-shadow-lg mb-8">
            {category}
          </h2>
          <button className="bg-white text-black px-4 py-2 mb-12">
            View Products
          </button>
        </div>
      </div>
    </div>
  );
};
export default CategoryCard;
