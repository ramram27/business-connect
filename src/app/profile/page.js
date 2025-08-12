"use client";

import { useAppContext } from "../../context/AppContext";
import Profile from "../../components/Profile";

export default function ProfilePage() {
  const { formData } = useAppContext();
  return <Profile formData={formData} />;
}
