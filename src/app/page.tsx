import Initial from "../features/initial/presentation/pages/initial";
import AboutPage from "../features/profile/presentation/pages/about";
import Contact from "./contact/page";
import Experience from "./experience/page";
import Portfolio from "./portfolio/page";

export default function Home() {
  return (
    <>
    <Initial/>
    <AboutPage/> 
    <Experience/>
    <Portfolio/>
    <Contact/>   
    </>
  );
}
