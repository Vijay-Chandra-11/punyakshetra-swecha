import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Calendar, Tag, MapPin, Globe, BookUser } from "lucide-react";
import { getRecordById } from "@/lib/api/records";
import { RecordRead } from "@/types/api";

export default function RecordDetail() {
  const { recordId } = useParams<{ recordId: string }>();
  const [record, setRecord] = useState<RecordRead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecord = async () => {
      if (!recordId) {
        setError("Record ID is missing.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const data = await getRecordById(recordId);
        setRecord(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch record details.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecord();
  }, [recordId]);

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading details...</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-red-500">{error}</div>;
  if (!record) return <div className="flex items-center justify-center min-h-screen">Record not found.</div>;

  const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value?: string | number | null }) => (
    value ? <div className="flex items-start space-x-3">
      <Icon className="h-5 w-5 text-muted-foreground mt-1" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div> : null
  );

  return (
    <div className="min-h-screen bg-gradient-temple p-4 sm:p-8">
      <div className="container mx-auto max-w-4xl">
        <Button asChild variant="outline" className="mb-4">
            <Link to="/dashboard"><ArrowLeft className="mr-2 h-4 w-4" />Back to Dashboard</Link>
        </Button>
        <Card className="bg-card/80 backdrop-blur-md border-primary/20 shadow-divine">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <Badge variant={record.status === 'approved' ? 'default' : 'secondary'}>{record.status}</Badge>
                <CardTitle className="text-3xl temple-text mt-2">{record.title}</CardTitle>
              </div>
              <Badge variant="outline" className="capitalize">{record.media_type}</Badge>
            </div>
          </CardHeader>
          <CardContent>
             {record.file_url && (
                <div className="mb-6">
                    {record.media_type === 'image' && <img src={record.file_url} alt={record.title} className="rounded-lg w-full" />}
                    {record.media_type === 'video' && <video src={record.file_url} controls className="rounded-lg w-full" />}
                    {record.media_type === 'audio' && <audio src={record.file_url} controls className="w-full" />}
                </div>
            )}
            <p className="text-muted-foreground whitespace-pre-wrap mb-6">{record.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <DetailItem icon={User} label="Contributor" value={record.user_id} />
                <DetailItem icon={Calendar} label="Uploaded On" value={new Date(record.created_at).toLocaleDateString()} />
                <DetailItem icon={Tag} label="Category" value={record.category_id} />
                {record.location && <DetailItem icon={MapPin} label="Location" value={`${record.location.latitude}, ${record.location.longitude}`} />}
                <DetailItem icon={Globe} label="Language" value={record.language} />
                <DetailItem icon={BookUser} label="Release Rights" value={record.release_rights} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
