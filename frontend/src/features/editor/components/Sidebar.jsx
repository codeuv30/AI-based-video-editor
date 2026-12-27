  import { useState } from "react";
  import { motion } from "motion/react";
  import { PanelLeftClose, PanelLeftOpen, Sparkles, Film } from "lucide-react";
  import AiPanel from "./AiPanel";
  import MediaPanel from "./MediaPanel";
  import "../stylesheets/Sidebar.css";

  const tabs = [
    { id: "ai", label: "AI", Icon: Sparkles },
    { id: "media", label: "Media", Icon: Film },
  ];

  const Sidebar = () => {
    const [activeTab, setActiveTab] = useState("ai");
    const [minimized, setMinimized] = useState(false);

    const openTab = (id) => {
      setActiveTab(id);
      setMinimized(false);
    };

    return (
      <aside className={`sidebar panel ${minimized ? "sidebar--min" : ""}`}>
        <div className="sidebar__header">
          <div className="sidebar__tabs">
            {tabs.map(({ id, label, Icon }) => (
              <button key={id} aria-pressed={activeTab === id} aria-label={label}
                className="sidebar__tab" onClick={() => openTab(id)}>
                {activeTab === id && <motion.span layoutId="tab-pill" className="sidebar__pill" />}
                <span className="sidebar__tab-label">{minimized ? <Icon size={16} /> : label}</span>
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={() => setMinimized((v) => !v)}
            aria-label={minimized ? "Maximize panel" : "Minimize panel"}>
            {minimized ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>
        {!minimized && (
          <motion.div key={activeTab} className="sidebar__content"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {activeTab === "ai" ? <AiPanel /> : <MediaPanel />}
          </motion.div>
        )}
      </aside>
    );
  };

  export default Sidebar;