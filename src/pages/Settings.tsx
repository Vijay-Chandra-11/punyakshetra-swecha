import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, ArrowLeft, Save } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { getMe } from "@/lib/api/auth";
import { updateUser } from "@/lib/api/users";
import { UserRead, UserUpdate } from "@/types/api";

export default function SettingsPage() {
  const [user, setUser] = useState<UserRead | null>(null);
  const [formData, setFormData] = useState<UserUpdate>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const currentUser = await getMe();
        setUser(currentUser);
        setFormData({
          name: currentUser.name,
          email: currentUser.email,
          gender: currentUser.gender,
          date_of_birth: currentUser.date_of_birth,
          place: currentUser.place,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load user data.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const handleInputChange = (field: keyof UserUpdate, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateUser(user.id, formData);
      toast.success("Profile updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading Profile...</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-temple py-8">
      <div className="container mx-auto max-w-2xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Button asChild variant="outline" className="mb-4">
            <Link to="/dashboard"><ArrowLeft className="mr-2 h-4 w-4" />Back to Dashboard</Link>
          </Button>
          <Card className="bg-card/80 backdrop-blur-md border-primary/20 shadow-divine">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto border-4 border-primary/20 mb-4">
                <AvatarImage src="/avatar-placeholder.jpg" alt={user?.name} />
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                  {user?.name?.substring(0, 2).toUpperCase() || <User />}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-3xl temple-text">{user?.name}</CardTitle>
              <CardDescription>{user?.email}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={formData.name || ""} onChange={(e) => handleInputChange("name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={formData.email || ""} onChange={(e) => handleInputChange("email", e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Input id="gender" value={formData.gender || ""} onChange={(e) => handleInputChange("gender", e.target.value)} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" value={formData.date_of_birth || ""} onChange={(e) => handleInputChange("date_of_birth", e.target.value)} />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="place">Place</Label>
                <Input id="place" value={formData.place || ""} onChange={(e) => handleInputChange("place", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number (read-only)</Label>
                <Input id="phone" value={user?.phone || ""} readOnly disabled />
              </div>
              <Button onClick={handleSaveChanges} disabled={saving} size="lg" className="w-full">
                <Save className="mr-2 h-4 w-4" />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
