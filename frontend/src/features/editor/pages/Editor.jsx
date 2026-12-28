import { MotionConfig } from "motion/react";
import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import PreviewPanel from "../components/PreviewPanel";
import PropertiesPanel from "../components/PropertiesPanel";
import Timeline from "../components/Timeline";
import useDocumentTitle from "../../../shared/hooks/useDocumentTitle";
import "../stylesheets/Editor.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useProject from "../../dashboard/hooks/useProject";
import NotFound from "../../../shared/components/NotFound";
import { useSelector } from "react-redux";

const Editor = () => {
  useDocumentTitle("Editor");
  const { getProjectById } = useProject();
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      setProject(await getProjectById(projectId));

      setLoading(false);
    };

    fetchData();
  }, [projectId]);

  if (loading) {
    return (
      <>
        <div className="route-loading" role="status">
          Loading…
        </div>
      </>
    );
  }

  if (!projectId || !project) {
    return <NotFound />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="editor" data-lenis-prevent>
        <TopBar />
        <main className="editor__workspace">
          <Sidebar />
          <PreviewPanel />
          <PropertiesPanel />
        </main>
        <Timeline />
      </div>
    </MotionConfig>
  );
};

export default Editor;
