
import { getServerUser } from "../../../lib/auth";
import { redirect } from "next/navigation";

import LoginForm from "./components/LoginForm";

export default async function LoginPage() {
  const user = await getServerUser();

  if (user) {
    redirect("/tasks");
  }
  return <LoginForm />;
}
