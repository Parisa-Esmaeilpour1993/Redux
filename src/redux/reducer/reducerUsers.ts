import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { API_URL } from "../../constants/api";


export interface User {
	id: string;
	username: string;
	email: string;
}

interface UsersState {
	users: User[];
	loading: boolean;
	error: string | null;
	selectedUser: User | null;
}

const initialState: UsersState = {
	users: [],
	loading: false,
	error: null,
	selectedUser: null,
};

export const fetchUsers = createAsyncThunk(
	"users/fetchUsers",
	async () => {
		try {
			const response = await fetch(API_URL);
			if (!response.ok) {
				throw new Error("خطا در دریافت کاربران");
			}
			const users = await response.json();
			return users;
		} catch (error) {
			console.log("خطا در دریافت کاربران");
		}
	}
);

export const addUser = createAsyncThunk(
	"users/addUser",
	async (newUser: Omit<User, "id">) => {
		try {
			const response = await fetch(API_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(newUser),
			});
			if (!response.ok) {
				throw new Error("خطا در اضافه کردن کاربر");
			}
			const user = await response.json();
			return user;
		} catch (error) {
			console.log("خطا در اضافه کردن کاربر");
		}
	}
);

export const updateUser = createAsyncThunk(
	"users/updateUser",
	async ({ id, ...updatedData }: User) => {
		try {
			const response = await fetch(`${API_URL}/${id}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(updatedData),
			});
			if (!response.ok) {
				throw new Error("خطا در آپدیت کاربر");
			}
			const user = await response.json();
			return user;
		} catch (error) {
			console.log("خطا در آپدیت کاربر");
		}
	}
);

export const deleteUser = createAsyncThunk(
	"users/deleteUser",
	async (userId: string) => {
		try {
			const response = await fetch(`${API_URL}/${userId}`, {
				method: "DELETE",
			});
			if (!response.ok) {
				throw new Error("خطا در حذف کاربر");
			}
			return userId;
		} catch (error) {
			console.log("خطا در حذف کاربر");
		}
	}
);

const usersSlice = createSlice({
	name: "users",
	initialState,
	reducers: {
		// Sync action - انتخاب کاربر
		selectUser: (state, action: PayloadAction<User>) => {
			state.selectedUser = action.payload;
		},
		// Sync action - پاک کردن انتخاب
		clearSelectedUser: (state) => {
			state.selectedUser = null;
		},
	},
	// Extra reducers برای handle کردن async thunk actions
	extraReducers: (builder) => {
		builder
			// Handle fetchUsers
			.addCase(fetchUsers.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchUsers.fulfilled, (state, action) => {
				state.loading = false;
				state.users = action.payload;
				state.error = null;
			})
			.addCase(fetchUsers.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			// Handle addUser
			.addCase(addUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addUser.fulfilled, (state, action) => {
				state.loading = false;
				state.users.push(action.payload);
				state.error = null;
			})
			.addCase(addUser.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			// Handle updateUser
			.addCase(updateUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateUser.fulfilled, (state, action) => {
				state.loading = false;
				const index = state.users.findIndex((user) => user.id === action.payload.id);
				if (index !== -1) {
					state.users[index] = action.payload;
				}
				// اگر کاربر انتخاب شده آپدیت شد، آن را هم به‌روزرسانی کن
				if (state.selectedUser?.id === action.payload.id) {
					state.selectedUser = action.payload;
				}
				state.error = null;
			})
			.addCase(updateUser.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			// Handle deleteUser
			.addCase(deleteUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(deleteUser.fulfilled, (state, action) => {
				state.loading = false;
				state.users = state.users.filter((user) => user.id !== action.payload);
				// اگر کاربر حذف شده انتخاب شده بود، انتخاب را پاک کن
				if (state.selectedUser?.id === action.payload) {
					state.selectedUser = null;
				}
				state.error = null;
			})
			.addCase(deleteUser.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			});
	},
});

export const { selectUser, clearSelectedUser } = usersSlice.actions;
export default usersSlice.reducer;

