import LatestCollection from "../component/LatestCollection";
import BestSeller from "../component/BestSeller";
import OurPolicy from "../component/home_component/OurPolicy";
import NewLetterBox from "../component/NewLetterBox";
import HomeCarousel from "../component/home_component/HomeCarousel";
const Home = () => {
  return (
    <>
      <HomeCarousel />
      <div className="mx-20">
        {/* <Hero /> */}
        <LatestCollection />
        <BestSeller />
        <OurPolicy />
        <NewLetterBox />
      </div>
    </>
  );
};

export default Home;
