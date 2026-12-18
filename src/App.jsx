import Header from "./components/Header";
import Main from "./components/Main";
import Sidebar from "./components/Sidebar";

const App = () => (
  <div className="d-flex flex-column min-vh-100">
    <Header />

    <div className="d-flex flex-grow-1">
      <Sidebar />
      <Main />
    </div>
  </div>
);

export default App;
