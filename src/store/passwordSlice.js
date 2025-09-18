import { createSlice } from "@reduxjs/toolkit";

const passwordConfigInitialState = {
  generatePassword: "",
  passwordLength: 6,
  includeNumbers: false,
  includeSpecialChars: false,
  isPasswordCopied: false,
};

const passwordSlice = createSlice({
  name: "passwordGenerator",
  initialState: passwordConfigInitialState,
  reducers: {
    updatePasswordLength: (state, action) => {
      state.passwordLength = action.payload;
    },
    toggleNumbers: (state) => {
      state.includeNumbers = !state.includeNumbers;
    },
    toggleChars: (state) => {
      state.includeSpecialChars = !state.includeSpecialChars;
    },
    setPasswordCopyStatus: (state, action) => {
      state.isPasswordCopied = action.payload;
    },
    generatePassword: (state) => {
      let pass = "";
      let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      if (state.includeNumbers) str += "0123456789";
      if (state.includeSpecialChars) str += "!@#$%^&*()_+-=[]{}|;:',.<>?/`~\"";

      for (let i = 1; i <= state.passwordLength; i++) {
        const char = Math.floor(Math.random() * str.length + 1);
        pass += str.charAt(char);
      }
      state.generatePassword = pass;
    },
  },
});

export const {
  updatePasswordLength,
  toggleChars,
  toggleNumbers,
  setPasswordCopyStatus,
  generatePassword,
} = passwordSlice.actions;

export default passwordSlice.reducer;
