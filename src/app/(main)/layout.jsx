import BrakingNews from "@/components/shared/BrakingNews";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <BrakingNews />
      <Navbar />
      {children}
    </>
  );
};

export default MainLayout;
