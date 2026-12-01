import type { Metadata } from "next";
import LoginFlow from "@/components/auth/flows/LoginFlow";

export const metadata: Metadata = {
  title: "Log In — GoldCitizens",
  description:
    "Log in to your GoldCitizens personal account to view your precious-metals portfolio and savings goals.",
};

export default function LoginPage() {
  return <LoginFlow />;
}
