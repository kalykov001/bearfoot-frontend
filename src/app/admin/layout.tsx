"use client";
import { useRouter } from "next/navigation";
import scss from "./adminLayout.module.scss";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const navItems = [
    { name: "Products", path: "/admin/products" },
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Users", path: "/admin/users" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Add product", path: "/admin" },
  ];

  return (
    <div className={scss.layout}>
      <header className={scss.header}>
        <div className={scss.icons}></div>
      </header>
      <div className="container">
        <nav className={scss.nav}>
          {navItems.map((item) => (
            <button key={item.name} onClick={() => router.push(item.path)}>
              {item.name}
            </button>
          ))}
        </nav>
      </div>
      <main className={scss.content}>{children}</main>
    </div>
  );
}
