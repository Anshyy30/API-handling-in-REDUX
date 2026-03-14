 import  {configureStore} from "@reduxjs/toolkit";
  import sliceReducer from "./slicer.js"
  const stores=configureStore({
      reducer:{
        slice1:sliceReducer,
      }
  })
   export default stores;