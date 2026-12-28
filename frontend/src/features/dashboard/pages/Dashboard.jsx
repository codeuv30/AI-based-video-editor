import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Plus, Search } from "lucide-react";
import useProject from "../hooks/useProject";
import useAuth from "../../auth/hooks/useAuth";
import UserModal from "../../../shared/components/UserModal";
import useDocumentTitle from "../../../shared/hooks/useDocumentTitle";
import ProjectCard from "../components/ProjectCard";
import NewProjectModal from "../components/NewProjectModal";

const time = (p) => new Date(p.updatedAt || p.createdAt || 0).getTime();
const name = (p) => p.name || "Untitled project";

const Dashboard = ({ view = "dashboard" }) => {
  useDocumentTitle("Dashboard");
  const user = useSelector((state) => state.auth.user);
  const { logout, loading } = useAuth();
  const { getAllProjects, createProject, deleteProject } = useProject();
  const projects = useSelector((state) => state.project.projects) ?? [];
  const [status, setStatus] = useState("loading");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("edited");
  const [creating, setCreating] = useState(false);

  const load = () =>
    getAllProjects()
      .then((data) => setStatus(data ? "ready" : "error"))
      .catch(() => setStatus("error"));

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    const data = await deleteProject(id);
    if (data) await load();
  };

  const recent = [...projects].sort((a, b) => time(b) - time(a)).slice(0, 4);
  const all = projects
    .filter((p) => name(p).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort === "name" ? name(a).localeCompare(name(b)) : time(b) - time(a)));

  const grid = (list) => (
    <div className="dash__grid">
      {list.map((p) => (
        <ProjectCard key={p._id} project={p} onDelete={handleDelete} />
      ))}
    </div>
  );

  return (
    <>
      <div className="dash__content">
        <header className="dash__header">
          <div>
            <h1>Welcome back, {user?.username}</h1>
            <p>Pick up where you left off or start a new video project.</p>
          </div>
          <div className="dash__actions">
            <button type="button" className="btn btn--primary" onClick={() => setCreating(true)}>
              <Plus size={16} aria-hidden="true" /> Create new project
            </button>
            <UserModal user={user} onLogout={logout} loading={loading} />
          </div>
        </header>

        {status === "loading" && <p role="status">Loading your projects…</p>}

        {status === "error" && (
          <div className="dash__empty" role="alert">
            <h2>Couldn’t load your projects</h2>
            <p>Check your connection and that the server is running.</p>
            <button type="button" className="btn btn--primary" onClick={() => { setStatus("loading"); load(); }}>
              Try again
            </button>
          </div>
        )}

        {status === "ready" && projects.length === 0 && (
          <div className="dash__empty">
            <h2>No projects yet</h2>
            <p>Create a project to upload footage, arrange your timeline and edit with AI.</p>
            <button type="button" className="btn btn--primary" onClick={() => setCreating(true)}>
              <Plus size={16} aria-hidden="true" /> Create your first project
            </button>
          </div>
        )}

        {status === "ready" && projects.length > 0 && (
          <>
            {view !== "all" && (
              <section>
                <h2>Recent projects</h2>
                {grid(recent)}
              </section>
            )}
            {view !== "recent" && (
              <section>
                <div className="dash__toolbar">
                  <h2>All projects <span>{projects.length}</span></h2>
                  <label className="dash__search">
                    <Search size={15} aria-hidden="true" />
                    <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} />
                  </label>
                  <select aria-label="Sort projects" value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="edited">Last edited</option>
                    <option value="name">Name</option>
                  </select>
                </div>
                {all.length ? grid(all) : <p>No projects match “{query}”.</p>}
              </section>
            )}
          </>
        )}
      </div>

      {creating && <NewProjectModal onCreate={createProject} onClose={() => setCreating(false)} />}
    </>
  );
};


export default Dashboard;