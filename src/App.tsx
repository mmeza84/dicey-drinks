import "./App.scss";
import Header from "@/components/header/Header";
import RouterView from "./RouterView";

function App() {
  return (
    <div className="app">
      <Header />
      <div className="app-content">
        <span>This is the change</span>
        <RouterView />
      </div>
    </div>
  );
}

export default App;
