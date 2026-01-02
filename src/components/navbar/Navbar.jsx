import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, Bell, LogOut, Menu, Settings, User, ArrowRight, Box } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { getBreadcrumbData } from "@/utils/breadCrumb";
// import { logout } from "@/redux/slice/modules/AuthSlice";

const Header = ({ setCollapsed }) => {
  const [collapsed, setCollapsedLocal] = useState(false);
  const notificationCount = 2;
  const notifications = [
    {
      id: 1,
      title: "New Order Received",
      message: "You have received a new order #12345",
      time: "2 minutes ago"
    },
    {
      id: 2,
      title: "Payment Success",
      message: "Payment for order #12344 is successful",
      time: "1 hour ago"
    }
  ];
  
  const navigate = useNavigate();
  const location = useLocation();
  const breadcrumbs = getBreadcrumbData(location.pathname);

  const handleToggle = () => {
    const newState = !collapsed;
    setCollapsedLocal(newState);
    setCollapsed(newState);
  };

  const handleLogout = () => {
    // Clear auth data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    navigate("/login");
  };

  const handleSeeAllNotifications = () => {
    window.location.href = '/notifications';
  };

  return (
    <header className="flex h-16 items-center justify-between px-4 w-full border-b border-gray-200">
      {/* Left side - Toggle and Breadcrumbs */}
      <div className="flex items-center gap-2 ">
        <Button
          variant="outline"
          size="icon"
          onClick={handleToggle}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-gray-500" />
              )}
              <Link 
                to={item.path}
                className={`${
                  index === breadcrumbs.length - 1 
                    ? "font-medium text-gray-900 dark:text-gray-100"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {item.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Right side - Notifications and Profile */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto">

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-600" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 border-none p-0" style={{ background: 'var(--theme-bg)' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h2 className="font-semibold">Notifications</h2>
              <span className="text-xs text-gray-500">{notificationCount} new</span>
            </div>
            <div className="max-h-[300px] overflow-auto">
              {notifications.map((notification) => (
                <DropdownMenuItem 
                  key={notification.id}
                  className="px-4 py-3 focus:bg-gray-100 dark:focus:bg-gray-800 focus:outline-none cursor-pointer last:border-b-0"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{notification.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{notification.message}</p>
                    <p className="text-xs text-gray-400">{notification.time}</p>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>
            <div className="p-2 border-t">
              <Button 
                variant="ghost" 
                className="w-full justify-between hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={handleSeeAllNotifications}
              >
                See all notifications
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40 mt-2 border-none" style={{ background: 'var(--theme-bg)' }}>
            <DropdownMenuItem className="focus:bg-gray-100 dark:focus:bg-gray-800 focus:outline-none cursor-pointer px-3 py-2">
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="focus:bg-gray-100 dark:focus:bg-gray-800 focus:outline-none cursor-pointer px-3 py-2">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="focus:bg-gray-100 dark:focus:bg-gray-800 focus:outline-none cursor-pointer px-3 py-2 text-red-600 dark:text-red-400"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;