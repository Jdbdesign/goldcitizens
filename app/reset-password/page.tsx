import type { Metadata } from "next";
import { Suspense } from "react";
import ResetPasswordFlow from "@/components/auth/flows/ResetPasswordFlow";

export const metadata: Metadata = {
  title: "Reset Password — GoldCitizens",
  description: "Set a new password to secure your GoldCitizens personal account.",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordFlow />
    </Suspense>
  );
}
