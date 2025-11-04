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

interface Coach {
  id: string;
  name: string;
  email: string;
  specialization: string;
  athleteCount: number;
  groupCount: number;
  rating: number;
}

const Coaches = () => {
  const { toast } = useToast();
  const [coaches, setCoaches] = useState<Coach[]>([
    { id: "1", name: "Mike Johnson", email: "mike@athletehub.com", specialization: "Strength & Conditioning", athleteCount: 39, groupCount: 3, rating: 4.8 },
    { id: "2", name: "Sarah Williams", email: "sarah@athletehub.com", specialization: "Youth Development", athleteCount: 47, groupCount: 2, rating: 4.9 },
    { id: "3", name: "David Lee", email: "david@athletehub.com", specialization: "Recovery & Injury Prevention", athleteCount: 32, groupCount: 2, rating: 4.7 },
    { id: "4", name: "Emma Martinez", email: "emma@athletehub.com", specialization: "Speed & Agility", athleteCount: 28, groupCount: 2, rating: 4.6 },
    { id: "5", name: "James Wilson", email: "james@athletehub.com", specialization: "Endurance Training", athleteCount: 35, groupCount: 3, rating: 4.8 },
    { id: "6", name: "Lisa Anderson", email: "lisa@athletehub.com", specialization: "Mental Performance", athleteCount: 42, groupCount: 4, rating: 4.9 },
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);
  const [formData, setFormData] = useState<Partial<Coach>>({});

  const columns = [
    { key: "name" as keyof Coach, label: "Coach Name" },
    { key: "email" as keyof Coach, label: "Email" },
    { key: "specialization" as keyof Coach, label: "Specialization" },
    { key: "athleteCount" as keyof Coach, label: "Athletes" },
    { key: "groupCount" as keyof Coach, label: "Groups" },
    {
      key: "rating" as keyof Coach,
      label: "Rating",
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <span className="font-semibold text-yellow-400">{value}</span>
          <span className="text-yellow-400">★</span>
        </div>
      ),
    },
  ];

  const handleAdd = () => {
    setFormData({});
    setIsAddOpen(true);
  };

  const handleEdit = (coach: Coach) => {
    setSelectedCoach(coach);
    setFormData(coach);
    setIsEditOpen(true);
  };

  const handleDelete = (coach: Coach) => {
    setSelectedCoach(coach);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newCoach: Coach = {
      id: String(coaches.length + 1),
      name: formData.name || "",
      email: formData.email || "",
      specialization: formData.specialization || "",
      athleteCount: formData.athleteCount || 0,
      groupCount: formData.groupCount || 0,
      rating: formData.rating || 0,
    };
    setCoaches([...coaches, newCoach]);
    setIsAddOpen(false);
    toast({ title: "Success", description: "Coach added successfully" });
  };

  const handleSubmitEdit = () => {
    setCoaches(coaches.map(c => c.id === selectedCoach?.id ? { ...c, ...formData } as Coach : c));
    setIsEditOpen(false);
    toast({ title: "Success", description: "Coach updated successfully" });
  };

  const handleConfirmDelete = () => {
    setCoaches(coaches.filter(c => c.id !== selectedCoach?.id));
    setIsDeleteOpen(false);
    toast({ title: "Success", description: "Coach deleted successfully", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Coaches
        </h1>
        <p className="text-muted-foreground">Manage coaching staff and assignments</p>
      </motion.div>

      <DataTable
        data={coaches}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add Coach</DialogTitle>
            <DialogDescription>Add a new coach to your team</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Coach Name</Label>
              <Input id="name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={formData.email || ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input id="specialization" value={formData.specialization || ""} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="athleteCount">Athlete Count</Label>
              <Input id="athleteCount" type="number" value={formData.athleteCount || ""} onChange={(e) => setFormData({ ...formData, athleteCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="groupCount">Group Count</Label>
              <Input id="groupCount" type="number" value={formData.groupCount || ""} onChange={(e) => setFormData({ ...formData, groupCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <Input id="rating" type="number" step="0.1" min="0" max="5" value={formData.rating || ""} onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })} className="bg-background/50" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitAdd} className="bg-gradient-primary">Add Coach</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Edit Coach</DialogTitle>
            <DialogDescription>Update coach information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Coach Name</Label>
              <Input id="edit-name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input id="edit-email" type="email" value={formData.email || ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-specialization">Specialization</Label>
              <Input id="edit-specialization" value={formData.specialization || ""} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-athleteCount">Athlete Count</Label>
              <Input id="edit-athleteCount" type="number" value={formData.athleteCount || ""} onChange={(e) => setFormData({ ...formData, athleteCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-groupCount">Group Count</Label>
              <Input id="edit-groupCount" type="number" value={formData.groupCount || ""} onChange={(e) => setFormData({ ...formData, groupCount: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-rating">Rating</Label>
              <Input id="edit-rating" type="number" step="0.1" min="0" max="5" value={formData.rating || ""} onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })} className="bg-background/50" />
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
            <AlertDialogTitle className="text-2xl font-bold">Delete Coach</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-foreground">{selectedCoach?.name}</span>? This action cannot be undone.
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

export default Coaches;
