
import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth";
import StatisticsPageClient from "./StatisticsClient";

export default async function StatisticsPage() {
  const user = await getServerUser();
  if (!user) {
    redirect("/");
  }

  return <StatisticsPageClient />;
}
