// "use client";

// import { useRouter } from "next/navigation";
// import { useAppContext } from "../../context/AppContext";
// import AcquisitionProcess from "../../components/AcquisitionProcess";

// export default function AcquisitionPage() {
//   const router = useRouter();
//   const { matchedBuyer, dealStage, setDealStage } = useAppContext();

//   if (!matchedBuyer || !dealStage) {
//     router.push("/acquisition-process");
//     return null;
//   }

//   return (
//     <AcquisitionProcess
//       matchedBuyer={matchedBuyer}
//       dealStage={dealStage}
//       setDealStage={setDealStage}
//     />
//   );
// }

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "../../context/AppContext";
import AcquisitionProcess from "../../components/AcquisitionProcess";

export default function AcquisitionPage() {
  const router = useRouter();
  const { matchedBuyer, dealStage, setDealStage } = useAppContext();

  useEffect(() => {
    if (!matchedBuyer || !dealStage) {
      router.push("/acquisition-process");
    }
  }, [matchedBuyer, dealStage, router]);

  // While redirecting, render null or a loading state
  if (!matchedBuyer || !dealStage) {
    return null;
  }

  return (
    <AcquisitionProcess
      matchedBuyer={matchedBuyer}
      dealStage={dealStage}
      setDealStage={setDealStage}
    />
  );
}
