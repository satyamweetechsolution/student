import {
  LayoutDashboard,
  Building2,
  FileText,
  DollarSign,
  MessageSquare,
  LifeBuoy,
  Bell,
  Users,
  Settings,
  Mail,
  GraduationCap,
  UserSquare2,
  ShoppingBag,
  Tag,
  ClipboardList,
  Share2,
  Wallet,
  ScrollText,
  Blocks,
  Ticket
} from "lucide-react";

const MenuItem = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/"
  },
  {
    label: "Institute",
    icon: LayoutDashboard,
    path: "/institute"
  },
  {
    label: "Favorites",
    icon: LayoutDashboard,
    path: "/favorites"
  },
  {
    label: "Admissions",
    icon: LayoutDashboard,
    submenu: [
      { label: "Apply Admissions", path: "/admissions/apply" },
      { label: "Applied Admissions", path: "/admissions/applied" },
    ]
  },
  {
    label: "Students",
    icon: UserSquare2,
    path: "/students"
  },
  {
    label: "Services",
    icon: ShoppingBag,
    path: "/add-services"
  },
  {
    label: "Offers",
    icon: Tag,
    path: "/offers"
  },
  {
    label: "Tasks",
    icon: ClipboardList,
    path: "/tasks"
  },

  {
    label: "Ticket",
    icon: Ticket,
    path: "/Ticket"
  }
];

export default MenuItem;