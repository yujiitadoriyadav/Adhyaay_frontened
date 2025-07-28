/* eslint-disable no-unused-vars */
"use client";
import Lottie from "lottie-react";
import book from "../assets/book_appointment.json";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import counselors from "../../utils/counselors" // 👈 import counselor list

export default function AppointmentPage() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Appointment data:", data);
  };

  return (
    <div>
      <div className="bg-blue-500 text-white rounded-3xl p-6 flex justify-between items-center shadow-md mb-8 flex-col md:flex-row">
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold mb-2">Hello, Let’s Talk!</h2>
          <p className="text-sm">Schedule a 30 min one-to-one Appointment to discuss your challenges</p>
          <p className="text-xs mt-2 flex items-center gap-1">
            <svg
              className="w-4 h-4 text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zm0 6.75a.75.75 0 10-1.5 0 .75.75 0 001.5 0z"
                clipRule="evenodd"
              />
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

            <input
              type="text"
              {...register("semester", { required: "Semester is required" })}
              placeholder="Semester"
              className="w-full px-4 py-2 border rounded-lg"
            />
            {errors.semester && <p className="text-red-500 text-sm">{errors.semester.message}</p>}

            <textarea
              {...register("description")}
              placeholder="Describe your issue..."
              className="w-full px-4 py-2 border rounded-lg"
            ></textarea>

            {/* Counselor Selection */}
            <select
              {...register("counselor", { required: "Please select a counselor" })}
              className="w-full px-4 py-2 border rounded-lg bg-white"
              defaultValue=""
            >
              <option value="" disabled>
                Select a Counselor
              </option>
              {counselors.map((name, idx) => (
                <option key={idx} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {errors.counselor && <p className="text-red-500 text-sm">{errors.counselor.message}</p>}

            {/* Date Picker */}
            <Controller
              control={control}
              name="date"
              rules={{ required: "Date is required" }}
              render={({ field }) => (
                <DatePicker
                  placeholderText="Select Date"
                  selected={field.value}
                  onChange={(date) => field.onChange(date)}
                  minDate={new Date()}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              )}
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}

            {/* Time Input */}
            <input
              type="time"
              {...register("time", { required: "Time is required" })}
              className="w-full px-4 py-2 border rounded-lg"
            />
            {errors.time && <p className="text-red-500 text-sm">{errors.time.message}</p>}

            <button
              type="submit"
              className="bg-blue-700 text-white w-full py-2 rounded-lg hover:bg-blue-800 transition"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
