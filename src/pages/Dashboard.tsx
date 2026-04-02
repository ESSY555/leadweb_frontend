import { useState, useEffect, useCallback } from "react";
import { api, Task } from "@/lib/api";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import SummaryCards from "@/components/SummaryCards";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import TaskFilters from "@/components/TaskFilters";
import TaskPagination from "@/components/TaskPagination";
import EditTaskDialog from "@/components/EditTaskDialog";
import { toast } from "sonner";
import { Loader2, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("DESC");

  const [editTask, setEditTask] = useState<Task | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {
        page: String(page),
        limit: "10",
        sortBy,
        order,
      };
      if (statusFilter !== "all") params.status = statusFilter;
      if (priorityFilter !== "all") params.priority = priorityFilter;
      if (search.trim()) params.search = search.trim();

      const data = await api.tasks.list(params);
      setTasks(data.tasks || []);
      setTotalPages(data.totalPages || 1);
    } catch (err: any) {
      toast.error(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, priorityFilter, sortBy, order, search]);

  const fetchAllTasks = useCallback(async () => {
    try {
      const data = await api.tasks.list({ limit: "1000" });
      setAllTasks(data.tasks || []);
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchAllTasks();
  }, [fetchAllTasks]);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await api.tasks.update(id, { status } as Partial<Task>);
      toast.success("Status updated");
      fetchTasks();
      fetchAllTasks();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleEdit = async (id: string, data: Partial<Task>) => {
    await api.tasks.update(id, data);
    toast.success("Task updated");
    fetchTasks();
    fetchAllTasks();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.tasks.delete(deleteId);
      toast.success("Task deleted");
      setDeleteId(null);
      fetchTasks();
      fetchAllTasks();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleCreated = () => {
    setPage(1);
    fetchTasks();
    fetchAllTasks();
  };

  const handleSidebarFilter = (filter: string) => {
    if (filter === "all") {
      setStatusFilter("all");
    } else {
      setStatusFilter(filter);
    }
    setPage(1);
  };

  const filteredTasks = search.trim()
    ? tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.description?.toLowerCase().includes(search.toLowerCase())
      )
    : tasks;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar activeFilter={statusFilter} onFilterChange={handleSidebarFilter} />

        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="sticky top-0 z-40 h-14 flex items-center gap-3 border-b border-border bg-card/80 backdrop-blur-sm px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="h-5 w-px bg-border" />
            <h2 className="text-sm font-semibold text-foreground">Dashboard</h2>
          </header>

          {/* Main content */}
          <main className="flex-1 overflow-auto">
            <div className="container py-6 space-y-6 max-w-5xl">
              <SummaryCards tasks={allTasks} />
              <TaskForm onCreated={handleCreated} />
              <TaskFilters
                search={search}
                onSearchChange={(v) => { setSearch(v); setPage(1); }}
                statusFilter={statusFilter}
                onStatusFilterChange={(v) => { setStatusFilter(v); setPage(1); }}
                priorityFilter={priorityFilter}
                onPriorityFilterChange={(v) => { setPriorityFilter(v); setPage(1); }}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                order={order}
                onOrderChange={setOrder}
              />

              {loading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No tasks found. Create one above!
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={handleStatusChange}
                      onEdit={setEditTask}
                      onDelete={setDeleteId}
                    />
                  ))}
                </div>
              )}

              <TaskPagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </main>
        </div>
      </div>

      <EditTaskDialog task={editTask} open={!!editTask} onClose={() => setEditTask(null)} onSave={handleEdit} />

      <AlertDialog open={!!deleteId} onOpenChange={(v) => !v && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>Are you sure? This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
}
