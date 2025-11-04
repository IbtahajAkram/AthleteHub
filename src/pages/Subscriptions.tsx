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

interface Subscription {
  id: string;
  athleteName: string;
  plan: "Basic" | "Standard" | "Premium";
  startDate: string;
  endDate: string;
  price: string;
  status: "Active" | "Expired" | "Cancelled";
}

const Subscriptions = () => {
  const { toast } = useToast();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    { id: "1", athleteName: "John Doe", plan: "Premium", startDate: "2024-01-15", endDate: "2025-01-15", price: "$99/mo", status: "Active" },
    { id: "2", athleteName: "Jane Smith", plan: "Basic", startDate: "2024-02-01", endDate: "2025-02-01", price: "$29/mo", status: "Active" },
    { id: "3", athleteName: "Mike Wilson", plan: "Premium", startDate: "2023-12-01", endDate: "2024-12-01", price: "$99/mo", status: "Expired" },
    { id: "4", athleteName: "Sarah Brown", plan: "Premium", startDate: "2024-03-10", endDate: "2025-03-10", price: "$99/mo", status: "Active" },
    { id: "5", athleteName: "Tom Davis", plan: "Basic", startDate: "2024-01-20", endDate: "2025-01-20", price: "$29/mo", status: "Active" },
    { id: "6", athleteName: "Lisa Anderson", plan: "Standard", startDate: "2024-02-15", endDate: "2025-02-15", price: "$59/mo", status: "Active" },
    { id: "7", athleteName: "Chris Martin", plan: "Premium", startDate: "2024-01-05", endDate: "2024-06-05", price: "$99/mo", status: "Cancelled" },
    { id: "8", athleteName: "Emily Taylor", plan: "Basic", startDate: "2024-03-01", endDate: "2025-03-01", price: "$29/mo", status: "Active" },
    { id: "9", athleteName: "David Clark", plan: "Standard", startDate: "2024-02-20", endDate: "2025-02-20", price: "$59/mo", status: "Active" },
    { id: "10", athleteName: "Amy White", plan: "Premium", startDate: "2024-01-10", endDate: "2025-01-10", price: "$99/mo", status: "Active" },
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);
  const [formData, setFormData] = useState<Partial<Subscription>>({});

  const columns = [
    { key: "athleteName" as keyof Subscription, label: "Athlete" },
    {
      key: "plan" as keyof Subscription,
      label: "Plan",
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === "Premium"
              ? "bg-purple-500/20 text-purple-400"
              : value === "Standard"
              ? "bg-blue-500/20 text-blue-400"
              : "bg-gray-500/20 text-gray-400"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "startDate" as keyof Subscription, label: "Start Date" },
    { key: "endDate" as keyof Subscription, label: "End Date" },
    { key: "price" as keyof Subscription, label: "Price" },
    {
      key: "status" as keyof Subscription,
      label: "Status",
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === "Active"
              ? "bg-green-500/20 text-green-400"
              : value === "Expired"
              ? "bg-red-500/20 text-red-400"
              : "bg-orange-500/20 text-orange-400"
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

  const handleEdit = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setFormData(subscription);
    setIsEditOpen(true);
  };

  const handleDelete = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newSubscription: Subscription = {
      id: String(subscriptions.length + 1),
      athleteName: formData.athleteName || "",
      plan: (formData.plan as "Basic" | "Standard" | "Premium") || "Basic",
      startDate: formData.startDate || "",
      endDate: formData.endDate || "",
      price: formData.price || "",
      status: (formData.status as "Active" | "Expired" | "Cancelled") || "Active",
    };
    setSubscriptions([...subscriptions, newSubscription]);
    setIsAddOpen(false);
    toast({ title: "Success", description: "Subscription added successfully" });
  };

  const handleSubmitEdit = () => {
    setSubscriptions(subscriptions.map(s => s.id === selectedSubscription?.id ? { ...s, ...formData } as Subscription : s));
    setIsEditOpen(false);
    toast({ title: "Success", description: "Subscription updated successfully" });
  };

  const handleConfirmDelete = () => {
    setSubscriptions(subscriptions.filter(s => s.id !== selectedSubscription?.id));
    setIsDeleteOpen(false);
    toast({ title: "Success", description: "Subscription deleted successfully", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Subscriptions
        </h1>
        <p className="text-muted-foreground">Manage athlete subscriptions and billing</p>
      </motion.div>

      <DataTable
        data={subscriptions}
        columns={columns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add Subscription</DialogTitle>
            <DialogDescription>Create a new subscription plan</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="athleteName">Athlete Name</Label>
              <Input id="athleteName" value={formData.athleteName || ""} onChange={(e) => setFormData({ ...formData, athleteName: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plan">Plan</Label>
              <Select value={formData.plan} onValueChange={(value) => setFormData({ ...formData, plan: value as "Basic" | "Standard" | "Premium" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input id="startDate" type="date" value={formData.startDate || ""} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input id="endDate" type="date" value={formData.endDate || ""} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input id="price" value={formData.price || ""} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="bg-background/50" placeholder="$99/mo" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as "Active" | "Expired" | "Cancelled" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitAdd} className="bg-gradient-primary">Add Subscription</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Edit Subscription</DialogTitle>
            <DialogDescription>Update subscription details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-athleteName">Athlete Name</Label>
              <Input id="edit-athleteName" value={formData.athleteName || ""} onChange={(e) => setFormData({ ...formData, athleteName: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-plan">Plan</Label>
              <Select value={formData.plan} onValueChange={(value) => setFormData({ ...formData, plan: value as "Basic" | "Standard" | "Premium" })}>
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
              <Label htmlFor="edit-startDate">Start Date</Label>
              <Input id="edit-startDate" type="date" value={formData.startDate || ""} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-endDate">End Date</Label>
              <Input id="edit-endDate" type="date" value={formData.endDate || ""} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-price">Price</Label>
              <Input id="edit-price" value={formData.price || ""} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as "Active" | "Expired" | "Cancelled" })}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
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
            <AlertDialogTitle className="text-2xl font-bold">Delete Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the subscription for <span className="font-semibold text-foreground">{selectedSubscription?.athleteName}</span>? This action cannot be undone.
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

export default Subscriptions;
