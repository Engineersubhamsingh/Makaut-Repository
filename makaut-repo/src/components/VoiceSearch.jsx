// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaMicrophone } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function SiriVoiceSearch() {
//   const [listening, setListening] = useState(false);
//   const navigate = useNavigate();

//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;

//   const recognition = SpeechRecognition ? new SpeechRecognition() : null;

//   if (recognition) {
//     recognition.lang = "en-IN";
//     recognition.interimResults = false;
//   }

//   function startListening() {
//     if (!recognition) {
//       alert("Voice search not supported in this browser");
//       return;
//     }

//     setListening(true);
//     recognition.start();

//     recognition.onresult = (e) => {
//       const text = e.results[0][0].transcript;
//       setListening(false);
//       navigate(`/browse?search=${encodeURIComponent(text)}`);
//     };

//     recognition.onerror = () => {
//       setListening(false);
//     };
//   }

//   return (
//     <div className="fixed bottom-6 left-6 z-50">
//       {/* Ripple Rings */}
//       <AnimatePresence>
//         {listening && (
//           <>
//             {[1, 2, 3].map((i) => (
//               <motion.div
//                 key={i}
//                 initial={{ scale: 0.6, opacity: 0.7 }}
//                 animate={{ scale: 1.8, opacity: 0 }}
//                 exit={{ opacity: 0 }}
//                 transition={{
//                   duration: 1.5,
//                   repeat: Infinity,
//                   delay: i * 0.3,
//                 }}
//                 className="
//                   absolute inset-0
//                   rounded-full
//                   bg-white/30
//                 "
//               />
//             ))}
//           </>
//         )}
//       </AnimatePresence>

//       {/* Main Circle */}
//       <motion.button
//         onClick={startListening}
//         whileTap={{ scale: 0.9 }}
//         animate={
//           listening
//             ? {
//                 scale: [1, 1.08, 1],
//                 boxShadow: [
//                   "0 0 0px rgba(255,255,255,0.6)",
//                   "0 0 40px rgba(255,255,255,0.9)",
//                   "0 0 0px rgba(255,255,255,0.6)",
//                 ],
//               }
//             : {}
//         }
//         transition={{ repeat: listening ? Infinity : 0, duration: 1.5 }}
//         className="
//           relative
//           w-20 h-20
//           rounded-full
//           bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600
//           flex items-center justify-center
//           shadow-2xl
//           text-white
//           border border-white/30
//           backdrop-blur-xl
//         "
//       >
//         <FaMicrophone size={28} />
//       </motion.button>

//       {/* Listening Text */}
//       <AnimatePresence>
//         {listening && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="
//               mt-3 text-sm
//               text-white/90
//               bg-black/40
//               px-4 py-2
//               rounded-full
//               backdrop-blur
//               text-center
//             "
//           >
//             🎤 Listening…
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaMicrophone } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import { useTranslation } from "react-i18next";
import { useScreenZoom } from "../hooks/useScreenZoom";
import { useFontSize } from "../hooks/useFontSize";

export default function SiriVoiceSearch() {
  const [listening, setListening] = useState(false);
  const [papers, setPapers] = useState([]);
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const { zoomIn, zoomOut, resetZoom } = useScreenZoom();
  const { increaseFontSize, decreaseFontSize, resetFontSize } = useFontSize();

  useEffect(() => {
    const fetchAllPapers = async () => {
      try {
        const data = await api.getPapers();
        setPapers(data || []);
      } catch (error) {
        console.error("Error fetching papers for voice search:", error);
      }
    };
    fetchAllPapers();
  }, []);

  function speak(msg) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(msg);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  }

  function handleVoiceCommand(text) {
    const query = text.toLowerCase().trim();
    console.log("🎙️ Voice Command:", query);

    // 1️⃣ ZOOM & TEXT ADJUSTMENT
    if (query.includes("zoom in") || query.includes("increase zoom") || query.includes("zoom page in")) {
      zoomIn();
      return;
    }
    if (query.includes("zoom out") || query.includes("decrease zoom") || query.includes("zoom page out")) {
      zoomOut();
      return;
    }
    if (query.includes("reset zoom") || query.includes("default zoom") || query.includes("normal zoom")) {
      resetZoom();
      return;
    }
    if (query.includes("increase font size") || query.includes("increase text size") || query.includes("text size increase") || query.includes("font size increase")) {
      increaseFontSize();
      return;
    }
    if (query.includes("decrease font size") || query.includes("decrease text size") || query.includes("text size decrease") || query.includes("font size decrease")) {
      decreaseFontSize();
      return;
    }
    if (query.includes("reset font size") || query.includes("reset text size") || query.includes("normal text size") || query.includes("default text size")) {
      resetFontSize();
      return;
    }

    // 2️⃣ LANGUAGE
    if (query.includes("switch to bengali") || query.includes("change to bengali") || query.includes("bengali")) {
      i18n.changeLanguage("bn");
      localStorage.setItem("lang", "bn");
      return;
    }
    if (query.includes("switch to english") || query.includes("change to english") || query.includes("english")) {
      i18n.changeLanguage("en");
      localStorage.setItem("lang", "en");
      return;
    }

    // 2️⃣ THEME
    if (query.includes("enable dark mode") || query.includes("dark mode")) {
      const isDark = document.documentElement.classList.contains("dark");
      if (!isDark) {
        const themeBtn = document.querySelector('button[aria-label="Toggle Theme"]');
        if (themeBtn) {
          themeBtn.click();
        } else {
          document.documentElement.classList.add("dark");
          localStorage.setItem("theme", "dark");
        }
      }
      return;
    }
    if (query.includes("enable light mode") || query.includes("light mode")) {
      const isDark = document.documentElement.classList.contains("dark");
      if (isDark) {
        const themeBtn = document.querySelector('button[aria-label="Toggle Theme"]');
        if (themeBtn) {
          themeBtn.click();
        } else {
          document.documentElement.classList.remove("dark");
          localStorage.setItem("theme", "light");
        }
      }
      return;
    }

    // 3️⃣ NAVIGATION
    if (query === "go to home" || query === "home" || query.includes("go to home")) {
      navigate("/");
      return;
    }
    if (query === "go to browse" || query === "browse" || query ==="go to browse") {
      navigate("/browse");
      return;
    }
    if (query.includes("open departments") || query === "departments" || query === "department"|| query === "go to departments page") {
      navigate("/departments");
      return;
    }
    if (query.includes("open library") || query === "library"  || query === " go to library") {
      navigate("/library");
      return;
    }
    if (query.includes("open bookmarks") || query === "bookmarks" || query === " go to bookmarks") {
      navigate("/bookmarks");
      return;
    }
    if (query.includes("open about") || query === "about") {
      navigate("/about");
      return;
    }

    // 4️⃣ EXPLICIT SEARCH
    if (query.startsWith("search ")) {
      const term = text.substring(7).trim();
      navigate(`/browse?search=${encodeURIComponent(term)}`);
      return;
    }
    if (query.includes("search for ")) {
      const idx = query.indexOf("search for ");
      const term = text.substring(idx + 11).trim();
      navigate(`/browse?search=${encodeURIComponent(term)}`);
      return;
    }

    // 5️⃣ FUZZY MATCH FOR PAPERS
    const ALIASES = {
      dbms: ["database", "dbms", "database management system", "database management systems"],
      database: ["database", "dbms", "database management system", "database management systems"],
      cn: ["cn", "computer networks", "computer network"],
      os: ["os", "operating system", "operating systems"],
      oops: ["oops", "oop", "object oriented programming", "object-oriented programming"],
      oop: ["oops", "oop", "object oriented programming", "object-oriented programming"],
      dsa: ["dsa", "data structures", "data structure and algorithms"],
      math: ["mathematics", "math", "maths"],
      discrete: ["discrete mathematics", "discrete structure"]
    };

    const yearMatch = query.match(/\b(20\d{2})\b/);
    const yearQuery = yearMatch ? yearMatch[1] : null;

    let cleanQuery = query
      .replace(/\b(download|open|paper|papers|search|find|show|get)\b/g, "")
      .replace(/\b(20\d{2})\b/g, "")
      .trim();

    const queryTokens = cleanQuery.split(/\s+/).filter(Boolean);

    let bestPaper = null;
    let maxScore = 0;

    for (const paper of papers) {
      let score = 0;

      if (yearQuery) {
        if (String(paper.year) === yearQuery) {
          score += 150;
        } else {
          score -= 100;
        }
      }

      const title = (paper.title || "").toLowerCase();
      const code = (paper.subjectCode || "").toLowerCase();
      const dept = (paper.department || "").toLowerCase();
      const subjectName = (paper.subjectName || "").toLowerCase();

      for (const token of queryTokens) {
        if (code === token || code.includes(token)) {
          score += 100;
        }

        const aliases = ALIASES[token] || [token];
        let aliasMatched = false;
        for (const alias of aliases) {
          if (title.includes(alias) || subjectName.includes(alias)) {
            score += 80;
            aliasMatched = true;
            break;
          }
        }

        if (!aliasMatched) {
          if (title.includes(token)) {
            score += 30;
          }
          if (subjectName.includes(token)) {
            score += 40;
          }
          if (dept.includes(token)) {
            score += 50;
          }
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestPaper = paper;
      } else if (score === maxScore && score > 0 && bestPaper) {
        if (parseInt(paper.year || 0) > parseInt(bestPaper.year || 0)) {
          bestPaper = paper;
        }
      }
    }

    if (bestPaper && maxScore > 0) {
      const isDownloadIntent = query.includes("download");
      const paperId = bestPaper._id || bestPaper.id;
      if (isDownloadIntent) {
        navigate(`/paper/${paperId}`, { state: { autoDownload: true } });
      } else {
        navigate(`/paper/${paperId}`);
      }
      return;
    }

    speak("Paper not found.");
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    setListening(true);
    recognition.start();

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setListening(false);
      handleVoiceCommand(text);
    };

    recognition.onerror = () => {
      setListening(false);
    };
  }

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Ripple Effect */}
      <AnimatePresence>
        {listening &&
          [1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.6, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              className="absolute inset-0 rounded-full bg-white/30"
            />
          ))}
      </AnimatePresence>

      {/* Main Mic Button */}
      <motion.button
        onClick={startListening}
        whileTap={{ scale: 0.9 }}
        animate={
          listening
            ? {
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 0px rgba(255,255,255,0.4)",
                  "0 0 40px rgba(255,255,255,0.9)",
                  "0 0 0px rgba(255,255,255,0.4)",
                ],
              }
            : {}
        }
        transition={{ repeat: listening ? Infinity : 0, duration: 1.4 }}
        className="
          relative
          w-20 h-20
          rounded-full
          bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600
          flex items-center justify-center
          shadow-2xl
          text-white
          border border-white/30
          backdrop-blur-xl
        "
      >
        <FaMicrophone size={28} />
      </motion.button>

      {/* Listening Text */}
      <AnimatePresence>
        {listening && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="
              mt-3 text-sm
              text-white/90
              bg-black/40
              px-4 py-2
              rounded-full
              backdrop-blur
              text-center
            "
          >
            🎧 Listening…
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
