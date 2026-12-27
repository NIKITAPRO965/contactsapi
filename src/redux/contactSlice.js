import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    items:  [
    { id: 1, name: "Nikita", number: "965123456" },
    { id: 2, name: "Alex", number: "123456789" },
    { id: 3, name: "Max", number: "456789123" },
    { id: 4, name: "Daniel", number: "789123456" },
    { id: 5, name: "Artem", number: "321654987" }
  ],
  isLoading: false,
  error: null,
}

const contactSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
       
    }
})




export default contactSlice.reducer