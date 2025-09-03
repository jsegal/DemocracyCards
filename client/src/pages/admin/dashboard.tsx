import { useEffect } from "react";
import { useLocation } from "wouter";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Redirect to cards page as default admin view
    setLocation('/admin/cards');
  }, [setLocation]);

  return null;
}
