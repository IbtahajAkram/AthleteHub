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

interface Athlete {
  id: string;
  name: string;
  email: string;
  group: string;
  subscription: string;
  coach: string;
  status: "Active" | "Inactive";
}

const Athletes = () => {
  const { toast } = useToast();
  const [athletes, setAthletes] = useState<Athlete[]>([
    { id: "1", name: "John Doe", email: "john@example.com", group: "Advanced", subscription: "Premium", coach: "Mike Johnson", status: "Active" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", group: "Beginner", subscription: "Basic", coach: "Sarah Williams", status: "Active" },
    { id: "3", name: "Mike Wilson", email: "mike@example.com", group: "Intermediate", subscription: "Premium", coach: "Mike Johnson", status: "Inactive" },
    { id: "4", name: "Sarah Brown", email: "sarah@example.com", group: "Advanced", subscription: "Premium", coach: "David Lee", status: "Active" },
    { id: "5", name: "Tom Davis", email: "tom@example.com", group: "Beginner", subscription: "Basic", coach: "Sarah Williams", status: "Active" },
    { id: "6", name: "Lisa Anderson", email: "lisa@example.com", group: "Intermediate", subscription: "Standard", coach: "David Lee", status: "Active" },
    { id: "7", name: "Chris Martin", email: "chris@example.com", group: "Advanced", subscription: "Premium", coach: "Mike Johnson", status: "Inactive" },
    { id: "8", name: "Emily Taylor", email: "emily@example.com", group: "Beginner", subscription: "Basic", coach: "Sarah Williams", status: "Active" },
    { id: "9", name: "David Clark", email: "david@example.com", group: "Intermediate", subscription: "Standard", coach: "David Lee", status: "Active" },
    { id: "10", name: "Amy White", email: "amy@example.com", group: "Advanced", subscription: "Premium", coach: "Mike Johnson", status: "Active" },
    { id: "11", name: "Robert Lee", email: "robert@example.com", group: "Beginner", subscription: "Basic", coach: "Sarah Williams", status: "Active" },
    { id: "12", name: "Jessica Hall", email: "jessica@example.com", group: "Intermediate", subscription: "Standard", coach: "David Lee", status: "Inactive" },
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [formData, setFormData] = useState<Partial<Athlete>>({});

  const columns = [
    { key: "name" as keyof Athlete, label: "Name" },
    { key: "email" as keyof Athlete, label: "Email" },
    { key: "group" as keyof Athlete, label: "Group" },
    { key: "subscription" as keyof Athlete, label: "Subscription" },
    { key: "coach" as keyof Athlete, label: "Coach" },
    {
      key: "status" as keyof Athlete,
      label: "Status",
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  const handleAdd = () => {
    setFormData({});
    setIsAddOpen(true);
  };

  const handleEdit = (athlete: Athlete) => {
    setSelectedAthlete(athlete);
    setFormData(athlete);
    setIsEditOpen(true);
  };

  const handleDelete = (athlete: Athlete) => {
    setSelectedAthlete(athlete);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newAthlete: Athlete = {
      id: String(athletes.length + 1),
      name: formData.name || "",
      email: formData.email || "",
      group: formData.group || "",
      subscription: formData.subscription || "",
      coach: formData.coach || "",
      status: (formData.status as "Active" | "Inactive") || "Active",
    };
    setAthletes([...athletes, newAthlete]);
    setIsAddOpen(false);
    toast({ title: "Success", description: "Athlete added successfully" });
  };

  const handleSubmitEdit = () => {
    setAthletes(athletes.map(a => a.id === selectedAthlete?.id ? { ...a, ...formData } as Athlete : a));
    setIsEditOpen(false);
    toast({ title: "Success", description: "Athlete updated successfully" });
  };

  const handleConfirmDelete = () => {
    setAthletes(athletes.filter(a => a.id !== selectedAthlete?.id));
    setIsDeleteOpen(false);
    toast({ title: "Success", description: "Athlete deleted successfully", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Athletes
        </h1>
        <p className="text-muted-foreground">Manage your athletes and their progress</p>
      </motion.div>

      <DataTable
        data={athletes}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add Athlete</DialogTitle>
            <DialogDescription>Add a new athlete to your roster</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={formData.email || ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group">Group</Label>
              <Input id="group" value={formData.group || ""} onChange={(e) => setFormData({ ...formData, group: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subscription">Subscription</Label>
              <Select value={formData.subscription} onValueChange={(value) => setFormData({ ...formData, subscription: value as any })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select subscription" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="coach">Coach</Label>
              <Input id="coach" value={formData.coach || ""} onChange={(e) => setFormData({ ...formData, coach: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as "Active" | "Inactive" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitAdd} className="bg-gradient-primary">Add Athlete</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Edit Athlete</DialogTitle>
            <DialogDescription>Update athlete information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Name</Label>
              <Input id="edit-name" value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input id="edit-email" type="email" value={formData.email || ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-group">Group</Label>
              <Input id="edit-group" value={formData.group || ""} onChange={(e) => setFormData({ ...formData, group: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-subscription">Subscription</Label>
              <Select value={formData.subscription} onValueChange={(value) => setFormData({ ...formData, subscription: value as any })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-coach">Coach</Label>
              <Input id="edit-coach" value={formData.coach || ""} onChange={(e) => setFormData({ ...formData, coach: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as "Active" | "Inactive" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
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
            <AlertDialogTitle className="text-2xl font-bold">Delete Athlete</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-foreground">{selectedAthlete?.name}</span>? This action cannot be undone.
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

export default Athletes;
