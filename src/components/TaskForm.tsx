import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface Props {
  onCreated: () => void;
}

export default function TaskForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    setLoading(true);
    try {
      await api.tasks.create({ title, description, dueDate, priority });
      toast.success("Task created!");
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("medium");
      onCreated();
    } catch (err: any) {
      toast.error(err.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Plus className="h-4 w-4" /> New Task
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">


            <div className="sm:col-span-2 lg:col-span-1">
              <Label htmlFor="title" className="sr-only">Title</Label>
              <Input id="title" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} className="p-3" />
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <Label htmlFor="desc" className="sr-only">Description</Label>
              <Textarea id="desc" placeholder="Description" className=" resize-none p-5" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="due" className="sr-only">Due Date</Label>
              <Input id="due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="p-3" />
            </div>
            <div>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="p-3">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <Button type="submit" className=" w-6/12 mt-5" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Add
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
