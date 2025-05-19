import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import AboutUs from './components/AboutUs'; // Optional: add AboutUs if needed

function App() {
  return (
    <div className="font-sans bg-white text-gray-900">
      <Navbar />
      <main>
        <Welcome />
        <AboutUs />
      </main>
    </div>
  );
}

export default App;
