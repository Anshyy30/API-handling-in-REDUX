import React ,{useState} from "react";
import ReactDOM from "react-dom/client";
 import stores from "./store.js";
  import {Provider} from "react-redux";
import CoinCreate from "./CoinCreate.js";
  function App(){
  return (
    <Provider store={stores}>
    <CoinCreate></CoinCreate>
    </Provider>
  )
  }
   ReactDOM.createRoot(document.getElementById('root')).render(<App/>)