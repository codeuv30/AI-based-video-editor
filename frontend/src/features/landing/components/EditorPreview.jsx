import { CirclePlay, MoveRight, Play } from "lucide-react";
import { motion } from "motion/react";

const decisions = [
  {
    icon: "✓",
    title: "7 dead-air pauses trimmed",
    detail: "Reduced 14:28 raw cut to 04:18.",
  },
  {
    icon: "◎",
    title: "Cinematic LUT & -14 LUFS",
    detail: "Balanced skin tones and vocal clarity.",
  },
];

const EditorPreview = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1 },
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="editor-preview"
    >
      <div className="left">
        {/* Smart Editing Badge */}
        <motion.div
          className="smart-editing-rounded-box"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.span
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <Play size="1.25rem" strokeWidth={4} />
          </motion.span>
          <h1>Smart Editing</h1>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="editor-preview-heading"
          initial={{ opacity: 0, y: 35, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: 0.35,
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h1>
            Turn raw footage into a <br />
            timeline you <span>actually</span> <br />
            control.
          </h1>
        </motion.div>

        {/* Description */}
        <motion.div
          className="editor-preview-paragraph"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.55,
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <p>
            Upload unedited camera rolls. FRAME inspects every <br />
            scene, removes dead air, drafts an editing plan for your <br />
            approval, and delivers a frame-accurate multicrack <br />
            timeline ready for manual refinement. <br />
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="editing-preview-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.75,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.a
            href="#start"
            className="editing-preview-button-1"
            whileHover={{
              y: -5,
              scale: 1.035,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Create Free Account</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <MoveRight size={20} />
            </motion.span>
          </motion.a>

          <motion.a
            href="#workflow"
            className="editing-preview-button-2"
            whileHover={{
              y: -5,
              scale: 1.035,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.span
              className="editing-preview-button-2-play"
              aria-hidden="true"
              whileHover={{ scale: 1.15, rotate: 8 }}
            >
              <CirclePlay color="#a9eac1" />
            </motion.span>
            <span>See How It Works</span>
          </motion.a>
        </motion.div>
      </div>

      <div className="right">
        <img src="/public/images/EditorPreview.webp" alt="" />
      </div>
    </motion.div>
  );
};

export default EditorPreview;
