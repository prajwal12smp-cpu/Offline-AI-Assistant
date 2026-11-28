import { useEffect, useState } from "react";
import { api, API_BASE_URL } from "@/lib/api";
import { FileText, Download } from "lucide-react";

interface Material {
  title: string;
  path: string;
  category: string;
  size: string;
}

export function TeacherResources() {
  const [materials, setMaterials] = useState<Material[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const all = await api.fetchMaterials();
        const teacher = all.filter((m) => m.category === "teacher_upload");
        setMaterials(teacher);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold mb-4 text-white">Teacher Resources</h2>
      {materials.length === 0 ? (
        <p className="text-muted-foreground">No teacher‑uploaded notes available yet.</p>
      ) : (
        <div className="grid gap-4">
          {materials.map((m) => (
            <div
              key={m.path}
              className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg"
            >
              <FileText className="h-5 w-5 text-muted-foreground" />
              <a
                href={`${API_BASE_URL}/files/${m.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 truncate hover:text-primary transition-colors"
              >
                {m.title}
              </a>
              <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded-md">
                {m.size}
              </span>
              <a
                href={`${API_BASE_URL}/files/${m.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                title="Download"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

