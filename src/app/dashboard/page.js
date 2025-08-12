"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "../../context/AppContext";
import Dashboard from "../../components/Dashboard";

export default function DashboardPage() {
  const router = useRouter();
  const { setBuyerProfile, setMatchedBuyer, setDealStage } = useAppContext();

  return (
    <Dashboard
      onViewProfile={(b) => {
        setBuyerProfile(b);
        router.push("/buyerProfile");
      }}
      onAccept={(b) => {
        setMatchedBuyer(b);
        setDealStage("initial");
        router.push("/acquisition");
      }}
    />
  );
}
