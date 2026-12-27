import { MotionConfig } from "motion/react";
import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import PreviewPanel from "../components/PreviewPanel";
import PropertiesPanel from "../components/PropertiesPanel";
import Timeline from "../components/Timeline";
import useDocumentTitle from "../../../shared/hooks/useDocumentTitle";
import "../stylesheets/Editor.css";

const Editor = () => {
  useDocumentTitle("Editor");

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