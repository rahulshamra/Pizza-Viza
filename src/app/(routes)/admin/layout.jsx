import AdminNavbar from "./AdminNavbar";

export const metadata = {
  title: "Admin — PizaViza",
};

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-full bg-char text-flour selection:bg-tomato selection:text-white">
      <AdminNavbar />
      <main className="min-h-full pt-14">
        {children}
      </main>
    </div>
  );
}