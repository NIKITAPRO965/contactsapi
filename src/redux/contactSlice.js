import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "./contactsapi";

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchContacts = createAsyncThunk("contacts/fetchAll", async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("не вдалось отримати контакт");
  }
  const data = await response.json();
  return data;
});

export const addContacts = createAsyncThunk(
  "contacts/addContact",
  async (newContact) => {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(newContact),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });
    if (!response.ok) {
      throw new Error("не вдалось додати контакт");
    }
    const data = await response.json();
    return data;
  },
);

const contactSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    //отримання контактів
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      //додавання
      .addCase(addContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addContacts.fulfilled, (state, action)=>{
        state.isLoading = false;
        state.items.push(action.payload);
      })
      .addCase(addContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
  },
});

export default contactSlice.reducer;
