import { Redo2, Share, Undo2 } from "lucide-react";
import { Link } from "react-router";
import "../stylesheets/TopBar.css";

const TopBar = () => (
  <header className="topbar">
    <Link to="/" className="topbar__brand"><span className="topbar__mark">F</span>FRAME</Link>
    <span className="topbar__project">Studio_Doc_Interview_04</span>
    <div className="topbar__actions">
      <button className="icon-btn" aria-label="Undo"><Undo2 size={16} /></button>
      <button className="icon-btn" aria-label="Redo"><Redo2 size={16} /></button>
      <span className="topbar__saved">Saved</span>
      <button className="editor-btn editor-btn--primary"><Share size={15} />Export</button>
    </div>
  </header>
);

export default TopBar;