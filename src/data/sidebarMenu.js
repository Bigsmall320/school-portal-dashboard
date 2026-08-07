import { HomeIcon, BuildingIcon, UsersIcon, DocumentIcon, BanknotesIcon, WrenchIcon, CogIcon, } from '../components/icons.jsx'

const sidebarMenu = [
  {
    title: "Dashboard",
    icon: HomeIcon,
    path: "/dashboard",
  },
  {
    title: "Financials",
    icon: BanknotesIcon,
    path: "/financials",
  },
  {
    title: "Academics",
    icon: DocumentIcon,
    children: [
      {
        title: "Unit Registration",
        path: "/academics/unit-registration",
      },
      {
        title: "Provisional Results",
        path: "/academics/provisional-results",
      },
    ],
  },
  {
    title: "Accomodation",
    icon: BuildingIcon,
    path: "/accommodation",
  },
  {
    title: "Settings",
    icon: CogIcon,
    path: "/settings",
  },
];

export default sidebarMenu;