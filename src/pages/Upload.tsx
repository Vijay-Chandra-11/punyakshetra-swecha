import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, Video, Upload, MapPin, X, Plus, Mic, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { getCategories } from "@/lib/api/categories";
import { createRecordWithUpload, createTextRecord } from "@/lib/api/records";
import { getMe } from "@/lib/api/auth";
import { Category, Language, MediaType, ReleaseRights, UserRead, RecordCreate } from "@/types/api";

// The API expects temple name and location to be part of the description.
// This helper function combines them for the API call.
const combineDescription = (description: string, temple: string, location: string): string => {
  let combined = description;
  if (temple) combined += `\n\nTemple: ${temple}`;
  if (location) combined += `\nLocation: ${location}`;
  return combined;
};

export default function UploadPage() {
  const [uploadType, setUploadType] = useState<MediaType>(MediaType.Image);
  const [files, setFiles] = useState<File[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentUser, setCurrentUser] = useState<UserRead | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    temple: "",
    location: "",
    category_id: "",
    language: "telugu" as Language,
    release_rights: "creator" as ReleaseRights,
    textContent: "" // For text/story uploads
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [fetchedCategories, fetchedUser] = await Promise.all([ getCategories(), getMe() ]);
        setCategories(fetchedCategories);
        setCurrentUser(fetchedUser);
      } catch (error) {
        toast.error("Failed to load page data. Please refresh.");
        console.error("Failed to fetch initial data:", error);
      }
    };
    fetchInitialData();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };
  
  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleSubmit = async () => {
    const isTextUpload = uploadType === 'text';
    if (!formData.title || !formData.category_id || (!isTextUpload && files.length === 0) || (isTextUpload && !formData.textContent) || !currentUser) {
      toast.error("Please fill in all required fields and provide content to upload.");
      return;
    }
    
    setLoading(true);
    const toastId = toast.loading(`Submitting your contribution... Please wait.`);

    try {
      if (isTextUpload) {
        const recordData: RecordCreate = {
          title: formData.title,
          description: combineDescription(formData.textContent, formData.temple, formData.location),
          media_type: MediaType.Text,
          category_id: formData.category_id,
          user_id: currentUser.id,
          language: formData.language,
          release_rights: formData.release_rights,
        };
        await createTextRecord(recordData);
      } else {
        const uploadPromises = files.map(file => 
          createRecordWithUpload(file, {
            title: formData.title,
            description: combineDescription(formData.description, formData.temple, formData.location),
            media_type: uploadType,
            category_id: formData.category_id,
            user_id: currentUser.id,
            language: formData.language,
            release_rights: formData.release_rights,
          })
        );
        await Promise.all(uploadPromises);
      }

      toast.success("Contribution submitted successfully! It will be reviewed shortly.", { id: toastId });
      navigate("/dashboard");

    } catch (error) {
      toast.error(error instanceof Error ? error.message : "An unknown error occurred during submission.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const uploadTypes = [
    { id: "image", label: "Images", icon: Camera },
    { id: "video", label: "Videos", icon: Video },
    { id: "audio", label: "Audio", icon: Mic },
  ];

  return (
    <div className="min-h-screen bg-gradient-temple py-8">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold temple-text mb-4">Contribute to the Archive</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Help preserve our sacred heritage by sharing your content.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card/80 backdrop-blur-md border-primary/20 shadow-divine">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2"><Upload className="h-6 w-6" /><span>New Contribution</span></CardTitle>
                <CardDescription>Share your temple-related content with our community.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={uploadType} onValueChange={(value) => { setUploadType(value as MediaType); setFiles([]); }}>
                  <TabsList className="grid w-full grid-cols-4 mb-6">
                    {uploadTypes.map(type => (
                      <TabsTrigger key={type.id} value={type.id} className="flex items-center space-x-2">
                        <type.icon size={16} /><span>{type.label}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  
                  <TabsContent value={uploadType} className="space-y-6">
                    {uploadType === 'text' ? (
                        <div className="space-y-2">
                            <Label htmlFor="textContent">Your Story / Text *</Label>
                            <Textarea id="textContent" placeholder="Write about the history, legends, or your personal experiences..." rows={10} value={formData.textContent} onChange={(e) => handleInputChange('textContent', e.target.value)} />
                        </div>
                    ) : (
                      <div className="space-y-4">
                        <Label>Upload Files *</Label>
                        <div className="border-2 border-dashed border-primary/20 rounded-lg p-6 text-center hover:border-primary/40 transition-colors">
                          <input type="file" multiple onChange={handleFileChange} className="hidden" id="file-upload" accept={uploadType === 'image' ? 'image/*' : uploadType === 'video' ? 'video/*' : 'audio/*'} />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                            <p className="text-lg font-medium">Click to upload {uploadType}s</p>
                          </label>
                        </div>
                        {files.length > 0 && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {files.map((file, index) => (
                              <div key={index} className="relative group">
                                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center text-sm p-2 overflow-hidden text-center">{file.name}</div>
                                <Button variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeFile(index)}><X size={12} /></Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input id="title" placeholder="A descriptive title for your contribution" value={formData.title} onChange={(e) => handleInputChange('title', e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="temple">Temple Name</Label>
                        <Input id="temple" placeholder="e.g., Tirumala Temple" value={formData.temple} onChange={(e) => handleInputChange('temple', e.target.value)} />
                      </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                           <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                           <Input id="location" placeholder="City, State" className="pl-10" value={formData.location} onChange={(e) => handleInputChange('location', e.target.value)} />
                        </div>
                     </div>
                    {uploadType !== 'text' && (
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Share any additional details..." rows={4} value={formData.description} onChange={(e) => handleInputChange('description', e.target.value)} />
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select value={formData.category_id} onValueChange={(value) => handleInputChange('category_id', value)}>
                              <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                              <SelectContent>
                                  {categories.map(cat => <SelectItem key={cat.id} value={cat.id!}>{cat.title}</SelectItem>)}
                              </SelectContent>
                          </Select>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select value={formData.language} onValueChange={(value) => handleInputChange('language', value as Language)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                {(Object.values(Language) as Language[]).map(lang => <SelectItem key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</SelectItem>)}
                              </SelectContent>
                          </Select>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="release_rights">Release Rights</Label>
                          <Select value={formData.release_rights} onValueChange={(value) => handleInputChange('release_rights', value as ReleaseRights)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="creator">I am the creator</SelectItem>
                                <SelectItem value="family_or_friend">From family/friend</SelectItem>
                              </SelectContent>
                          </Select>
                      </div>
                    </div>
                    <div className="flex space-x-4 pt-4">
                      <Button variant="divine" size="lg" onClick={handleSubmit} disabled={loading} className="flex-2">
                        {loading ? `Submitting...` : `Submit Contribution`}
                      </Button>
                      {/* <Button variant="outline" size="lg" disabled={loading}>Save Draft</Button> */}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
