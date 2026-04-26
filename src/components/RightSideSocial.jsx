import { FaFacebookF, FaGoogle, FaInstagram, FaTwitter } from "react-icons/fa";

const RightSideSocial = () => {
  return (
    <div>
      <div>
        <h2 className="text-2xl font-semibold mb-2">Login with</h2>
        <div className="flex flex-col gap-2">
          <button className="flex items-center justify-center border border-gray-400 text-[#462C7D] font-semibold py-2 gap-2 cursor-pointer">
            <FaGoogle />
            Login with Google
          </button>
          <button className="flex items-center justify-center border border-gray-400 text-[#462C7D] font-semibold py-2 gap-2 cursor-pointer">
            <FaFacebookF />
            Login with Facebook
          </button>
        </div>
      </div>
      <div className="mt-4">
        <h2 className="text-2xl font-semibold mb-2">Find Us On</h2>
        <ul className="flex flex-col gap-6 py-4 px-4">
          <li className="flex items-center gap-2 cursor-pointer">
            <FaTwitter className="text-blue-500" />
            Twitter
          </li>
          <li className="flex items-center gap-2 cursor-pointer">
            <FaFacebookF className="text-blue-500" />
            Facebook
          </li>
          <li className="flex items-center gap-2 cursor-pointer">
            <FaInstagram className="text-orange-600" />
            Instagram
          </li>
        </ul>
      </div>
    </div>
  );
};

export default RightSideSocial;
