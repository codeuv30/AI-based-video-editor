import { ArrowUp } from "lucide-react";
import SuggestionCard from "./SuggestionCard";
import { suggestions } from "../data/mockData";

const AiPanel = () => (
  <>
    <div className="sidebar__body">
      <p className="chat-bubble">Cut the two retakes in Interview.mov and add synced captions.</p>
      {suggestions.map((item, index) => <SuggestionCard key={item.id} index={index} {...item} />)}
    </div>
    <div className="chat-input">
      <input type="text" placeholder="Ask AI to edit..." aria-label="Ask AI to edit" />
      <button className="editor-btn editor-btn--primary" aria-label="Send"><ArrowUp size={15} /></button>
    </div>
  </>
);

export default AiPanel;