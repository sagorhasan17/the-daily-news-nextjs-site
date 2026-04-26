export const getCategory = async () => {
  const categoriesRes = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const categoriesJson = await categoriesRes.json();
  const categories = categoriesJson.data.news_category;
  return categories;
};

export const getCategoryNews = async (category_id) => {
  const newsRes = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${category_id}`,
  );
  const newsJson = await newsRes.json();
  const news = newsJson.data;
  return news;
};

export const getNewsDetails = async (news_id) => {
  const newsRes = await fetch(
    `https://openapi.programming-hero.com/api/news/${news_id}`,
  );
  const newsJson = await newsRes.json();
  const NewsDetails = newsJson.data[0];
  return NewsDetails;
};
