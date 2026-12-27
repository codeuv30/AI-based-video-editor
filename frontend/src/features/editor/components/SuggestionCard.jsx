import { motion } from "motion/react";

const SuggestionCard = ({ title, range, text, index }) => (
  <motion.article
    className="suggestion"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.25 + index * 0.1 }}
  >
    <div className="suggestion__head"><h3>{title}</h3><span>{range}</span></div>
    <p>{text}</p>
    <div className="suggestion__actions">
      <button className="editor-btn">Preview</button>
      <button className="editor-btn editor-btn--primary">Apply</button>
      <button className="editor-btn editor-btn--muted">Discard</button>
    </div>
  </motion.article>
);

export default SuggestionCard;