import { motion } from "framer-motion";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface Group {
  id: string;
  name: string;
  description: string;
  coach: string;
  athleteCount: number;
  schedule: string;
}

const Groups = () => {
  const { toast } = useToast();
  const [groups, setGroups] = useState<Group[]>([
    { id: "1", name: "Advanced Training", description: "High-intensity program", coach: "Mike Johnson", athleteCount: 15, schedule: "Mon, Wed, Fri" },
    { id: "2", name: "Beginner Basics", description: "Foundation building", coach: "Sarah Williams", athleteCount: 22, schedule: "Tue, Thu" },
    { id: "3", name: "Intermediate Skills", description: "Skill development", coach: "David Lee", athleteCount: 18, schedule: "Mon, Wed, Fri" },
    { id: "4", name: "Elite Performance", description: "Competition prep", coach: "Mike Johnson", athleteCount: 8, schedule: "Daily" },
    { id: "5", name: "Youth Development", description: "Ages 12-16", coach: "Sarah Williams", athleteCount: 25, schedule: "Tue, Thu, Sat" },
    { id: "6", name: "Recovery & Conditioning", description: "Injury prevention", coach: "David Lee", athleteCount: 12, schedule: "Mon, Wed" },
    { id: "7", name: "Speed & Agility", description: "Performance enhancement", coach: "Mike Johnson", athleteCount: 16, schedule: "Tue, Thu, Sat" },
    { id: "8", name: "Strength Training", description: "Power building", coach: "David Lee", athleteCount: 20, schedule: "Mon, Wed, Fri" },
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [formData, setFormData] = useState<Partial<Group>>({});

  const columns = [
    { key: "name" as keyof Group, label: "Group Name" },
    { key: "description" as keyof Group, label: "Description" },
    { key: "coach" as keyof Group, label: "Coach" },
    { key: "athleteCount" as keyof Group, label: "Athletes" },
    { key: "schedule" as keyof Group, label: "Schedule" },
  ];

  const handleAdd = () => {
    setFormData({});
    setIsAddOpen(true);
  };

  const handleEdit = (group: Group) => {
    setSelectedGroup(group);
    setFormData(group);
    setIsEditOpen(true);
  };

  const handleDelete = (group: Group) => {
    setSelectedGroup(group);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newGroup: Group = {
      id: String(groups.length + 1),
      name: formData.name || "",
      description: formData.description || "",
      coach: formData.coach || "",
      athleteCount: formData.athleteCount || 0,
      schedule: formData.schedule || "",
    };
    setGroups([...groups, newGroup]);
    setIsAddOpen(false);
    toast({ title: "Success", description: "Group added successfully" });
  };

  const handleSubmitEdit = () => {
    setGroups(groups.map(g => g.id === selectedGroup?.id ? { ...g, ...formData } as Group : g));
    setIsEditOpen(false);
    toast({ title: "Success", description: "Group updated successfully" });
  };

  const handleConfirmDelete = () => {
    setGroups(groups.filter(g => g.id !== selectedGroup?.id));
    setIsDeleteOpen(false);
    toast({ title: "Success", description: "Group deleted successfully", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Groups
        </h1>
        <p className="text-muted-foreground">Manage training groups and schedules</p>
      </motion.div>

      <DataTable
        data={groups}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add Group</DialogTitle>
            <DialogDescription>Create a new training group</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Group Name</Label>
              <Input id="name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={formData.description || ""} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="coach">Coach</Label>
              <Input id="coach" value={formData.coach || ""} onChange={(e) => setFormData({ ...formData, coach: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="athleteCount">Athlete Count</Label>
              <Input id="athleteCount" type="number" value={formData.athleteCount || ""} onChange={(e) => setFormData({ ...formData, athleteCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="schedule">Schedule</Label>
              <Input id="schedule" value={formData.schedule || ""} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} className="bg-background/50" placeholder="Mon, Wed, Fri" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitAdd} className="bg-gradient-primary">Add Group</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Edit Group</DialogTitle>
            <DialogDescription>Update group information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Group Name</Label>
              <Input id="edit-name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea id="edit-description" value={formData.description || ""} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-coach">Coach</Label>
              <Input id="edit-coach" value={formData.coach || ""} onChange={(e) => setFormData({ ...formData, coach: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-athleteCount">Athlete Count</Label>
              <Input id="edit-athleteCount" type="number" value={formData.athleteCount || ""} onChange={(e) => setFormData({ ...formData, athleteCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-schedule">Schedule</Label>
              <Input id="edit-schedule" value={formData.schedule || ""} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} className="bg-background/50" />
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
            <AlertDialogTitle className="text-2xl font-bold">Delete Group</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-foreground">{selectedGroup?.name}</span>? This action cannot be undone.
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

export default Groups;
