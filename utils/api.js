const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export const fetchMentors = async () => {
  const res = await fetch(`${BASE_URL}/api/mentors`);
  if (!res.ok) throw new Error("Failed to fetch mentors");
  return res.json();
};

export const fetchAvailableSlots = async (mentorId, date) => {
  const res = await fetch(`${BASE_URL}/api/appointments/slots?mentorId=${mentorId}&date=${date}`);
  if (!res.ok) throw new Error("Failed to fetch available slots");
  return res.json();
};

export const bookAppointment = async (formData) => {
  // Map `time` → `timeSlot` for backend
  const payload = {
    juniorName: formData.name,
    juniorEmail: formData.email,
    semester: formData.semester,
    description: formData.description,
    mentor: formData.mentor,
    date: formData.date,
    timeSlot: formData.time,
  };
  
  const res = await fetch(`${BASE_URL}/api/appointments/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to book appointment");
  return res.json();
};
