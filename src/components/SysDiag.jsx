import { useState, useEffect } from "react";
import { Activity, Wifi, X } from "lucide-react";
import CmdFooter from "./CmdFooter";
const SystemDiagnostics = () => {
  const [stats, setStats] = useState({ ram: 0, cpu: 0, net: "OFFLINE" });
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        ram: Math.floor(Math.random() * 30 + 40),
        cpu: Math.floor(Math.random() * 20 + 10),
        net: Math.random() > 0.1 ? "ONLINE" : "PINGING...",
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed bottom-8 left-8 z-50 transition-all duration-500 ${
        isOpen ? "translate-y-0" : "translate-y-[120%]"
      }`}
    >
      <div className="bg-black/90 border border-green-500/50 p-2 w-80 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
        <div className="flex justify-between items-center mb-4 border-b border-green-500/30 pb-2">
          <span className="text-xs font-bold text-green-500 flex items-center gap-2">
            <Activity size={12} className="animate-pulse" /> SYSTEM_DIAGNOSTICS
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-green-500 hover:text-white"
          >
            <X size={12} className="pixel-icon" />
          </button>
        </div>
        <div className="space-y-3 font-mono text-xs text-green-400/80">
          <CmdFooter />

          <div className="flex justify-between pt-2 border-t border-green-500/20">
            <span className="flex items-center gap-2">
              <Wifi size={10} /> NET_STATUS
            </span>
            <span
              className={
                stats.net === "ONLINE"
                  ? "text-green-400"
                  : "text-yellow-400 animate-pulse"
              }
            >
              {stats.net}
            </span>
          </div>
        </div>
      </div>
      {/* Reopen Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-0 left-0 bg-black border border-green-500 p-2 text-green-500 hover:bg-green-500 hover:text-black transition-colors"
        >
          <Activity size={16} />
        </button>
      )}
    </div>
  );
};
export default SystemDiagnostics;
