import { useState } from "react";
import Links from "../../Data/Links.json";
const CmdFooter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const cmd = input.toLowerCase().trim();
      let response = "";

      switch (cmd) {
        case "help":
          response =
            "AVAILABLE COMMANDS: HELP, CONTACT, CLEAR, GITHUB, LINKEDIN, RESUME";
          break;
        case "contact":
          response = "OPENING MAILER PROTOCOL...";

          window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${Links.mail}&su=Hello Adinath Check your website&body=Wanted to connect with you.&tf=1`;
          break;
        case "github":
          response = "REDIRECTING TO REPOSITORY...";
          window.open(Links.github, "_blank");
          break;
        case "linkedin":
          response = "REDIRECTING TO LINKEDIN...";
          window.open(Links.linkedin, "_blank");
          break;
        case "resume":
          response = "REDIRECTING TO RESUME...";
          window.open(Links.resume, "_blank");
          break;
        case "clear":
          setOutput("");
          setInput("");
          return;
        default:
          response = `COMMAND NOT FOUND: ${cmd}`;
      }

      setOutput(response);
      setInput("");
    }
  };

  return (
    <footer className="bg-black border-t border-green-900/50 py-4 px-6 relative z-10 font-mono text-sm">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col gap-2 text-green-500/60">
          {output && <div className="text-green-400">&gt; {output}</div>}
          <div className="flex items-center gap-2">
            <span className="text-green-500 animate-pulse">➜</span>
            <span className="text-blue-400">~</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="bg-transparent border-none outline-none text-green-400 w-full placeholder-green-800"
              placeholder="type 'help' for commands..."
              spellCheck="false"
            />
          </div>
        </div>
        <div className="text-center mt-4 text-[10px] text-green-900 uppercase tracking-widest">
          System Version 2.0.4 // Memory Integrity Verified
        </div>
      </div>
    </footer>
  );
};
export default CmdFooter;
