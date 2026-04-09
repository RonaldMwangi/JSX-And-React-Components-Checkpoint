import Name from "./components/name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Alex"; // try "" to test fallback

const App = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">

      {/* Product Card */}
      <div className="bg-white rounded-2xl shadow-lg p-4 w-80 hover:scale-105 transition duration-300">
        <Image />
        <div className="mt-4 space-y-2">
          <Name />
          <Price />
          <Description />
        </div>
      </div>

      {/* Greeting */}
      <div className="mt-6 text-center">
        <h3 className="text-lg font-medium">
          Hello, {firstName ? firstName : "there!"}
        </h3>

        {/* Conditional Image */}
        {firstName && (
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="mt-3 rounded-full mx-auto border"
          />
        )}
      </div>

    </div>
  );
};

export default App;