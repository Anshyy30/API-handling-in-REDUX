//createAsyncThunk ko create krnege
 import{createAsyncThunk,createSlice} from "@reduxjs/toolkit"
  const FetchData=createAsyncThunk(
     
     //{type:"Coin/fetch/pending" ,payload:undefined}
     //{type:"Coin/fetch/fullfilled" ,payload:data}
     //{type:"Coin/fetch/rejected" ,payload:error_message}
     
    //Action :type ,Payload
    "Coin/fetch",
     async (args,thunkAPI)=>{
        try{
    const response= await  fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
     const data=  await response.json();
     return data;
     //ye data jo return ho rha hai wo payload ke andar ja rha hai
        }
        catch(error){
         return thunkAPI.rejectWithValue(error.message);
        }
     }
  )
    

  
  //create slice
  const slicer=createSlice({
    name:"slice1",
    initialState:{data:[],loading:false,error:null},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(FetchData.pending,(state)=>{
         state.loading = true;
         state.error=null;
        })
        .addCase(FetchData.fulfilled,(state,action)=>{
            state.data  =action.payload;
            state.loading = false;
        })
        .addCase(FetchData.rejected,(state,action)=>{
                state.error = action.payload;
                state.loading = false;
        })
    }
  })
  export default slicer.reducer;
  export {FetchData};
