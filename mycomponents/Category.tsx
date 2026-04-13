import CategoryCard from "./Cards/CategoryCard";

const Category = () => {
  return (
    <div className="max-w-400 mx-auto">
      <div className="text-center text-3xl mt-10">
        <h1>Shop by Category</h1>
      </div>
      <div className="grid grid-cols-4 max-lg:grid-cols-2 max-lg:gap-1 gap-8 mt-10">
        <CategoryCard category="Sarees" imagesrc="/Saree/saree1.jpg" />
        <CategoryCard category="Kurtis" imagesrc="/Kurti/kurti1.jpg" />
        <CategoryCard category="Salwar Suit" imagesrc="/salwar/salwar1.jpg" />
        <CategoryCard category="Co-ord sets" imagesrc="/coordset/image1.jpg" />
      </div>
    </div>
  );
};
export default Category;
