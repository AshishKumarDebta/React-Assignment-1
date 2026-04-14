import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Dashboard from "./components/dashboard/Dashboard";
import UserGateway from "./components/UserGateway";
import Button from "./components/common/Button";
import Input from "./components/common/Input";

function App() {
    const yearElement = <h2>Current Year: {new Date().getFullYear()}</h2>;
  return (
    <>
    <h3>Task-1 : Dashboard Component containing 3 subcomponent.</h3>
    <Dashboard />
    <h3>Task-2 : Project Structure with Common and Layout Components</h3>
      <Navbar />
      <Button/>
      {/* <Input/> */}
      <Footer />
      <h3>Task-3 :UserGateway Component Added</h3>
      <UserGateway />
      <h3>Task-4 : JSX element that displays the current year</h3>
      {yearElement}
    </>
  );
}

export default App;