import Link from "next/link";

const LeftSideCategories = ({ categories, isActive }) => {
  console.log(isActive);

  return (
    <div>
      <ul className="flex flex-col-reverse gap-2 bg-base-100 rounded-box">
        {categories.map((category) => (
          <Link
            key={category.category_id}
            href={`/categories/${category.category_id}`}
            className={`${isActive === category.category_id ? "bg-red-600 text-white" : ""}  hover:bg-red-600 hover:text-white transition duration-150 rounded-md cursor-pointer py-2 px-2`}
          >
            <li>{category.category_name}</li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default LeftSideCategories;
