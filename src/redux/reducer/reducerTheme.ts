import { createSlice } from "@reduxjs/toolkit";

export type Theme = "light" | "dark";

interface ThemeState {
	theme: Theme;
}

const initialState: ThemeState = {
	theme: "light",
};

const themeSlice = createSlice({
	name: "theme",
	initialState,
	reducers: {
			toggleTheme: (state) => {
			const newTheme = state.theme === "light" ? "dark" : "light";
			state.theme = newTheme;
		},
	},
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

