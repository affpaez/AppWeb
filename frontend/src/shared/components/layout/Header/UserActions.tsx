import { Bell, User } from 'lucide-react';

export const UserActions = () => {
  return (
    <div className="flex items-center gap-4">
      {/* Notifications */}
      <button className="relative p-2 text-gray-600 hover:text-cerrajeria-brown-primary transition-colors">
        <Bell size={20} />
        <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
      </button>

      {/* User Menu */}
      <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
        <div className="w-8 h-8 rounded-full bg-cerrajeria-brown-light flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
        <span className="hidden sm:block text-sm font-medium text-gray-700">
          Admin
        </span>
      </button>
    </div>
  );
};