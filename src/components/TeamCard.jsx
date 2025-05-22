import { FaEnvelope, FaInstagram, FaLinkedin } from "react-icons/fa";

function TeamCard({ name, title, description, image, email, instagramUrl, linkedinUrl }) {
  return (
    <div className="w-full max-w-xs bg-white rounded-xl overflow-hidden border shadow-md transform transition-transform duration-300 hover:scale-105">
      
      {/* Fixed height image area with object-cover */}
      <div className="w-full h-60 bg-gray-100 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Content area */}
      <div className="p-4 text-center flex flex-col justify-between min-h-[160px]">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{name}</h3>
          <p className="text-xs font-semibold text-gray-600">{title}</p>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>

        {/* Social icons */}
        <div className="flex justify-center gap-4 mt-3 text-gray-600 text-sm">
          {email && (
            <a href={`mailto:${email}`} aria-label="Email">
              <FaEnvelope className="hover:text-red-500 cursor-pointer" />
            </a>
          )}
          {instagramUrl && (
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            </a>
          )}
          {linkedinUrl && (
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin className="hover:text-blue-600 cursor-pointer" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamCard;