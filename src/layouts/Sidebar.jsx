import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  PiHouse,
  PiCalendar,
  PiCalculator,
  PiFrameCorners,
  PiTag,
  PiTextT,
  PiHourglass,
  PiQrCode,
  PiCoins,
  PiYoutubeLogo,
  PiGear,
  PiGlobe,
  PiCaretDown,
  PiCaretRight
} from "react-icons/pi";
import Ad from "../components/Ad";

const CATEGORIES = [
  {
    category: "EC / Marketing",
    tools: [
      { id: 'gross-profit', title: "粗利計算ツール", url: "/gross-profit-calculator", icon: PiCalculator },
      { id: 'wholesale-price', title: "卸価格計算ツール", url: "/wholesale-price-calculator", icon: PiCoins },
      { id: 'discount', title: "割引計算ツール", url: "/discount-calculator", icon: PiTag },
      { id: 'holiday', title: "休日計算ツール", url: "/holiday-calculator", icon: PiCalendar },
      { id: 'time-span', title: "リードタイム計算ツール", url: "/time-span-calculator", icon: PiHourglass }
    ]
  },
  {
    category: "Developer Utilities",
    tools: [
      { id: 'aspect-ratio', title: "アスペクト比計算ツール", url: "/aspect-ratio-calculator", icon: PiFrameCorners },
      { id: 'qr-code', title: "QRコード生成ツール", url: "/qr-code-generator", icon: PiQrCode },
      { id: 'youtube-embed', title: "YouTube埋め込みジェネレーター", url: "/youtube-embed-generator", icon: PiYoutubeLogo }
    ]
  },
  {
    category: "Design / Text",
    tools: [
      { id: 'character-counter', title: "文字数カウントツール", url: "/character-counter", icon: PiTextT }
    ]
  }
];

const Sidebar = () => {
  const [openCategories, setOpenCategories] = useState({
    "EC / Marketing": true,
    "Developer Utilities": true,
    "Design / Text": true
  });

  const toggleCategory = (catName) => {
    setOpenCategories(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  return (
    <div className="flex flex-col h-full bg-notion-sidebar border-r border-notion-border text-notion-text w-64 select-none font-sans">
      {/* Workspace Header */}
      <Link to="/" className="p-4 flex items-center justify-between hover:bg-notion-hover transition-colors">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 bg-notion-text text-white flex items-center justify-center rounded text-xs font-bold flex-shrink-0">E</div>
          <span className="font-semibold text-sm truncate">EC Tool Crate</span>
        </div>
      </Link>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 flex items-center gap-2.5 cursor-pointer text-sm transition-colors rounded-md mx-2 mb-3 ${
              isActive
                ? 'bg-[#e8f5ef] text-[#0f7b4b] font-semibold'
                : 'hover:bg-notion-hover text-notion-text font-medium'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <PiHouse className={`text-lg flex-shrink-0 ${isActive ? 'text-[#0f7b4b]' : 'text-notion-textLight'}`} />
              <span className="truncate">Home (All Tools)</span>
            </>
          )}
        </NavLink>

        {CATEGORIES.map((cat, idx) => {
          const isOpen = openCategories[cat.category];
          return (
            <div
              key={idx}
              className={idx === 0 ? "pt-2 border-t border-notion-border/70 mx-2" : "mt-4 pt-3 border-t border-notion-border/70 mx-2"}
            >
              <button
                type="button"
                className="w-full px-2 py-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-notion-textLight/80 hover:text-notion-text hover:bg-notion-hover/60 rounded transition-colors cursor-pointer"
                onClick={() => toggleCategory(cat.category)}
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-1.5 truncate">
                  {isOpen ? (
                    <PiCaretDown className="text-[11px] flex-shrink-0 opacity-75" />
                  ) : (
                    <PiCaretRight className="text-[11px] flex-shrink-0 opacity-75" />
                  )}
                  <span className="truncate">{cat.category}</span>
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-notion-border/60 text-notion-textLight leading-none flex-shrink-0">
                  {cat.tools.length}
                </span>
              </button>

              {isOpen && (
                <div className="mt-1 flex flex-col gap-0.5 pl-2">
                  {cat.tools.map(tool => {
                    const ToolIcon = tool.icon;
                    return (
                      <NavLink
                        key={tool.id}
                        to={tool.url}
                        className={({ isActive }) =>
                          `px-2.5 py-1.5 flex items-center gap-2.5 cursor-pointer text-[13.5px] transition-colors rounded-md ${
                            isActive
                              ? 'bg-[#e8f5ef] text-[#0f7b4b] font-semibold'
                              : 'hover:bg-notion-hover text-notion-text/85 hover:text-notion-text'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <ToolIcon
                              className={`text-[17px] flex-shrink-0 ${
                                isActive ? 'text-[#0f7b4b]' : 'text-notion-textLight'
                              }`}
                            />
                            <span className="truncate">{tool.title}</span>
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* サイドバー広告枠 */}
        <div className="px-3 mt-5 mb-2">
          <Ad position="sidebar" />
        </div>
      </div>

      {/* Footer / User info */}
      <div className="p-4 border-t border-notion-border text-xs text-notion-textLight flex justify-between items-center bg-notion-sidebar">
        <Link to="/about" className="hover:underline flex items-center gap-1">
          <PiGlobe /> 当サイトについて
        </Link>
        <Link to="/contact" className="hover:text-notion-text flex items-center gap-1" title="お問い合わせ">
          <PiGear className="text-lg" />
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
