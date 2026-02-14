import { configureStore, type Middleware } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import usersSlice from "./reducer/reducerUsers";
import themeSlice from "./reducer/reducerTheme";

// ============================================
// MIDDLEWARE - توضیحات کامل:
// ============================================
// Middleware یک تابع است که بین dispatch و reducer اجرا می‌شود
// 
// جریان عادی: Component → dispatch → Reducer → State
// جریان با Middleware: Component → dispatch → Middleware → Reducer → State
//
// Middleware می‌تواند:
// 1. action را ببیند و log کند (مثل این مثال)
// 2. action را تغییر دهد یا متوقف کند
// 3. قبل و بعد از reducer کد اجرا کند
// 4. چند action dispatch کند
//
// ساختار: (store) => (next) => (action) => { ... }
// - store: دسترسی به state فعلی
// - next: تابعی که action را به reducer می‌فرستد
// - action: action که dispatch شده
// ============================================

const loggerMiddleware: Middleware = (store) => (next) => (action) => {
	const actionWithType = action as { type: string };
	
	// قبل از reducer - می‌توانی state قبلی را ببینی
	console.log("🔵 Action Dispatched:", actionWithType.type);
	console.log("📦 Previous State:", store.getState());
	
	// next را صدا می‌زنیم تا action به reducer برسد
	// اگر next را صدا نزنی، action به reducer نمی‌رسد!
	const result = next(action);
	
	// بعد از reducer - می‌توانی state جدید را ببینی
	console.log("📦 New State:", store.getState());
	console.log("---");
	
	// نتیجه را برمی‌گردانیم
	return result;
};

// ============================================
// مثال‌های دیگر Middleware (اختیاری):
// ============================================
//
// 1. Block Action Middleware:
// const blockMiddleware: Middleware = (store) => (next) => (action) => {
//   if (action.type === "users/deleteUser") {
//     const isLoggedIn = store.getState().user?.isLoggedIn;
//     if (!isLoggedIn) {
//       console.warn("دسترسی غیرمجاز!");
//       return; // action به reducer نمی‌رسد
//     }
//   }
//   return next(action);
// };
//
// 2. Modify Action Middleware:
// const modifyMiddleware: Middleware = (store) => (next) => (action) => {
//   const modifiedAction = {
//     ...action,
//     payload: { ...action.payload, timestamp: Date.now() },
//   };
//   return next(modifiedAction);
// };
//
// 3. Analytics Middleware:
// const analyticsMiddleware: Middleware = (store) => (next) => (action) => {
//   // هر action را به سرور analytics بفرست
//   fetch("/api/analytics", {
//     method: "POST",
//     body: JSON.stringify({ action: action.type }),
//   });
//   return next(action);
// };
// ============================================

// Redux Persist config برای users
const usersPersistConfig = {
	key: "users",
	storage,
	// فقط users array را persist می‌کنیم، loading و error را نه
	whitelist: ["users"],
};

// Redux Persist config برای theme
const themePersistConfig = {
	key: "theme",
	storage,
	// همه state theme را persist می‌کنیم
	whitelist: ["theme"],
};

// Combine reducers with persist
const persistedUsersReducer = persistReducer(usersPersistConfig, usersSlice);
const persistedThemeReducer = persistReducer(themePersistConfig, themeSlice);

export const store = configureStore({
	reducer: {
		users: persistedUsersReducer,
		theme: persistedThemeReducer,
	},
	// اضافه کردن middleware - loggerMiddleware هر action را log می‌کند
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			// Redux Persist نیاز به serializable check دارد
			serializableCheck: {
				ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
			},
		}).concat(loggerMiddleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
