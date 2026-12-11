import AdminNavbar from "./AdminNavbar";

export const metadata = {
  title: "Admin — PizaViza",
};

export default function AdminLayout({ children }) {
  return (
    <div className="h-full overflow-hidden bg-char text-flour selection:bg-tomato selection:text-white">
      <AdminNavbar />
      <main className="h-full">
        {children}
      </main>
    </div>
  );
}