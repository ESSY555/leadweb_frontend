import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pencil, Trash2, Calendar } from "lucide-react";
import type { Task } from "@/lib/api";
import { cn } from "@/lib/utils";

const priorityStyles: Record<string, string> = {
  low: "bg-priority-low-bg text-priority-low border-0",
  medium: "bg-priority-medium-bg text-priority-medium border-0",
  high: "bg-priority-high-bg text-priority-high border-0",
};

const statusStyles: Record<string, string> = {
  todo: "bg-status-todo-bg text-status-todo border-0",
  "in-progress": "bg-status-progress-bg text-status-progress border-0",
  done: "bg-status-done-bg text-status-done border-0",
};

const statusLabels: Record<string, string> = {
  todo: "Todo",
  "in-progress": "In Progress",
  done: "Done",
};

interface Props {
  task: Task;
  onStatusChange: (id: string, status: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onStatusChange, onEdit, onDelete }: Props) {
  const formattedDue = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;
  const formattedCreated = new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <Card className={cn("shadow-sm transition-all hover:shadow-md animate-fade-in", task.status === "done" && "opacity-70")}>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 min-w-0 flex-1">
            <h3 className={cn("font-semibold text-foreground truncate", task.status === "done" && "line-through")}>{task.title}</h3>
            {task.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
            )}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(task)}>
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(task.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge className={priorityStyles[task.priority]}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
          <Badge className={statusStyles[task.status]}>
            {statusLabels[task.status]}
          </Badge>
          {formattedDue && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" /> {formattedDue}
            </span>
          )}
          <span className="text-xs text-muted-foreground ml-auto">
            Created {formattedCreated}
          </span>
        </div>

        <Select value={task.status} onValueChange={(val) => onStatusChange(task.id, val)}>
          <SelectTrigger className="h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todo">Todo</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="done">Done</SelectItem>
          </SelectContent>
        </Select>
      </CardContent>
      {/* <div>
        this is
      </div> */}
    </Card>
  );
}
