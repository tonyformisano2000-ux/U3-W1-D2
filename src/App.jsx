import "bootstrap/dist/css/bootstrap.min.css";
import Navbarx from "./assets/components/NavBar";
import MyFooter from "./assets/components/MyFooter";
import Welcome from "./assets/components/Welcome";
import AllTheBooks from "./assets/components/AllTheBooks/AllTheBooks_Horror";
function App() {
  return (
    <>
      <Navbarx></Navbarx>
      <Welcome></Welcome>
      <AllTheBooks></AllTheBooks>
      <MyFooter></MyFooter>
    </>
  );
}

export default App;
