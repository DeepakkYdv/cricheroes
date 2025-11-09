import DownloadButtons from "../ui/Download_Button";

export default function HeroSection() {
  return (
    <section
  className="text-white py-20 px-6 text-center bg-cover bg-center"
  style={{ backgroundImage: "url('https://media.cricheroes.in/server_images/website_images/home-banner.jpg')" }}
>
      <h1 className="text-4xl md:text-6xl font-extrabold mt-4 mb-6">
        We make <span className="font-black">grassroots cricketers</span> heroes;
        <br /> one match at a time.
      </h1>
      <p className="text-lg md:text-xl mb-10">
        Download the award-winning app and start <strong>scoring for free.</strong>
      </p>

      {/* App Store Placeholders */}
      {/* <div className="flex justify-center gap-6 mb-8 flex-wrap">
        <div className="h-16 w-48 bg-gray-300 rounded-md flex items-center justify-center text-black font-medium">
          Google Play Placeholder
        </div>
        <div className="h-16 w-48 bg-gray-300 rounded-md flex items-center justify-center text-black font-medium">
          App Store Placeholder
        </div>
      </div>

   
      <div className="flex justify-center flex-wrap gap-12 text-center text-sm md:text-base">
        <div>
          ⭐ 4.8 Ratings <br /> 📱 2.7Cr+ Downloads
        </div>
        <div>
          ⭐ 4.7 Ratings <br /> 📱 40L+ Downloads
        </div>
      </div> */}
        <DownloadButtons />
    </section>
  );
}
