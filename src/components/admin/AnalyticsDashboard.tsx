import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  BarChart3, 
  Share2, 
  MessageCircle, 
  Twitter, 
  Linkedin, 
  Facebook,
  RefreshCw,
  Trash2,
  TrendingUp,
  MousePointerClick
} from "lucide-react";
import { motion } from "framer-motion";
import { getStoredEvents, clearStoredEvents } from "@/lib/analytics";

interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  timestamp: string;
}

const AnalyticsDashboard = () => {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setEvents(getStoredEvents());
  }, [refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleClear = () => {
    clearStoredEvents();
    setEvents([]);
  };

  // Calculate statistics
  const socialShareStats = events.filter((e) => e.category === "social_share");
  const whatsappStats = events.filter((e) => e.category === "whatsapp");

  const platformCounts = socialShareStats.reduce((acc, event) => {
    acc[event.action] = (acc[event.action] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const whatsappSourceCounts = whatsappStats.reduce((acc, event) => {
    acc[event.label || "unknown"] = (acc[event.label || "unknown"] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalShares = socialShareStats.length;
  const totalWhatsappClicks = whatsappStats.length;

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "twitter":
        return <Twitter className="w-4 h-4" />;
      case "linkedin":
        return <Linkedin className="w-4 h-4" />;
      case "facebook":
        return <Facebook className="w-4 h-4" />;
      case "whatsapp":
        return <MessageCircle className="w-4 h-4" />;
      default:
        return <Share2 className="w-4 h-4" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "twitter":
        return "bg-sky-500/10 text-sky-500";
      case "linkedin":
        return "bg-blue-600/10 text-blue-600";
      case "facebook":
        return "bg-blue-500/10 text-blue-500";
      case "whatsapp":
        return "bg-green-500/10 text-green-500";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Social & WhatsApp Analytics</h3>
          <p className="text-sm text-muted-foreground">Track social shares and WhatsApp interactions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear} className="text-destructive">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Data
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Shares</p>
                  <p className="text-3xl font-bold">{totalShares}</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10">
                  <Share2 className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp Clicks</p>
                  <p className="text-3xl font-bold">{totalWhatsappClicks}</p>
                </div>
                <div className="p-3 rounded-xl bg-green-500/10">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Top Platform</p>
                  <p className="text-xl font-bold capitalize">
                    {Object.entries(platformCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-accent/10">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Events</p>
                  <p className="text-3xl font-bold">{events.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10">
                  <MousePointerClick className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Platform Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Shares by Platform
            </CardTitle>
            <CardDescription>Breakdown of social shares by platform</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(platformCounts).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(platformCounts)
                  .sort((a, b) => b[1] - a[1])
                  .map(([platform, count]) => (
                    <div key={platform} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getPlatformColor(platform)}`}>
                          {getPlatformIcon(platform)}
                        </div>
                        <span className="font-medium capitalize">{platform}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(count / totalShares) * 100}%` }}
                          />
                        </div>
                        <Badge variant="secondary">{count}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No social shares recorded yet</p>
            )}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-green-500" />
              WhatsApp Clicks by Source
            </CardTitle>
            <CardDescription>Where users clicked the WhatsApp button</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(whatsappSourceCounts).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(whatsappSourceCounts)
                  .sort((a, b) => b[1] - a[1])
                  .map(([source, count]) => (
                    <div key={source} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/10">
                          <MessageCircle className="w-4 h-4 text-green-500" />
                        </div>
                        <span className="font-medium capitalize">{source.replace("_", " ")}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${(count / totalWhatsappClicks) * 100}%` }}
                          />
                        </div>
                        <Badge variant="secondary">{count}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No WhatsApp clicks recorded yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Events Table */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>Recent Events</CardTitle>
          <CardDescription>Last 20 tracked interactions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Label</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events
                .slice(-20)
                .reverse()
                .map((event, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded ${getPlatformColor(event.action)}`}>
                          {getPlatformIcon(event.action)}
                        </div>
                        <span className="font-medium">{event.event}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{event.category}</Badge>
                    </TableCell>
                    <TableCell className="capitalize">{event.action}</TableCell>
                    <TableCell className="text-muted-foreground max-w-[200px] truncate">
                      {event.label || "-"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(event.timestamp).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
          {events.length === 0 && (
            <p className="text-muted-foreground text-center py-8">No events recorded yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
