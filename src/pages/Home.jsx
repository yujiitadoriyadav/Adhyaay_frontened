import Navbar from '../components/Navbar';
import Welcome from '../components/Welcome';
import AboutUs from '../components/AboutUs';
import TalkToCounsellor from '../components/TalkToCounsellor';
import ReviewCarousel from '../components/ReviewCarousel';
import EventCarousel from '../components/EventCarousel';
import Team from '../components/Team';

function Home() {
  return (
    <div className="bg-blue-200">
      <Navbar />
      <Welcome />

      <div className="bg-blue-200 px-4 md:px-12 py-10 space-y-20">
        <AboutUs />
        <TalkToCounsellor />
        <ReviewCarousel />
        <EventCarousel />
        <Team/>
      </div>
    </div>
  );
}

export default Home;