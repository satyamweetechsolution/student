

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronRight, Box } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import MenuItem from "./MenuItems";

const Sidebar = ({ collapsed, setCollapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const menuRef = useRef(null);

    const [openSubmenu, setOpenSubmenu] = useState("");
    const [activeItem, setActiveItem] = useState("");
    const [openPopup, setOpenPopup] = useState(null);
    const [popupPosition, setPopupPosition] = useState({ top: 0 });
    const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);

    /* -------------------- HANDLE RESIZE -------------------- */
    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth < 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    /* -------------------- AUTO COLLAPSE ON MOBILE -------------------- */
    // useEffect(() => {
    //     if (isMobileView) setCollapsed(true);
    // }, [isMobileView, setCollapsed]);

    /* -------------------- ACTIVE MENU -------------------- */
    useEffect(() => {
        const path = location.pathname.substring(1);
        setActiveItem(path);

        MenuItem.forEach((item) => {
            if (item.submenu) {
                const hasPath = item.submenu.some((sub) =>
                    path.startsWith(sub.path.substring(1))
                );
                if (hasPath) {
                    setOpenSubmenu(item.label.toLowerCase());
                }
            }
        });
    }, [location]);

    /* -------------------- CLOSE POPUP OUTSIDE CLICK -------------------- */
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (openPopup && !e.target.closest(".sidebar-menu-item")) {
                setOpenPopup(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [openPopup]);

    /* -------------------- NAVIGATION -------------------- */
    const handleNavigation = (path) => {
        navigate(path);
        if (isMobileView) setCollapsed(true);
        setOpenPopup(null);
    };


    /* -------------------- POPUP POSITION -------------------- */
    const calculatePopupPosition = (btn) => {
        if (!btn || !menuRef.current) return { top: 0 };

        const rect = btn.getBoundingClientRect();
        const popupHeight = 40 * (openPopup?.submenu?.length || 1);
        const viewportHeight = window.innerHeight;

        let top = rect.top;
        if (top + popupHeight > viewportHeight) {
            top = viewportHeight - popupHeight - 20;
        }
        return { top: Math.max(top, 10) };
    };

    /* -------------------- MENU BUTTON -------------------- */
    const MenuButton = ({ item, isOpen }) => {
        const btnRef = useRef(null);

        const handleClick = () => {
            if (collapsed && item.submenu) {
                setOpenPopup(
                    openPopup?.label === item.label
                        ? null
                        : { label: item.label, submenu: item.submenu }
                );
                if (btnRef.current) {
                    setPopupPosition(calculatePopupPosition(btnRef.current));
                }
            } else if (item.submenu) {
                setOpenSubmenu(isOpen ? "" : item.label.toLowerCase());
            } else {
                handleNavigation(item.path);
            }
        };

        const button = (
            <Button
                ref={btnRef}
                variant="outline"
                onClick={handleClick}
                className={cn(
                    "sidebar-menu-item w-full flex justify-between px-3 py-2 h-10",
                    "text-gray-700 dark:text-gray-200",
                    "hover:bg-gray-100 dark:hover:bg-gray-800",
                    "border-none shadow-none focus:ring-0"
                )}
            >
                <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-gray-500" />
                    {!collapsed && <span className="text-sm">{item.label}</span>}
                </div>

                {!collapsed && item.submenu && (
                    <ChevronRight
                        className={cn(
                            "h-4 w-4 transition-transform",
                            isOpen && "rotate-90"
                        )}
                    />
                )}
            </Button>
        );

        if (collapsed) {
            return (
                <TooltipProvider delayDuration={0}>
                    <Tooltip>
                        <TooltipTrigger asChild>{button}</TooltipTrigger>
                        <TooltipContent side="right">
                            {item.label}
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            );
        }

        return button;
    };

    return (
        <>
            {/* -------------------- SIDEBAR -------------------- */}
            <aside
                ref={menuRef}
                className={cn(
                    "h-screen fixed md:relative z-50 bg-white dark:bg-gray-900",
                    "transition-all duration-300",
                    collapsed
                        ? "-translate-x-full md:translate-x-0 md:w-16"
                        : "translate-x-0 w-64",
                    "border-r border-gray-200 dark:border-gray-800"
                )}
            >
                {/* HEADER */}
                <div className="flex h-16 items-center px-4 border-b">
                    <Box className="h-8 w-8" />
                    {!collapsed && (
                        <span className="ml-2 text-xl font-semibold">
                            Scolage
                        </span>
                    )}
                </div>

                {/* MENU */}
                <nav className="flex-1 overflow-y-auto py-4">
                    <div className="space-y-1 px-3">
                        {MenuItem.map((item, idx) => {
                            const isOpen =
                                openSubmenu === item.label.toLowerCase();

                            return (
                                <div key={idx} className="relative">
                                    <MenuButton item={item} isOpen={isOpen} />

                                    {/* SUBMENU (EXPANDED) */}
                                    {!collapsed && isOpen && item.submenu && (
                                        <div className="ml-6 mt-1 border-l pl-4">
                                            {item.submenu.map((sub, i) => (
                                                <Button
                                                    key={i}
                                                    variant="ghost"
                                                    onClick={() =>
                                                        handleNavigation(
                                                            sub.path
                                                        )
                                                    }
                                                    className={cn(
                                                        "w-full justify-start text-sm",
                                                        activeItem ===
                                                        sub.path.substring(
                                                            1
                                                        ) &&
                                                        "bg-gray-100 dark:bg-gray-800"
                                                    )}
                                                >
                                                    {sub.label}
                                                </Button>
                                            ))}
                                        </div>
                                    )}

                                    {/* POPUP SUBMENU (COLLAPSED) */}
                                    {collapsed &&
                                        openPopup?.label === item.label && (
                                            <div
                                                className="fixed left-16 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-50"
                                                style={{
                                                    top: popupPosition.top,
                                                }}
                                            >
                                                {item.submenu.map(
                                                    (sub, i) => (
                                                        <Button
                                                            key={i}
                                                            variant="ghost"
                                                            onClick={() =>
                                                                handleNavigation(
                                                                    sub.path
                                                                )
                                                            }
                                                            className="w-full justify-start"
                                                        >
                                                            {sub.label}
                                                        </Button>
                                                    )
                                                )}
                                            </div>
                                        )}
                                </div>
                            );
                        })}
                    </div>
                </nav>
            </aside>

            {/* -------------------- MOBILE OVERLAY -------------------- */}
            {isMobileView && !collapsed && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setCollapsed(true)}
                />
            )}
        </>
    );
};

export default Sidebar;
