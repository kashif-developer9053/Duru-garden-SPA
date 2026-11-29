import BookingPage from "@/components/booking/BookingPage";

export const metadata = {
  title: "Randevu",
  description: "Ritüelinizi, gününüzü ve saatinizi seçin. (Demo rezervasyon deneyimi)",
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  return <BookingPage serviceId={typeof params?.ritual === "string" ? params.ritual : null} />;
}
