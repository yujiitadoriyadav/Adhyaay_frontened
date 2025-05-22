import ShraddhaImg from "../assets/Secretary.jpg";
import TeamCard from "../components/TeamCard";

import Disantiimg from "../assets/Coordinators/disanti.jpg";
import princeimg from "../assets/Coordinators/Prince.jpg";
import sandeepimg from "../assets/Coordinators/sandeep.jpg";
import uttarshimg from "../assets/Coordinators/uttarsh.jpg";
import vinayakimg from "../assets/Coordinators/vinayak.png";
import amanimg from "../assets/Coordinators/aman.jpg";

import adityaimg from "../assets/TechTeam/aditya.png"
import { FaEnvelope, FaLinkedin } from "react-icons/fa";

const secretaryMsg =
  "It’s a privilege to serve as the Secretary and Lead at ADHYAAY. I believe in empowering our members through real-world learning, open collaboration, and technical innovation. Together, we can build something meaningful!";
const deanMsg =
  "As Dean, I am dedicated to fostering an environment where innovation thrives through teamwork, learning, and shared purpose. ADHYAAY is about building something bigger than ourselves.";

function ManagementTeam() {
  return (
    <div className="bg-blue-300 min-h-screen w-full py-16 px-6">
      <h2 className="text-5xl font-extrabold font-serif text-center mb-14 text-black ">
        Adhyaay Management Team
      </h2>

      <h3 className="text-4xl font-extrabold text-center italic font-serif text-white mb-20">
        Leadership Desk
      </h3>

      {/* DEAN DESK */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start mb-6">
        <div className="md:w-1/3 flex justify-center mb-3 md:mb-0">
          <div className="relative group w-80 h-80">
            <img
              src={ShraddhaImg}
              alt="Shraddha Sahu"
              className="rounded-3xl w-full h-full object-cover shadow-xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-3xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-xl font-bold">Shraddha Sahu</p>
              <p className="text-sm italic mb-2">Secretary & Lead</p>
              <div className="flex space-x-4 mt-1 text-white">
                <a href="mailto:shraddha@example.com" aria-label="Email">
                  <FaEnvelope className="hover:text-red-400 text-lg transition duration-200" />
                </a>
                <a href="https://www.linkedin.com/in/shraddhasahu" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin className="hover:text-blue-400 text-lg transition duration-200" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full px-4 py-6">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="uppercase font-bold text-xl mb-6 tracking-wide font-serif">
              Message from Secretary
            </h2>

            <p className="text-white text-lg leading-relaxed font-serif">
              <span className="font-bold">Shraddha Sahu</span> is the Secretary and Lead at ADHYAAY. It’s a privilege to serve in this role.
              I believe in empowering our members through real-world learning, open collaboration, and technical innovation.
              Together, we can build something meaningful that leaves a lasting impact!
            </p>
          </div>
        </div>
      </div>

      {/* SECRETARY DESK */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start mb-20">
        <div className="w-full px-4 py-6 order-2 md:order-1">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="uppercase font-bold text-xl mb-6 tracking-wide font-serif">
              Message from Secretary
            </h2>

            <p className="text-white text-lg leading-relaxed font-serif">
              <span className="font-bold">Shraddha Sahu</span> is the Secretary and Lead at ADHYAAY. It’s a privilege to serve in this role.
              I believe in empowering our members through real-world learning, open collaboration, and technical innovation.
              Together, we can build something meaningful that leaves a lasting impact!
            </p>
          </div>
        </div>

        <div className="md:w-1/3 flex justify-center mb-3 md:mb-0 order-1 md:order-2">
          <div className="relative group w-80 h-80">
            <img
              src={ShraddhaImg}
              alt="Shraddha Sahu"
              className="rounded-3xl w-full h-full object-cover shadow-xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-3xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-xl font-bold">Shraddha Sahu</p>
              <p className="text-sm italic mb-2">Secretary & Lead</p>
              <div className="flex space-x-4 mt-1 text-white">
                <a href="mailto:shraddha.2201134cs@iiitbh.ac.in" aria-label="Email">
                  <FaEnvelope className="hover:text-red-400 text-lg transition duration-200" />
                </a>
                <a href="https://www.linkedin.com/in/shraddha1558/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin className="hover:text-blue-400 text-lg transition duration-200" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Coordinator's Chairs*/}
      <div className="w-full bg-blue-300 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-extrabold text-center italic font-serif text-white mb-10">
            Coordinator's Chairs
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
            <div className="w-72">
              <TeamCard 
                name="Prince Tiwari"
                title="Coordinator"
                image={princeimg}
                email="prince2.230101095@iiitbh.ac.in"
                linkedinUrl="https://www.linkedin.com/in/prince-tiwari-358333339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              />
            </div>
            <div className="w-72">
              <TeamCard 
                name="Disanti Ghosh"
                title="Coordinator"
                image={Disantiimg}
                email="disanti.230102026@iiitbh.ac.in"
                instagramUrl="https://www.instagram.com/pyun._.xia/"
                linkedinUrl="http://linkedin.com/in/disanti-ghosh"
              />
            </div>
            <div className="w-72">
              <TeamCard 
                name="Utkarsh"
                title="Coordinator"
                image={uttarshimg}
                email="utkarsh1.230101146@iiitbh.ac.in"
                instagramUrl="https://www.instagram.com/rajput_utkarsh30/"
                linkedinUrl="https://www.linkedin.com/in/utkarsh-singh-956631347"
              />              
            </div>
            <div className="w-72">
              <TeamCard 
                name="Aman Gupta" 
                title="Coordinator" 
                image={amanimg}
                email="guptaaman9170@gmail.com"
                instagramUrl="https://www.instagram.com/aman_gupta_9170/"
                linkedinUrl="https://www.linkedin.com/in/aman-kumar-gupta-b0281b302"
              />              
            </div>
            <div className="w-72">
              <TeamCard 
                name="Vinayak Dixit"
                title="Coordinator"
                image={vinayakimg}
                email="vinayak.230101152@iiitbh.ac.in"
                instagramUrl="https://www.instagram.com/theprince189?igsh=MTltNGxvdHBhcDQ1Yg=="
                linkedinUrl="http://www.linkedin.com/in/vinayak-dixit-525a53292"
              />              
            </div>
            <div className="w-72">
              <TeamCard 
                name="Sandeep Kumar"
                title="Coordinator"
                image={sandeepimg}
                email="https://www.instagram.com/sandeep_singh_.15?igsh=MWV1bmxlY3FleGZjcQ=="
                instagramUrl="https://www.instagram.com/sandeep_singh_.15?igsh=MWV1bmxlY3FleGZjcQ=="
                linkedinUrl="http://www.linkedin.com/in/sandeep-kumar-7843572aa"
              />              
            </div>
          </div>
        </div>
      </div>

      {/* Tech Chairs */}
      <div className="w-full bg-blue-300 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-extrabold text-center italic font-serif text-white mb-10">
            Tech Chairs
          </h3>
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
              <div className="w-72">
                <TeamCard name="Tech Member 1" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
              <div className="w-72">
                <TeamCard name="Aditya Agrawal" title="Tech Lead"  image={adityaimg} instagramUrl="https://www.instagram.com/adityaagrawal1719/" email="aditya1.230101007@iiitbh.ac.in" linkedinUrl="https://www.linkedin.com/in/aditya-agrawal-6b309a282/" />
              </div>
              <div className="w-72">
                <TeamCard name="Tech Member 3" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-20 justify-items-center">
              <div className="w-72">
                <TeamCard name="Tech Member 4" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
              <div className="w-72">
                <TeamCard name="Tech Member 5" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
              <div className="w-72">
                <TeamCard name="Tech Member 6" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
              <div className="w-72">
                <TeamCard name="Tech Member 7" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Social Chairs */}
      <div className="w-full bg-blue-300 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-extrabold text-center italic font-serif text-white mb-10">
            Social Chairs
          </h3>
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
              <div className="w-72">
                <TeamCard name="Tech Member 1" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
              <div className="w-72">
                <TeamCard name="Aditya Agrawal" title="Tech Lead"  image="" instagramUrl="" email="aditya1.230101007@iiitbh.ac.in" linkedinUrl="www.linkedin.com/in/aditya-agrawal-6b309a282" />
              </div>
              <div className="w-72">
                <TeamCard name="Tech Member 3" title="Tech Team"  image="" instagramUrl="" email="" linkedinUrl="" />
              </div>
            </div>
        </div>
      </div>
    </div>
  </div>
  );
}
export default ManagementTeam;