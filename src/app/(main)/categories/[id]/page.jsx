import CenterContent from "@/components/CenterContent";
import LeftSideCategories from "@/components/LeftSideCategories";
import RightSideSocial from "@/components/RightSideSocial";
import { getCategory, getCategoryNews } from "@/lib/dataFetching";

const CategoriesNewsPage = async ({ params }) => {
  const { id } = await params;
  const categories = await getCategory();
  const allNews = await getCategoryNews(id);
  console.log(allNews);

  return (
    <div className="container mx-auto px-3 grid grid-cols-1 md:grid-cols-12 gap-4 pt-3">
      {/* Left Sidebar */}
      <div className="md:col-span-3 lg:col-span-2 hidden md:block">
        <h1 className="mb-3 text-xl md:text-2xl text-black font-bold">
          All Categories
        </h1>
        <LeftSideCategories categories={categories} isActive={id} />
      </div>

      {/* Main Content */}
      <div className="md:col-span-6 lg:col-span-8">
        <h1 className="text-xl md:text-2xl font-semibold">Daily News Home</h1>
        <CenterContent allNews={allNews} />
      </div>

      {/* Right Sidebar */}
      <div className="md:col-span-3 lg:col-span-2">
        <RightSideSocial />
      </div>
    </div>
  );
};

export default CategoriesNewsPage;
