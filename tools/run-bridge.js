// Labspace "Run" button bridge, added to ttyd's terminal page by start-labspace.sh.
//
// The terminal tabs are ttyd on YOUR machine (sbx microVMs can't run inside a
// container), so the Labspace panel can't run commands through its usual
// workspace container. Instead, the panel's Run button posts the command to the
// visible terminal tab, and this listener types it in, exactly as if you had
// pasted it and pressed Enter.
//
// Only accepted from the Labspace panel (http://localhost:3030) that embeds this
// terminal; messages from any other page or origin are ignored.
(function () {
  var PANEL_ORIGINS = ["http://localhost:3030", "http://127.0.0.1:3030"];
  window.addEventListener("message", function (e) {
    if (PANEL_ORIGINS.indexOf(e.origin) === -1 || e.source !== window.parent) return;
    var d = e.data;
    if (!d || d.type !== "labspace-run" || typeof d.command !== "string") return;
    if (!window.term || typeof window.term.input !== "function") return;
    var cmd = d.command.replace(/\r\n/g, "\n").replace(/\n+$/, "");
    if (!cmd) return;
    window.term.input(cmd.replace(/\n/g, "\r") + "\r", true);
    window.term.focus();
  });
})();
