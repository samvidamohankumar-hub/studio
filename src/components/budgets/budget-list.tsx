import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { budgets, categories } from "@/lib/data"
import { cn } from "@/lib/utils"

export function BudgetList() {

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find(c => c.name === categoryName);
    return category ? <category.icon className="h-6 w-6 text-muted-foreground" /> : null;
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Budgets</CardTitle>
        <CardDescription>Track your spending against your set goals for each category.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgets.map(budget => {
            const progress = (budget.spent / budget.amount) * 100;
            return (
              <div key={budget.id}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {getCategoryIcon(budget.category)}
                    <span className="font-medium">{budget.category}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className={cn("font-semibold", progress > 100 ? "text-destructive" : "text-foreground")}>
                      ${budget.spent.toFixed(2)}
                    </span> / ${budget.amount.toFixed(2)}
                  </div>
                </div>
                <Progress value={progress} className={cn(progress > 100 ? "[&>div]:bg-destructive" : "")}/>
              </div>
            )
          })}
        </div>
      </CardContent>
      <CardFooter className="border-t pt-6">
        <Button>Edit Budgets</Button>
      </CardFooter>
    </Card>
  )
}
