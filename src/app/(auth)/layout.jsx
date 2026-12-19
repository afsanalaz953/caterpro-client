import Navber from "@/components/shared/Navber";
// import Footer from "@/components/shared/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navber />
      {children}
      {/* <Footer /> */}
    </>
  );
}