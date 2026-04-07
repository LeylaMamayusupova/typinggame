import { BrowserRouter } from "react-router-dom";
import"./App.css"
import React from "react";
import Nftpage from "./pages/Nftpage/Nftpage";


function App() {
  return (
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/artist" element={<Artistpage/>}/>
          <Route path="/nft" element={<Nftpage/>}/>
       </Routes>
       </BrowserRouter>
  );
}

export default App;
