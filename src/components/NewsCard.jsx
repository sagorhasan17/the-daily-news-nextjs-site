import Image from "next/image";
import Link from "next/link";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { GrView } from "react-icons/gr";

const NewsCard = ({ news }) => {
  return (
    <div>
      <div className="flex justify-between py-4 px-4 bg-stone-200">
        <div className="flex gap-3 items-center">
          <Image
            src={news.author.img}
            alt=""
            width={100}
            height={100}
            className="w-16 h-16 rounded-full"
          />
          <div>
            <h1 className="font-bold">{news.author.name}</h1>
            <p className="text-sm">{news.author.published_date}</p>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <CiBookmark className="text-2xl cursor-pointer" />
          <CiShare2 className="text-2xl cursor-pointer" />
        </div>
      </div>
      <div className="card bg-base-100 shadow-sm mb-6">
        <div className="card-body">
          <h2 className="text-xl font-bold">{news.title}</h2>
        </div>
        <figure className="card-body">
          <Image
            src={news.image_url}
            alt=""
            width={300}
            height={300}
            className="w-full"
          />
        </figure>
        <div className="card-body">
          <p className="text-justify line-clamp-2">{news.details}</p>
        </div>
        <div className="px-4 flex justify-between">
          <div>
            <h2 className="text-md flex items-center gap-1">
              Ratting:
              <FaStar /> {news.rating.number} out of 5
            </h2>
            <p className="text-sm flex items-center gap-1">
              View {news.total_view} <GrView />
            </p>
          </div>
          <Link href={`/news/${news._id}`} className="card-actions justify-end">
            <button className="btn btn-neutral">Read More</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
