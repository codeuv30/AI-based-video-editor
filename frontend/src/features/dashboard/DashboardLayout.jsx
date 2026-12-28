import { Clock, Folder, LayoutGrid } from "lucide-react";
import { NavLink, Outlet } from "react-router";
import Logo from "../../shared/components/Logo";
import "./stylesheets/Dashboard.css";

const NAV = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutGrid },
  { to: "/dashboard/projects", label: "All projects", Icon: Folder },
  { to: "/dashboard/recent", label: "Recent projects", Icon: Clock },
];

const DashboardLayout = () => (
  <div className="dash">
    <aside className="dash__side">
      <Logo />
      <nav aria-label="Dashboard">
        {NAV.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} end>
            <Icon size={16} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
    <main className="dash__main">
      <Outlet />
    </main>
  </div>
);

export default DashboardLayout;