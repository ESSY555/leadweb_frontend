import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, ListTodo, BarChart3 } from "lucide-react";
import type { Task } from "@/lib/api";

interface Props {
  tasks: Task[];
}

export default function SummaryCards({ tasks }: Props) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const todo = tasks.filter((t) => t.status === "todo").length;

  const cards = [
    { label: "Total Tasks", value: total, icon: BarChart3, color: "text-primary" },
    { label: "Todo", value: todo, icon: ListTodo, color: "text-status-todo" },
    { label: "In Progress", value: inProgress, icon: Clock, color: "text-status-progress" },
    { label: "Completed", value: done, icon: CheckCircle2, color: "text-status-done" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => (
        <Card key={c.label} className="shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className={`${c.color} shrink-0`}>
              <c.icon className="h-8 w-8" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{c.value}</p>
              <p className="text-xs text-muted-foreground">{c.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
