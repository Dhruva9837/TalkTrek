import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  FileText, 
  Video, 
  CreditCard, 
  Download, 
  Eye, 
  Filter,
  MoreVertical,
  ChevronRight,
  Bookmark,
  BookOpen
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const categories = [
  { id: "all", label: "All Resources", icon: null },
  { id: "Grammar", label: "Grammar", icon: <FileText className="w-4 h-4" /> },
  { id: "Vocabulary", label: "Vocabulary", icon: <CreditCard className="w-4 h-4" /> },
  { id: "PDF", label: "PDF Notes", icon: <BookOpen className="w-4 h-4" /> },
  { id: "Video", label: "Video Lessons", icon: <Video className="w-4 h-4" /> },
];

export default function Library() {
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  const supabase = createClient();

  useEffect(() => {
    async function fetchResources() {
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) setResources(data);
      setLoading(false);
    }
    fetchResources();
  }, []);

  const filteredResources = resources.filter(res => {
    const matchesCategory = activeCategory === "all" || res.category === activeCategory;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-display font-black mb-2">Resource Library</h1>
          <p className="text-foreground/60">Download notes, watch extra videos, and study flashcards.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input 
              type="text" 
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-zinc-950 border-2 border-border focus:border-brand-500 rounded-2xl outline-hidden transition-all shadow-sm"
            />
          </div>
          <button className="p-3 bg-white dark:bg-zinc-950 border-2 border-border rounded-2xl hover:border-brand-500 transition-colors shadow-sm">
            <Filter className="w-6 h-6 text-foreground/60" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${
              activeCategory === cat.id 
                ? "bg-brand-600 text-white shadow-lg shadow-brand-500/25" 
                : "bg-white dark:bg-zinc-950 border-2 border-border text-foreground/60 hover:border-brand-200"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Resource Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredResources.map((res, i) => (
          <motion.div
            key={res.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white dark:bg-zinc-950 rounded-[2.5rem] border border-border overflow-hidden hover:shadow-2xl hover:shadow-brand-500/10 transition-all flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              {res.thumbnail_url ? (
                <img 
                  src={res.thumbnail_url} 
                  alt={res.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-600/20">
                   <BookOpen className="w-12 h-12" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-brand-600 shadow-sm">
                  {res.language_code}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white shadow-sm">
                  {res.level}
                </span>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-brand-600">
                  {res.category === "PDF" && <FileText className="w-4 h-4" />}
                  {res.category === "Video" && <Video className="w-4 h-4" />}
                  {res.category === "Vocabulary" && <CreditCard className="w-4 h-4" />}
                </div>
                <span className="text-xs font-black uppercase tracking-tighter text-foreground/40">{res.category}</span>
              </div>
              
              <h3 className="text-xl font-bold mb-4 group-hover:text-brand-600 transition-colors leading-tight line-clamp-1">{res.title}</h3>
              <p className="text-sm text-foreground/60 line-clamp-2 mb-6">{res.description}</p>

              <div className="mt-auto grid grid-cols-2 gap-3">
                <a 
                  href={res.file_url}
                  target="_blank"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 font-bold text-sm hover:bg-brand-100 hover:text-brand-600 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </a>
                <a 
                  href={res.file_url}
                  download
                  className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-600 text-white font-bold text-sm hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <div className="text-center py-32 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] border-2 border-dashed border-border">
          <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-foreground/20" />
          </div>
          <h3 className="text-2xl font-bold mb-2">No resources found</h3>
          <p className="text-foreground/40 max-w-sm mx-auto">Try adjusting your search or category filters to find what you're looking for.</p>
        </div>
      )}

      {/* Pagination Placeholder */}
      <div className="flex items-center justify-center gap-2 mt-12">
        <button className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-foreground/40 cursor-not-allowed">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <button className="w-10 h-10 rounded-xl bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/20">1</button>
        <button className="w-10 h-10 rounded-xl border border-border font-bold text-sm hover:bg-zinc-100 transition-colors">2</button>
        <button className="w-10 h-10 rounded-xl border border-border font-bold text-sm hover:bg-zinc-100 transition-colors">3</button>
        <button className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-zinc-100 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
