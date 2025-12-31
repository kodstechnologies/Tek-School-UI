// api/createBooking.ts or similar

import axios, { AxiosError } from "axios";

// 👇 Define input structure
export interface BookingData {
    name: string;
  email: string;
  phone?: string;
  course?: string;
  currentStatus?: string;
}

// 👇 Define expected response structure
export interface BookingResponse {
  _id: string;
  name: string;
  status: string;
  message?: string;
  // Add any other fields returned by backend
}

// ✅ Ensure your .env has VITE_BASE_URL
const base_url = import.meta.env.VITE_BASE_URL as string;

// 👇 Async function to create a booking
export const createBooking = async (
  bookingData: BookingData
): Promise<BookingResponse> => {
  console.log("🚀 ~ createBooking ~ bookingData:", bookingData);

  try {
    const response = await axios.post<BookingResponse>(
      `${base_url}/api/bookings`,
      bookingData
    );

    console.log("🚀 ~ createBooking ~ response:", response);

    if (response.data) {
      return response.data;
    } else {
      throw new Error("Booking creation failed: Empty response");
    }
  } catch (error) {
    const err = error as AxiosError<{ error: string }>;
    const errorMessage =
      err.response?.data?.error || err.message || "Unknown error occurred";
    console.error("Error creating booking:", errorMessage);
    throw new Error(errorMessage);
  }
};
