import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import AboutUs from './components/AboutUs';
import TalkToCounsellor from './components/TalkToCounsellor';
import ReviewCarousel from './components/ReviewCarousel';
import EventCarousel from './components/EventCarousel';
import Team from './components/Team';

function App() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      <Navbar />
      
      {/* Full-width Hero */}
      <Welcome />

      {/* Rest with padding */}
      <main className="px-4 md:px-12 py-10 space-y-20">
        <AboutUs />
        <TalkToCounsellor />
        <ReviewCarousel />
        <EventCarousel />
        <Team/>
      </main>
    </div>
  );
}


export default App;
