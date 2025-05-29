import Lottie from 'lottie-react';
import book from '../assets/book_appointment.json';
export default function AppointmentPage() {
  return (
    <div>
      <div className="bg-blue-500 text-white rounded-3xl p-6 flex justify-between items-center shadow-md mb-8">
        <div>
          <h2 className="text-xl font-bold mb-2">Hello, Let’s Talk !</h2>
          <p className="text-sm">Schedule a 30 min one-to-one Appointment to discuss your challenges</p>
          <p className="text-xs mt-2 flex items-center gap-1">
            <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zm0 6.75a.75.75 0 10-1.5 0 .75.75 0 001.5 0z" clipRule="evenodd" />
</svg>

            This is optional but highly recommended!
          </p>
        </div>
        <div className="flex-1 w-full max-w-md">
        <Lottie animationData={book} loop={true} />
      </div>
      </div>

      <div className="min-h-screen flex items-center justify-center bg-blue-50 p-8">
        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Book a Counselling Appointment</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" />
            <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
            <input type="semester" placeholder="semester" className="w-full px-4 py-2 border rounded-lg" />
            <textarea placeholder="Describe your issue..." className="w-full px-4 py-2 border rounded-lg"></textarea>
            <button type="submit" className="bg-blue-700 text-white w-full py-2 rounded-lg hover:bg-blue-800 transition">
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
