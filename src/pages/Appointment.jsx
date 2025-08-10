import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import Lottie from "lottie-react";
import book from "../assets/book_appointment.json";
import { fetchMentors, fetchAvailableSlots, bookAppointment } from "../../utils/api";

export default function AppointmentPage() {
  const { register, handleSubmit, control, watch, formState: { errors } } = useForm();
  const [mentors, setMentors] = useState([]);
  const [slots, setSlots] = useState([]);
  const selectedMentor = watch("mentor");
  const selectedDate = watch("date");

  // Fetch mentors once
  useEffect(() => {
    fetchMentors()
      .then(data => setMentors(data))
      .catch(console.error);
  }, []);

  // Fetch slots when mentor & date change
  useEffect(() => {
    if (selectedMentor && selectedDate) {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      fetchAvailableSlots(selectedMentor, formattedDate)
        .then(data => setSlots(data))
        .catch(console.error);
    }
  }, [selectedMentor, selectedDate]);

  const onSubmit = async (data) => {
    try {
      await bookAppointment(data);
      alert("Appointment booked successfully!");
    } catch {
      alert("Failed to book appointment.");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-blue-500 text-white rounded-3xl p-6 flex justify-between items-center shadow-md mb-8 flex-col md:flex-row">
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold mb-2">Hello, Let’s Talk!</h2>
          <p className="text-sm">Schedule a 30 min one-to-one Appointment to discuss your challenges</p>
        </div>
        <div className="flex-1 w-full max-w-md">
          <Lottie animationData={book} loop={true} />
        </div>
      </div>

      {/* Form */}
      <div className="min-h-screen flex items-center justify-center bg-blue-50 p-8">
        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Book a Counselling Appointment</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <input {...register("name", { required: "Name is required" })} placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}

            {/* Email */}
            <input {...register("email", { required: "Email is required" })} placeholder="Email" type="email" className="w-full px-4 py-2 border rounded-lg" />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}

            {/* Semester */}
            <input {...register("semester", { required: "Semester is required" })} placeholder="Semester" className="w-full px-4 py-2 border rounded-lg" />
            {errors.semester && <p className="text-red-500">{errors.semester.message}</p>}

            {/* Issue */}
            <textarea {...register("description")} placeholder="Describe your issue..." className="w-full px-4 py-2 border rounded-lg"></textarea>

            {/* Mentor */}
            <select {...register("mentor", { required: "Please select a mentor" })} className="w-full px-4 py-2 border rounded-lg bg-white" defaultValue="">
              <option value="" disabled>Select a Mentor</option>
              {mentors.map(mentor => (
                <option key={mentor._id} value={mentor._id}>{mentor.name}</option>
              ))}
            </select>
            {errors.mentor && <p className="text-red-500">{errors.mentor.message}</p>}

            {/* Date */}
            <Controller
              control={control}
              name="date"
              rules={{ required: "Date is required" }}
              render={({ field }) => (
                <DatePicker selected={field.value} onChange={(date) => field.onChange(date)} minDate={new Date()} className="w-full px-4 py-2 border rounded-lg" placeholderText="Select Date" />
              )}
            />
            {errors.date && <p className="text-red-500">{errors.date.message}</p>}

            {/* Time */}
            <select {...register("time", { required: "Please select a time slot" })} className="w-full px-4 py-2 border rounded-lg bg-white" defaultValue="">
              <option value="" disabled>Select a Time Slot</option>
              {slots.map((slot, idx) => (
                <option key={idx} value={slot}>{slot}</option>
              ))}
            </select>
            {errors.time && <p className="text-red-500">{errors.time.message}</p>}

            {/* Submit */}
            <button type="submit" className="bg-blue-700 text-white w-full py-2 rounded-lg hover:bg-blue-800 transition">
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
