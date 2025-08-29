import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MapPin, Calendar, Eye, Heart, MessageCircle, Camera, Video, FileText, Grid, List } from "lucide-react"
import { motion } from "framer-motion"

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [activeFilter, setActiveFilter] = useState("all")

  const mockContent = [
    {
      id: 1,
      title: "Tirumala Venkateswara Temple Architecture",
      temple: "Tirumala Venkateswara Temple",
      location: "Tirupati, Andhra Pradesh",
      type: "image",
      category: "architecture",
      author: "Rajesh Kumar",
      date: "2024-01-15",
      views: 1240,
      likes: 89,
      comments: 23,
      tags: ["dravidian", "gopuram", "ancient"],
      thumbnail: "/temple-thumb-1.jpg"
    },
    {
      id: 2,
      title: "Morning Aarti Ceremony",
      temple: "Golden Temple",
      location: "Amritsar, Punjab",
      type: "video",
      category: "ceremony",
      author: "Priya Singh",
      date: "2024-01-12",
      views: 856,
      likes: 67,
      comments: 15,
      tags: ["aarti", "sikh", "daily-ritual"],
      thumbnail: "/temple-thumb-2.jpg"
    },
    {
      id: 3,
      title: "Legend of Meenakshi Devi",
      temple: "Meenakshi Temple",
      location: "Madurai, Tamil Nadu",
      type: "text",
      category: "legend",
      author: "Dr. Lakshmi Nair",
      date: "2024-01-10",
      views: 2340,
      likes: 156,
      comments: 45,
      tags: ["mythology", "goddess", "tamil"],
      thumbnail: "/temple-thumb-3.jpg"
    },
    {
      id: 4,
      title: "Jagannath Rath Yatra Festival",
      temple: "Jagannath Temple",
      location: "Puri, Odisha",
      type: "image",
      category: "festival",
      author: "Ankit Sharma",
      date: "2024-01-08",
      views: 3210,
      likes: 234,
      comments: 67,
      tags: ["rath-yatra", "festival", "jagannath"],
      thumbnail: "/temple-thumb-4.jpg"
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "image": return Camera
      case "video": return Video
      case "text": return FileText
      default: return Camera
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "image": return "bg-blue-500/20 text-blue-400"
      case "video": return "bg-red-500/20 text-red-400"
      case "text": return "bg-green-500/20 text-green-400"
      default: return "bg-gray-500/20 text-gray-400"
    }
  }

  const filteredContent = mockContent.filter(item => {
    if (activeFilter !== "all" && item.type !== activeFilter) return false
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !item.temple.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.location.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gradient-temple py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold temple-text mb-4">Explore Sacred Heritage</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover temples, traditions, and stories from across the spiritual landscape
            </p>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-card/80 backdrop-blur-md border-primary/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search temples, locations, or content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Filters */}
                <div className="flex space-x-2">
                  <Select value={activeFilter} onValueChange={setActiveFilter}>
                    <SelectTrigger className="w-32">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="image">Images</SelectItem>
                      <SelectItem value="video">Videos</SelectItem>
                      <SelectItem value="text">Stories</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant={viewMode === "grid" ? "divine" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid size={16} />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "divine" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <List size={16} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Popular Categories */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Popular Categories</h2>
            <div className="flex flex-wrap gap-3">
              {[
                "Architecture", "Festivals", "Daily Rituals", "Legends", 
                "Art & Sculpture", "Ceremonies", "History", "Devotional"
              ].map(category => (
                <Badge 
                  key={category} 
                  variant="outline" 
                  className="px-4 py-2 cursor-pointer hover:bg-primary/10 transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Content Grid/List */}
          <div className={`
            ${viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "space-y-4"
            }
          `}>
            {filteredContent.map((item, index) => {
              const TypeIcon = getTypeIcon(item.type)
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className={`
                    group hover:shadow-divine transition-all cursor-pointer bg-card/60 backdrop-blur-sm border-primary/20
                    ${viewMode === "list" ? "flex" : ""}
                  `}>
                    {/* Thumbnail */}
                    <div className={`
                      ${viewMode === "list" ? "w-48 flex-shrink-0" : ""}
                      aspect-video bg-gradient-divine rounded-t-lg relative overflow-hidden
                      ${viewMode === "list" ? "rounded-l-lg rounded-t-none" : ""}
                    `}>
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/50 flex items-center justify-center">
                        <TypeIcon className="h-12 w-12 text-primary-foreground" />
                      </div>
                      <Badge className={`absolute top-2 left-2 ${getTypeColor(item.type)}`}>
                        {item.type}
                      </Badge>
                    </div>

                    <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{item.temple}</p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin size={12} />
                            <span>{item.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar size={12} />
                            <span>{new Date(item.date).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {item.tags.slice(0, 3).map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Eye size={12} />
                              <span>{item.views}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Heart size={12} />
                              <span>{item.likes}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle size={12} />
                              <span>{item.comments}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">by {item.author}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Load More */}
          {filteredContent.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Content
              </Button>
            </div>
          )}

          {/* No Results */}
          {filteredContent.length === 0 && (
            <div className="text-center py-12">
              <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No content found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}