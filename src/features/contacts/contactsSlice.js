import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_URL = "http://localhost:3001/contacts";

export const fetchContacts = createAsyncThunk(
  "contacts/fetchContacts",
  async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Помилка завантаження контактів (HTTP ${response.status})`);
    }
    return await response.json();
  }
);

export const addContact = createAsyncThunk(
  "contacts/addContact",
  async (newContactData) => {
    const contactToCreate = {
      id: String(Date.now()),
      ...newContactData
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactToCreate)
    });

    if (!response.ok) {
      throw new Error(`Помилка додавання контакту (HTTP ${response.status})`);
    }
    return await response.json();
  }
);

export const updateContact = createAsyncThunk(
  "contacts/updateContact",
  async ({ id, data }) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...data })
    });

    if (!response.ok) {
      throw new Error(`Помилка оновлення контакту (HTTP ${response.status})`);
    }
    return await response.json();
  }
);

export const deleteContact = createAsyncThunk(
  "contacts/deleteContact",
  async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error(`Помилка видалення контакту (HTTP ${response.status})`);
    }
    return id;
  }
);

const initialState = {
  items: [],
  status: "idle",
  error: null
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // GET /contacts
      .addCase(fetchContacts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Не вдалося завантажити контакти.";
      })

      // POST /contacts
      .addCase(addContact.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(addContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Не вдалося додати контакт.";
      })

      // PUT /contacts/:id
      .addCase(updateContact.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Не вдалося оновити контакт.";
      })

      // DELETE /contacts/:id
      .addCase(deleteContact.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = state.items.filter((c) => c.id !== action.payload);
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Не вдалося видалити контакт.";
      });
  }
});

export const { clearError } = contactsSlice.actions;
export default contactsSlice.reducer;
