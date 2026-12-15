export const siteCss = `
body{background:radial-gradient(ellipse at 80% -10%,#2a0a3a 0,transparent 55%),radial-gradient(ellipse at 0 0,#06303a 0,transparent 50%),var(--bg);background-repeat:no-repeat}
h1{font-size:clamp(2rem,7vw,3.4rem);margin:.2em 0 .3em;letter-spacing:.06em;text-transform:uppercase;color:var(--fg);text-shadow:0 0 12px var(--accent),2px 0 0 #ff2bd6aa}
h2{font-size:1.2rem;margin-top:2.2rem;color:var(--accent);font-family:var(--font-heading);letter-spacing:.04em}
.lede{font-size:1.15rem;font-family:var(--font-heading);max-width:38rem;border-left:3px solid #ff2bd6;padding-left:1rem}
.wip{display:inline-block;border:1px solid #ff2bd6;color:#ff2bd6;box-shadow:0 0 8px #ff2bd655;border-radius:2px;padding:.1rem .7rem;font-family:var(--font-heading);font-size:.85rem;text-transform:uppercase;letter-spacing:.08em}
figure{margin:1.5rem 0}
figure img{display:block;width:100%;height:auto;border-radius:2px;border:1px solid #19e6ff55}
figcaption{color:var(--muted);font-size:.9rem;margin-top:.4rem}
.posts{list-style:none;padding:0}
.posts li{margin:1.4rem 0}
.posts time,.meta{color:var(--muted);font-size:.9rem;font-family:var(--font-heading)}
.posts a{font-family:var(--font-heading);font-size:1.15rem}
.cover{width:100%;height:auto;border-radius:2px}
.post-body{max-width:40rem}
.points{list-style:none;padding:0;margin:1rem 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem}
.points li{border:1px solid #19e6ff66;border-left:4px solid #ff2bd6;padding:.55rem .85rem;border-radius:2px;background:rgba(25,230,255,.05);font-family:var(--font-heading)}
`;
