'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { suggestBudget } from '@/ai/flows/suggest-budget';
import { transactions, budgets as existingBudgets } from '@/lib/data';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

type SuggestedBudget = Record<string, number>;

export function AIBudgetSuggester() {
  const [income, setIncome] = useState(415000);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedBudget, setSuggestedBudget] = useState<SuggestedBudget | null>(null);
  const { toast } = useToast();

  const handleSuggestBudget = async () => {
    setIsLoading(true);
    setSuggestedBudget(null);
    toast({
      title: 'Generating Suggestions',
      description: 'The AI assistant is analyzing your data...',
    });

    try {
      const result = await suggestBudget({
        transactionHistory: JSON.stringify(transactions),
        income,
        budgetGoals: JSON.stringify(
          existingBudgets.reduce((acc, b) => ({ ...acc, [b.category]: b.amount }), {})
        ),
      });

      const parsedBudget = JSON.parse(result.suggestedBudget);
      setSuggestedBudget(parsedBudget);
      toast({
        title: 'Suggestions Ready!',
        description: 'Your new budget suggestions have been generated.',
        variant: 'default',
        className: 'bg-accent text-accent-foreground',
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Could not generate budget suggestions.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>AI Budget Assistant</CardTitle>
          <CardDescription>
            Let our intelligent assistant analyze your spending habits and
            suggest a personalized budget for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="income">Your Monthly Income (in Rupees)</Label>
            <Input
              id="income"
              type="number"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              placeholder="Enter your monthly income"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            We will use your past transactions and existing budget goals (if any) to create suggestions.
          </p>
          <Button onClick={handleSuggestBudget} disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <BrainCircuit className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Analyzing...' : 'Generate Suggestions'}
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Suggested Budget</CardTitle>
          <CardDescription>
            Here are the AI-powered recommendations. You can apply them or use them as a guide.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {suggestedBudget && (
            <div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Suggested Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(suggestedBudget).map(([category, amount]) => (
                    <TableRow key={category}>
                      <TableCell className="font-medium">{category}</TableCell>
                      <TableCell className="text-right">₹{amount.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Button className="w-full mt-4 bg-accent hover:bg-accent/90">Apply Suggestions</Button>
            </div>
          )}
          {!isLoading && !suggestedBudget && (
             <div className="flex flex-col items-center justify-center text-center h-64 border-2 border-dashed rounded-lg">
                <BrainCircuit className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Your suggestions will appear here.</p>
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
