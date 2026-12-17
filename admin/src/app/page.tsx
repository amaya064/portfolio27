import { redirect } from "next/navigation";

// The dashboard checks the login itself, so the home address just forwards there.
export default function Home() {
  redirect("/dashboard");
}
