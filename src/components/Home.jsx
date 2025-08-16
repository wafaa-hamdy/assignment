import avatar from "../../src/assets/avataaars.svg";

function Home() {
  return (
    <div className="bg-emerald-400 text-white py-20 text-center overflow-hidden pt-44 font-serif">
      {/* الصورة */}
      <div className="w-48 h-48 mx-auto mb-4 animate-bounce">
        <img
          src={avatar}
          alt="Profile"
          className="rounded-full shadow-xl animate-fade-in-down"
        />
      </div>

      {/* العنوان */}
      <h1 className="text-4xl font-bold mb-4 animate-zoom-in">
        START FRAMEWORK
      </h1>

      {/* النجمة والخطوط */}
      <div className="flex justify-center items-center mb-4 animate-fade-in">
        <span className="border-t-2 w-36 mx-4"></span>
        <span className="text-2xl animate-pulse">★</span>
        <span className="border-t-2 w-36 mx-4"></span>
      </div>

      {/* النص */}
      <p className="animate-fade-in-up text-lg ">
        Graphic Artist - Web Designer - Illustrator
      </p>
    </div>
  );
}

export default Home;
