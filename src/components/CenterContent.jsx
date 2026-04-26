import NewsCard from "./NewsCard";

const CenterContent = ({ allNews }) => {
  return (
    <div>
      {allNews.length > 0 ? (
        allNews.map((news, index) => <NewsCard key={index} news={news} />)
      ) : (
        <p className="text-center text-2xl text-black font-bold">
          No news found
        </p>
      )}
    </div>
  );
};

export default CenterContent;
