import type { Metadata } from "next";
import ForgotPasswordFlow from "@/components/auth/flows/ForgotPasswordFlow";

export const metadata: Metadata = {
  title: "Forgot Password — GoldCitizens",
  description:
    "Request password recovery instructions for your GoldCitizens personal account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordFlow />;
}
