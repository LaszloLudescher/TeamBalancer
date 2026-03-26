import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Outlet />
    </div>
  );
}
