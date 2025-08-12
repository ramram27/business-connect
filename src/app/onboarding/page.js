"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "../../context/AppContext";
import Onboarding from "../../components/Onboarding";

export default function OnboardingPage() {
  const router = useRouter();
  const { userType, setFormData } = useAppContext();

  useEffect(() => {
    if (!userType) {
      router.push("/");
    }
  }, [userType, router]);

  // While redirecting, render nothing
  if (!userType) {
    return null;
  }

  return (
    <Onboarding
      userType={userType}
      onComplete={(data) => {
        setFormData(data);
        router.push("/dashboard");
      }}
    />
  );
}
