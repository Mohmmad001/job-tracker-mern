import "./Intro.css";
import NavBar from "./NavBar";
import IntroContent from "./IntroContent";

export default function Intro() {
  return (
    <div className="intro">
      <NavBar></NavBar>
      <IntroContent></IntroContent>
    </div>
  );
}
