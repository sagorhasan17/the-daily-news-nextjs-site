import Marquee from "react-fast-marquee";

const news = [
  {
    id: 1,
    title: "Breaking News: Tech Industry Boom",
    description:
      "The tech industry is experiencing rapid growth with new innovations emerging every day.",
  },
  {
    id: 2,
    title: "Global Economy Update",
    description:
      "Experts predict a steady recovery in the global economy after recent market fluctuations.",
  },
  {
    id: 3,
    title: "Sports Championship Highlights",
    description:
      "An exciting finale ended with a last-minute goal securing the championship title.",
  },
  {
    id: 4,
    title: "New Smartphone Released",
    description:
      "A leading company has launched its latest smartphone with advanced AI features.",
  },
  {
    id: 5,
    title: "Climate Change Alert",
    description:
      "Scientists warn about rising temperatures and the urgent need for environmental action.",
  },
];
const BrakingNews = () => {
  return (
    <div className="flex justify-center gap-4 bg-slate-200 text-center py-2 px-2 container mx-auto">
      <button className="btn bg-red-600 text-white cursor-default select-none">Breaking News</button>
      <Marquee pauseOnHover speed={70} className="">
        {news.map((n) => (
          <p key={n.id}>{n.title}</p>
        ))}
      </Marquee>
    </div>
  );
};

export default BrakingNews;
