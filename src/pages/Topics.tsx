import { motion } from "framer-motion";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface Topic {
  id: string;
  title: string;
  category: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  groups: number;
}

const Topics = () => {
  const { toast } = useToast();
  const [topics, setTopics] = useState<Topic[]>([
    { id: "1", title: "Warm-up Techniques", category: "Fundamentals", duration: "30 min", difficulty: "Beginner", groups: 5 },
    { id: "2", title: "Sprint Training", category: "Speed", duration: "45 min", difficulty: "Intermediate", groups: 3 },
    { id: "3", title: "Endurance Building", category: "Stamina", duration: "60 min", difficulty: "Advanced", groups: 2 },
    { id: "4", title: "Strength Conditioning", category: "Power", duration: "45 min", difficulty: "Intermediate", groups: 4 },
    { id: "5", title: "Flexibility & Mobility", category: "Recovery", duration: "30 min", difficulty: "Beginner", groups: 6 },
    { id: "6", title: "Plyometric Training", category: "Power", duration: "40 min", difficulty: "Advanced", groups: 2 },
    { id: "7", title: "Core Stability", category: "Fundamentals", duration: "35 min", difficulty: "Beginner", groups: 5 },
    { id: "8", title: "Agility Drills", category: "Speed", duration: "40 min", difficulty: "Intermediate", groups: 3 },
    { id: "9", title: "Mental Preparation", category: "Psychology", duration: "25 min", difficulty: "Intermediate", groups: 4 },
    { id: "10", title: "Nutrition Basics", category: "Wellness", duration: "30 min", difficulty: "Beginner", groups: 7 },
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [formData, setFormData] = useState<Partial<Topic>>({});

  const columns = [
    { key: "title" as keyof Topic, label: "Topic Title" },
    { key: "category" as keyof Topic, label: "Category" },
    { key: "duration" as keyof Topic, label: "Duration" },
    {
      key: "difficulty" as keyof Topic,
      label: "Difficulty",
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === "Beginner"
              ? "bg-blue-500/20 text-blue-400"
              : value === "Intermediate"
              ? "bg-yellow-500/20 text-yellow-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "groups" as keyof Topic, label: "Active Groups" },
  ];

  const handleAdd = () => {
    setFormData({});
    setIsAddOpen(true);
  };

  const handleEdit = (topic: Topic) => {
    setSelectedTopic(topic);
    setFormData(topic);
    setIsEditOpen(true);
  };

  const handleDelete = (topic: Topic) => {
    setSelectedTopic(topic);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newTopic: Topic = {
      id: String(topics.length + 1),
      title: formData.title || "",
      category: formData.category || "",
      duration: formData.duration || "",
      difficulty: (formData.difficulty as "Beginner" | "Intermediate" | "Advanced") || "Beginner",
      groups: formData.groups || 0,
    };
    setTopics([...topics, newTopic]);
    setIsAddOpen(false);
    toast({ title: "Success", description: "Topic added successfully" });
  };

  const handleSubmitEdit = () => {
    setTopics(topics.map(t => t.id === selectedTopic?.id ? { ...t, ...formData } as Topic : t));
    setIsEditOpen(false);
    toast({ title: "Success", description: "Topic updated successfully" });
  };

  const handleConfirmDelete = () => {
    setTopics(topics.filter(t => t.id !== selectedTopic?.id));
    setIsDeleteOpen(false);
    toast({ title: "Success", description: "Topic deleted successfully", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Topics
        </h1>
        <p className="text-muted-foreground">Manage training topics and curriculum</p>
      </motion.div>

      <DataTable
        data={topics}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add Topic</DialogTitle>
            <DialogDescription>Create a new training topic</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Topic Title</Label>
              <Input id="title" value={formData.title || ""} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" value={formData.category || ""} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input id="duration" value={formData.duration || ""} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} className="bg-background/50" placeholder="30 min" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value as "Beginner" | "Intermediate" | "Advanced" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="groups">Active Groups</Label>
              <Input id="groups" type="number" value={formData.groups || ""} onChange={(e) => setFormData({ ...formData, groups: Number(e.target.value) })} className="bg-background/50" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitAdd} className="bg-gradient-primary">Add Topic</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Edit Topic</DialogTitle>
            <DialogDescription>Update topic information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Topic Title</Label>
              <Input id="edit-title" value={formData.title || ""} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-category">Category</Label>
              <Input id="edit-category" value={formData.category || ""} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-duration">Duration</Label>
              <Input id="edit-duration" value={formData.duration || ""} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-difficulty">Difficulty</Label>
              <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value as "Beginner" | "Intermediate" | "Advanced" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-groups">Active Groups</Label>
              <Input id="edit-groups" type="number" value={formData.groups || ""} onChange={(e) => setFormData({ ...formData, groups: Number(e.target.value) })} className="bg-background/50" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitEdit} className="bg-gradient-primary">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-bold">Delete Topic</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-foreground">{selectedTopic?.title}</span>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default Topics;
