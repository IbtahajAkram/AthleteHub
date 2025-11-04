import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface University {
  id: string;
  name: string;
  phone: string;
  sport: string;
  town: string;
  nickname: string;
  website: string;
  teamWebsite: string;
  state: string;
  package: string;
  ground: string;
}

const Universities = () => {
  const { toast } = useToast();
  const [universities, setUniversities] = useState<University[]>([
    {
      id: "1",
      name: "Stanford University",
      phone: "+1-650-723-2300",
      sport: "Football",
      town: "Stanford",
      nickname: "Cardinal",
      website: "https://www.stanford.edu",
      teamWebsite: "https://gostanford.com",
      state: "California",
      package: "Premium",
      ground: "Stanford Stadium"
    },
    {
      id: "2",
      name: "Harvard University",
      phone: "+1-617-495-1000",
      sport: "Basketball",
      town: "Cambridge",
      nickname: "Crimson",
      website: "https://www.harvard.edu",
      teamWebsite: "https://gocrimson.com",
      state: "Massachusetts",
      package: "Standard",
      ground: "Harvard Yard"
    }
  ]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);
  const [formData, setFormData] = useState<Partial<University>>({});

  const columns = [
    { key: "name" as keyof University, label: "Name" },
    { key: "phone" as keyof University, label: "Phone" },
    { key: "sport" as keyof University, label: "Sport" },
    { key: "town" as keyof University, label: "Town" },
    { key: "nickname" as keyof University, label: "Nickname" },
    { key: "state" as keyof University, label: "State" },
    { key: "package" as keyof University, label: "Package" },
  ];

  const handleAdd = () => {
    setFormData({});
    setIsAddOpen(true);
  };

  const handleEdit = (university: University) => {
    setSelectedUniversity(university);
    setFormData(university);
    setIsEditOpen(true);
  };

  const handleDelete = (university: University) => {
    setSelectedUniversity(university);
    setIsDeleteOpen(true);
  };

  const handleSubmitAdd = () => {
    const newUniversity: University = {
      id: Date.now().toString(),
      name: formData.name || "",
      phone: formData.phone || "",
      sport: formData.sport || "",
      town: formData.town || "",
      nickname: formData.nickname || "",
      website: formData.website || "",
      teamWebsite: formData.teamWebsite || "",
      state: formData.state || "",
      package: formData.package || "",
      ground: formData.ground || "",
    };
    setUniversities([...universities, newUniversity]);
    setIsAddOpen(false);
    toast({
      title: "University Added",
      description: "The university has been added successfully.",
    });
  };

  const handleSubmitEdit = () => {
    if (selectedUniversity) {
      setUniversities(
        universities.map((u) =>
          u.id === selectedUniversity.id ? { ...selectedUniversity, ...formData } : u
        )
      );
      setIsEditOpen(false);
      toast({
        title: "University Updated",
        description: "The university has been updated successfully.",
      });
    }
  };

  const handleConfirmDelete = () => {
    if (selectedUniversity) {
      setUniversities(universities.filter((u) => u.id !== selectedUniversity.id));
      setIsDeleteOpen(false);
      toast({
        title: "University Deleted",
        description: "The university has been deleted successfully.",
        variant: "destructive",
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Universities
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage all universities and their information
          </p>
        </div>

        <DataTable
          data={universities}
          columns={columns}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Add Dialog */}
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New University</DialogTitle>
              <DialogDescription>
                Fill in the details to add a new university.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter university name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sport">Sport</Label>
                <Input
                  id="sport"
                  value={formData.sport || ""}
                  onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                  placeholder="Enter sport"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="town">Town</Label>
                <Input
                  id="town"
                  value={formData.town || ""}
                  onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                  placeholder="Enter town"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nickname">Nickname</Label>
                <Input
                  id="nickname"
                  value={formData.nickname || ""}
                  onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                  placeholder="Enter nickname"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">University Website</Label>
                <Input
                  id="website"
                  value={formData.website || ""}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="Enter university website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamWebsite">Team Website</Label>
                <Input
                  id="teamWebsite"
                  value={formData.teamWebsite || ""}
                  onChange={(e) => setFormData({ ...formData, teamWebsite: e.target.value })}
                  placeholder="Enter team website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.state || ""}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="Enter state"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="package">Package</Label>
                <Input
                  id="package"
                  value={formData.package || ""}
                  onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                  placeholder="Enter package type"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ground">Ground</Label>
                <Input
                  id="ground"
                  value={formData.ground || ""}
                  onChange={(e) => setFormData({ ...formData, ground: e.target.value })}
                  placeholder="Enter ground name"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitAdd}>Add University</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit University</DialogTitle>
              <DialogDescription>
                Update the university details below.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter university name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Phone</Label>
                <Input
                  id="edit-phone"
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-sport">Sport</Label>
                <Input
                  id="edit-sport"
                  value={formData.sport || ""}
                  onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                  placeholder="Enter sport"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-town">Town</Label>
                <Input
                  id="edit-town"
                  value={formData.town || ""}
                  onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                  placeholder="Enter town"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-nickname">Nickname</Label>
                <Input
                  id="edit-nickname"
                  value={formData.nickname || ""}
                  onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                  placeholder="Enter nickname"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-website">University Website</Label>
                <Input
                  id="edit-website"
                  value={formData.website || ""}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="Enter university website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-teamWebsite">Team Website</Label>
                <Input
                  id="edit-teamWebsite"
                  value={formData.teamWebsite || ""}
                  onChange={(e) => setFormData({ ...formData, teamWebsite: e.target.value })}
                  placeholder="Enter team website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-state">State</Label>
                <Input
                  id="edit-state"
                  value={formData.state || ""}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="Enter state"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-package">Package</Label>
                <Input
                  id="edit-package"
                  value={formData.package || ""}
                  onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                  placeholder="Enter package type"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-ground">Ground</Label>
                <Input
                  id="edit-ground"
                  value={formData.ground || ""}
                  onChange={(e) => setFormData({ ...formData, ground: e.target.value })}
                  placeholder="Enter ground name"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitEdit}>Update University</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the university "{selectedUniversity?.name}".
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmDelete}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  );
};

export default Universities;
