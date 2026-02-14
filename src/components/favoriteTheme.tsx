import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { toggleTheme } from "../redux/reducer/reducerTheme";

function FavoriteTheme() {
    const dispatch = useDispatch<AppDispatch>();
    const { theme } = useSelector((state: RootState) => state.theme);

    return (
        <div className="p-6 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                تنظیمات تم
            </h2>

            <div className="space-y-4">
                <button
                    onClick={() => dispatch(toggleTheme())}
                    className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                    {theme === "light" ? (
                        <>
                            <span>🌙</span>
                            <span>تغییر به حالت تاریک</span>
                        </>
                    ) : (
                        <>
                            <span>☀️</span>
                            <span>تغییر به حالت روشن</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default FavoriteTheme;