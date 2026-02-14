import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { fetchUsers, addUser, updateUser, deleteUser, selectUser, clearSelectedUser, type User } from "../redux/reducer/reducerUsers";

const UsersComponent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading, error, selectedUser } = useSelector((state: RootState) => state.users);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
    });

    // Fetch users on component mount
    useEffect(() => {
        if (users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch, users.length]);

    // Handle add form submit
    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.username && formData.email) {
            await dispatch(addUser(formData));
            setFormData({ username: "", email: "" });
            setShowAddForm(false);
        }
    };

    // Handle edit form submit
    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser && formData.username && formData.email) {
            await dispatch(updateUser({
                id: editingUser.id,
                username: formData.username,
                email: formData.email,
            }));
            setFormData({ username: "", email: "" });
            setEditingUser(null);
        }
    };

    // Handle edit button click
    const handleEditClick = (user: User) => {
        setEditingUser(user);
        setFormData({
            username: user.username,
            email: user.email,
        });
        setShowAddForm(false);
    };

    // Handle cancel edit
    const handleCancelEdit = () => {
        setEditingUser(null);
        setFormData({ username: "", email: "" });
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            {/* Actions */}
            <div className="flex gap-2 flex-wrap">
                <button
                    onClick={() => dispatch(fetchUsers())}
                    disabled={loading}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "در حال بارگذاری..." : "بارگذاری مجدد کاربران"}
                </button>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                    {showAddForm ? "لغو" : "افزودن کاربر جدید"}
                </button>
                {selectedUser && (
                    <button
                        onClick={() => dispatch(clearSelectedUser())}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                        پاک کردن انتخاب
                    </button>
                )}
            </div>

            {/* Add User Form */}
            {showAddForm && !editingUser && (
                <form onSubmit={handleAddUser} className="bg-gray-50 p-4 rounded-lg border border-gray-300">
                    <h3 className="font-bold mb-3">افزودن کاربر جدید</h3>
                    <div className="space-y-3">
                        <input
                            type="text"
                            placeholder="نام کاربری"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            type="email"
                            placeholder="ایمیل"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
                            >
                                {loading ? "در حال افزودن..." : "افزودن"}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowAddForm(false);
                                    setFormData({ username: "", email: "" });
                                }}
                                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                            >
                                لغو
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Edit User Form */}
            {editingUser && (
                <form onSubmit={handleUpdateUser} className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
                    <h3 className="font-bold mb-3">ویرایش کاربر</h3>
                    <div className="space-y-3">
                        <input
                            type="text"
                            placeholder="نام کاربری"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            type="email"
                            placeholder="ایمیل"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
                            >
                                {loading ? "در حال آپدیت..." : "ذخیره تغییرات"}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                            >
                                لغو
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Error Message */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>خطا:</strong> {error}
                </div>
            )}

            {/* Loading State */}
            {loading && users.length === 0 && (
                <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    <p className="mt-2 text-gray-600">در حال بارگذاری کاربران...</p>
                </div>
            )}

            {/* Users List */}
            {!loading && users.length > 0 && (
                <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
                    <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
                        <h2 className="font-bold">لیست کاربران ({users.length})</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {users.map((user: User) => (
                            <div
                                key={user.id}
                                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${selectedUser?.id === user.id ? "bg-blue-50 border-r-4 border-blue-500" : ""
                                    }`}
                                onClick={() => dispatch(selectUser(user))}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg">{user.username}</h3>
                                        <p className="text-gray-600 text-sm">📧 {user.email}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleEditClick(user);
                                            }}
                                            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                                        >
                                            ویرایش
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (confirm(`آیا مطمئن هستید که می‌خواهید ${user.username} را حذف کنید؟`)) {
                                                    dispatch(deleteUser(user.id));
                                                }
                                            }}
                                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                                        >
                                            حذف
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Selected User Details */}
            {selectedUser && (
                <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
                    <h3 className="font-bold text-blue-800 mb-2">کاربر انتخاب شده:</h3>
                    <p className="text-blue-700">
                        <strong>نام کاربری:</strong> {selectedUser.username}
                    </p>
                    <p className="text-blue-700">
                        <strong>ایمیل:</strong> {selectedUser.email}
                    </p>
                    <p className="text-blue-700">
                        <strong>ID:</strong> {selectedUser.id}
                    </p>
                </div>
            )}

        </div>
    );
};

export default UsersComponent;

