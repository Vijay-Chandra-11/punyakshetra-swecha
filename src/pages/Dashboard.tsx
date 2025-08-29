import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload, Eye, Heart, MessageCircle, Calendar, Map, Camera, Video, FileText, Settings, Plus, User, Mic } from "lucide-react";

// Import API functions and types
import { getMe } from "@/lib/api/auth";
import { getUserContributions } from "@/lib/api/users";
import { UserRead, ContributionRead, ContributionResponse, MediaType } from "@/types/api";

// Import UI components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


// Create an extended type to include media_type
interface UploadItem extends ContributionResponse {
  media_type: MediaType;
}

export default function Dashboard() {
  const [user, setUser] = useState<UserRead | null>(null);
  const [contributions, setContributions] = useState<ContributionRead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const currentUser = await getMe();
        setUser(currentUser);
        if (currentUser && currentUser.id) {
          const userContributions = await getUserContributions(currentUser.id);
          setContributions(userContributions);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch dashboard data. You might need to log in again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusColor = (reviewed: boolean) => {
    return reviewed ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400";
  };

  const getTypeIcon = (type: MediaType) => {
    switch (type) {
      case "image": return Camera;
      case "video": return Video;
      case "text": return FileText;
      case "audio": return Mic;
      default: return Upload;
    }
  };

  // Combine all contributions, add media_type, and sort by date
  const allUploads: UploadItem[] = contributions
    ? [
        ...(contributions.audio_contributions || []).map(c => ({ ...c, media_type: 'audio' as MediaType })),
        ...(contributions.video_contributions || []).map(c => ({ ...c, media_type: 'video' as MediaType })),
        ...(contributions.text_contributions || []).map(c => ({ ...c, media_type: 'text' as MediaType })),
        ...(contributions.image_contributions || []).map(c => ({ ...c, media_type: 'image' as MediaType })),
      ].sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime())
    : [];

  const stats = [
    { label: "Total Uploads", value: contributions?.total_contributions ?? 0, icon: Upload, color: "text-primary" },
    { label: "Audio Duration", value: `${Math.round(contributions?.audio_duration ?? 0)}s`, icon: Mic, color: "text-accent" },
    { label: "Video Duration", value: `${Math.round(contributions?.video_duration ?? 0)}s`, icon: Video, color: "text-secondary" },
    { label: "Images", value: contributions?.contributions_by_media_type?.image ?? 0, icon: Camera, color: "text-primary-glow" },
  ];

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen text-white">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center min-h-screen text-red-400">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-temple">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16 border-2 border-primary/20">
                <AvatarImage src="/avatar-placeholder.jpg" alt={user?.name} />
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                  {user?.name?.substring(0, 2).toUpperCase() || <User />}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold temple-text">Welcome back, {user?.name || 'Contributor'}!</h1>
                <p className="text-muted-foreground">Your temple preservation journey continues</p>
              </div>
            </div>
            <Button variant="divine" size="lg" asChild>
              <Link to="/upload">
                <Plus className="mr-2" size={20} /> New Upload
              </Link>
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-divine transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-3xl font-bold">{stat.value}</p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main Content */}
          <Card className="bg-card/80 backdrop-blur-md border-primary/20 shadow-temple">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">Dashboard</CardTitle>
                  <CardDescription>Manage your temple contributions and explore analytics</CardDescription>
                </div>
                <Button variant="outline" size="icon">
                  <Link to="/Settings">
                    <Settings size={20} />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  {/* <TabsTrigger value="uploads">My Uploads</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="saved">Saved</TabsTrigger> */}
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-4">
                   <Card>
                    <CardHeader><CardTitle className="flex items-center space-x-2"><Calendar className="h-5 w-5" /><span>Recent Activity</span></CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      {allUploads.length > 0 ? allUploads.slice(0, 5).map((upload) => {
                        const TypeIcon = getTypeIcon(upload.media_type)
                        return (
                          <div key={upload.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                            <div className="flex items-center space-x-3">
                              <TypeIcon className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{upload.title}</p>
                                <p className="text-sm text-muted-foreground">{new Date(upload.timestamp!).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(upload.reviewed)}>{upload.reviewed ? "Approved" : "Completed"}</Badge>
                          </div>
                        )
                      }) : <p className="text-muted-foreground text-center py-4">No recent activity found.</p>}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="uploads" className="space-y-4 mt-4">
                  <div className="grid gap-4">
                    {allUploads.length > 0 ? allUploads.map((upload) => {
                      const TypeIcon = getTypeIcon(upload.media_type);
                      return (
                        <Card key={upload.id} className="hover:shadow-divine transition-all">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <TypeIcon className="h-8 w-8 text-primary" />
                                <div>
                                  <h3 className="font-semibold">{upload.title}</h3>
                                  <p className="text-sm text-muted-foreground">Uploaded on {new Date(upload.timestamp!).toLocaleDateString()}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className={getStatusColor(upload.reviewed)}>
                                  {upload.reviewed ? "Approved" : "Pending"}
                                </Badge>
                                <Button variant="outline" size="sm"><Eye className="h-4 w-4" /></Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    }) : <p className="text-muted-foreground text-center py-4">You have not uploaded any content yet.</p>}
                  </div>
                </TabsContent>

                {/* Placeholder for other tabs */}
                <TabsContent value="analytics"><div className="text-center py-12"><h3 className="text-lg font-semibold mb-2">Analytics Coming Soon</h3></div></TabsContent>
                <TabsContent value="saved"><div className="text-center py-12"><h3 className="text-lg font-semibold mb-2">Saved Items Coming Soon</h3></div></TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
