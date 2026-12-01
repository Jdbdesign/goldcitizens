import type { Metadata } from "next";
import { Suspense } from "react";
import RegistrationFlow from "@/components/auth/flows/RegistrationFlow";

export const metadata: Metadata = {
  title: "Open a Personal Account — GoldCitizens",
  description:
    "Create your GoldCitizens personal account, verify your email and set your precious-metals savings goal.",
};

export default function OpenAccountPage() {
  return (
    <Suspense fallback={null}>
      <RegistrationFlow />
    </Suspense>
  );
}
