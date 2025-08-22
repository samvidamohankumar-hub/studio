import { OverviewCards } from "@/components/dashboard/overview-cards";
import { IncomeExpenseChart } from "@/components/dashboard/income-expense-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { SpendingChart } from "@/components/dashboard/spending-chart";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <OverviewCards />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <IncomeExpenseChart />
        </div>
        <div className="lg:col-span-3">
          <SpendingChart />
        </div>
      </div>
      <RecentTransactions />
    </div>
  )
}
