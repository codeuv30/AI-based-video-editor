import { ArrowUp } from "lucide-react";

const AiPanel = () => (
  <>
    <div className="sidebar__body">
      <p className="chat-bubble">AI editing isn't connected yet.</p>
    </div>
    <div className="chat-input">
      <input type="text" placeholder="Ask AI to edit..." aria-label="Ask AI to edit" disabled />
      <button className="editor-btn editor-btn--primary" aria-label="Send" disabled>
        <ArrowUp size={15} />
      </button>
    </div>
  </>
);

export default AiPanel;