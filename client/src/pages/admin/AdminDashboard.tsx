import { motion } from "framer-motion";
import { Images, Eye, TrendingUp, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { artworks } from "@/data/artworks";

const stats = [
  {
    title: "Total Artworks",
    value: artworks.length.toString(),
    icon: Images,
    change: "+2 this month",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Featured",
    value: artworks.filter((a) => a.featured).length.toString(),
    icon: Heart,
    change: "5 showcased",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    title: "Categories",
    value: "7",
    icon: TrendingUp,
    change: "All active",
    color: "text-accent-foreground",
    bgColor: "bg-accent",
  },
  {
    title: "Gallery Views",
    value: "1.2K",
    icon: Eye,
    change: "+15% this week",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Welcome back, Payal! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's an overview of your art portfolio.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-border/50 shadow-soft hover:shadow-card transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Artworks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="border-border/50 shadow-soft">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {artworks.slice(0, 4).map((artwork) => (
                <div
                  key={artwork.id}
                  className="group relative aspect-square rounded-lg overflow-hidden"
                >
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <span className="text-primary-foreground text-xs font-medium truncate">
                      {artwork.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
