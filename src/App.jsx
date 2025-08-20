import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebars from "./components/Sidebars";
import Forms from "./components/Forms";
import CardList from "./components/CardList";
import { useState } from "react";
import CardListProvider from "./store/card-list-store";

function App() {
  const [selectedTab, setSelectedTab] = useState("Forms");
  return (
    <CardListProvider>
      <div className="app-container">
        <Sidebars
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        ></Sidebars>
        <div className="content">
          <Header></Header>
          {selectedTab === "Home" ? <CardList></CardList> : <Forms></Forms>}
          <Footer></Footer>
        </div>
      </div>
    </CardListProvider>
  );
}

export default App;
