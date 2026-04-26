import RightSideSocial from "@/components/RightSideSocial";
import { getNewsDetails } from "@/lib/dataFetching";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";

const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;
  const newsDetails = await getNewsDetails(id);

  return (
    <div className="container mx-auto px-3 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Content */}
      <div className="lg:col-span-9">
        <div className="bg-base-100 shadow-sm rounded-lg overflow-hidden mb-6">
          <figure>
            <Image
              src={newsDetails.image_url}
              alt={newsDetails.title}
              width={300}
              height={300}
              className="w-full h-50 md:h-75 lg:h-100 object-cover"
            />
          </figure>

          <div className="p-4 md:p-6">
            <h2 className="text-lg md:text-2xl font-bold mb-3">
              {newsDetails.title}
            </h2>

            <p className="text-sm md:text-base text-gray-600 mb-5">
              {newsDetails.details}
            </p>

            <Link
              href={`/categories/${newsDetails.category_id}`}
              className="inline-block"
            >
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                <FaArrowLeftLong />
                All news in this category
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-3">
        <div className="sticky top-4">
          <RightSideSocial />
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsPage;
