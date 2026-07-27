import Image from "next/image";import ContactForm from "./ContactForm";import ThemeToggle from "./ThemeToggle";import ParticleNetwork from "./ParticleNetwork";import {Github,Linkedin,MapPin,Mail,Server,Cloud,Box,GitBranch,Terminal as TerminalIcon,Wrench,ExternalLink} from "lucide-react";
const modules=[
["Infrastructure & Cloud",Cloud,["AWS","EC2 / VPC / S3","Cloud Monitoring"],["RUNNING","RUNNING","LEARNING"]],
["Operating Systems",Server,["Linux (Ubuntu / RHEL)","System Administration","User & Permissions"],["HEALTHY","HEALTHY","HEALTHY"]],
["Containers & Orchestration",Box,["Docker","Docker Compose","Container Registries"],["RUNNING","RUNNING","LEARNING"]],
["CI/CD & Automation",GitBranch,["Git & GitHub","GitHub Actions","CI/CD Fundamentals"],["HEALTHY","RUNNING","RUNNING"]],
["Scripting & Networking",TerminalIcon,["Bash Scripting","Networking (DNS/TCP/IP)","Troubleshooting"],["HEALTHY","HEALTHY","HEALTHY"]],
["Hosting & Web Servers",Wrench,["Apache / Nginx","SSL / Let's Encrypt","Virtualmin / Hosting"],["HEALTHY","HEALTHY","RUNNING"]]
];
const projects=[
["LINUX_SERVER_SETUP","Production-style Ubuntu server configuration with web hosting, SSL, virtual hosts and access management.","Linux • Apache • SSL"],
["BACKUP_AUTOMATION","Automated MySQL and website backups using Bash, compression, scheduling and encryption.","Bash • MySQL • GPG"],
["DOCKER_ENVIRONMENT","Containerized application environments for repeatable development and deployment workflows.","Docker • Compose • Linux"],
["HIPAA_SECURITY_DEMO","Practical infrastructure security demo with audit logging, backup, MFA and encryption concepts.","Auditd • Security • Linux"]
];
export default function Home(){return <main>
<header className="nav wrap"><a href="#home" className="brand"><b>›_</b> GAURAV@SHARMA:<i>~$</i></a><nav><a href="#about">~/ABOUT</a><a href="#skills">~/SKILLS</a><a href="#experience">~/EXPERIENCE</a><a href="#projects">~/PROJECTS</a><a href="#contact">~/CONTACT</a></nav><div className="navActions"><ThemeToggle/><a href="#contact" className="outline">[ HIRE_ME ]</a></div></header>

<section id="home" className="hero wrap">
<ParticleNetwork/>

<div className="heroContent">
<p className="availability">● AVAILABLE_FOR_DEVOPS_OPPORTUNITIES</p>

<h1>Gaurav<br/>Sharma<span>.</span></h1>

<h2>Architecting reliable systems. <em>Automating the chaos.</em></h2>

<p className="intro">
System Administrator on a DevOps journey — turning infrastructure into observable, reliable systems with Linux, cloud, containers, automation, and a lot of Bash.
</p>

<div className="buttons">
<a href="#contact" className="primary">[ DEPLOY_CONTACT_MODULE ] ↗</a>
<a href="#experience" className="outline">$ CAT EXPERIENCE.LOG</a>
</div>

<div className="socialrow">
<a href="https://www.linkedin.com/in/gaurav-sharma-003645242/"><Linkedin/> LINKEDIN</a>
<a href="YOUR_GITHUB_URL"><Github/> GITHUB</a>
<span><MapPin/> INDIA</span>
</div>

<div className="whoami">
<Image src="/gaurav-profile.png" alt="Gaurav Sharma" width={82} height={82}/>
<div>
<small>WHOAMI</small>
<strong>Gaurav Sharma</strong>
<b>sys_admin@kbizsoft</b>
</div>
<span>ONLINE</span>
</div>

<div className="terminalbar">
<i></i><i></i><i></i>
<small>BASH — GAURAV@PROD-01 — 80×24</small>
</div>

<div className="terminal">
<p><b>$</b> systemctl status gaurav-sharma.service</p>
<p><b>●</b> gaurav-sharma.service — System Administrator</p>
<p>Loaded: loaded (/etc/systemd/system/gaurav.service; enabled)</p>
<p>Active: <b>active (running)</b> since Mar 20 2024; uptime &gt; 2 years 4 months</p>
<p>Role: System Administrator @ Kbizsoft Solutions Pvt. Ltd.</p>
<p className="stack">Stack: aws · linux · docker · bash · ci/cd · networking</p>
<br/>
<p><b>$</b> <span className="cursor">▋</span></p>
</div>

<div className="metrics">
<div><small>UPTIME</small><strong>99.9%</strong></div>
<div><small>DEPLOYS</small><strong>500+</strong></div>
<div><small>COFFEE/DAY</small><strong>∞</strong></div>
</div>

</div>
</section>

<section id="about" className="section wrap"><div className="sectionTitle"><small>01 //</small><h3>About.log</h3></div><p className="command">$ CAT /HOME/GAURAV/ABOUT.TXT</p>
<div className="aboutLayout"><div className="livePhoto"><div className="feed">● LIVE_FEED <span>CAM_01</span></div><Image src="/gaurav-profile.png" alt="Gaurav Sharma" fill sizes="(max-width: 760px) 100vw, 40vw"/><div className="scanlines"></div><div className="photoMeta">[NAME] GAURAV_SHARMA<br/>[ROLE] SYSTEM_ADMINISTRATOR<br/>[STATUS] LEARNING::DEVOPS_LVL_MID</div></div>
<div className="aboutRight"><div className="aboutbox"><p><strong>I'm Gaurav Sharma</strong> — a <em>System Administrator</em> by title, but a DevOps engineer by ambition. Since <em>March 20, 2024</em>, I've been part of Kbizsoft Solutions Pvt. Ltd., keeping servers up, users supported, and infrastructure moving.</p><p>My comfort zone is a Linux shell. I like troubleshooting systems safely, writing Bash scripts, and figuring out why “it works on my machine” isn't good enough. Currently levelling up in AWS, Docker, and CI/CD — one YAML file at a time.</p></div><div className="twocards"><article><small>CURRENTLY</small><h4>System Admin</h4><p>Kbizsoft Solutions Pvt. Ltd.</p></article><article><small>FOCUS</small><h4>DevOps Journey</h4><p>AWS · Docker · CI/CD · Bash</p></article></div><blockquote>“The best sysadmin is the one you never hear about — because everything just works.”<small>— GAURAV'S OPERATING PRINCIPLE</small></blockquote></div></div></section>

<section id="skills" className="section wrap"><div className="sectionTitle"><small>02 //</small><h3>Coding Survival Kit</h3></div><p className="command">$ LS -LA /OPT/SKILLS/</p><div className="modulegrid">{modules.map(([title,Icon,items,statuses],i)=>{const I=Icon as typeof Cloud;return <article className="module" key={title as string}><small>MODULE::{String(i+1).padStart(2,"0")}</small><h4>{title as string}</h4>{(items as string[]).map((x,j)=><div className="skillline" key={x}><span><I/> {x}</span><b className={(statuses as string[])[j]==="LEARNING"?"learning":""}>● {(statuses as string[])[j]}</b></div>)}</article>})}<article className="module learningbox"><small>$ APT INSTALL</small><h4>Always learning...</h4><p>kubernetes · terraform · ansible · prometheus</p></article></div></section>

<section id="experience" className="section wrap"><div className="sectionTitle"><small>03 //</small><h3>Experience.log</h3></div><p className="command">$ GIT LOG --AUTHOR="GAURAV" --PRETTY=ONELINE</p>
<article className="experience"><small>↪ commit a7f3c2e</small><h4>System Administrator</h4><h5>Kbizsoft Solutions Pvt. Ltd.</h5><p className="date">MAR 20, 2024 → PRESENT<br/><b>uptime: 2y 4m</b></p><div className="duties"><p>▸ Maintain and monitor Linux-based server environments — patching, hardening, and troubleshooting.</p><p>▸ Work with cloud resources and infrastructure for internal tooling and deployments.</p><p>▸ Automate repetitive operations tasks with Bash scripts — from backups to log management.</p><p>▸ Support Docker-based environments and CI/CD workflows via GitHub Actions.</p><p>▸ Handle networking, DNS, SSL, hosting, and access management.</p><p>▸ Promote automation, documentation, and production-ready deployment practices.</p></div><div className="tags"><span>#LINUX</span><span>#AWS</span><span>#NETWORKING</span><span>#BASH</span><span>#DOCKER</span><span>#CI/CD</span></div></article></section>

<section id="projects" className="section wrap"><div className="sectionTitle"><small>04 //</small><h3>Projects.repo</h3></div><p className="command">$ FIND ./PROJECTS -TYPE F -STATUS DEPLOYED</p><div className="projects">{projects.map((p,i)=><article key={p[0]}><small>PROJECT::{String(i+1).padStart(2,"0")}</small><ExternalLink/><h4>{p[0]}</h4><p>{p[1]}</p><b>{p[2]}</b></article>)}</div></section>

<div className="quoteTicker"><div className="quoteTrack"><span>$ echo "Backups you don't test are wishes." ///</span><span>$ echo "To err is human. To automate is DevOps." ///</span><span>$ echo "Automate the boring. Monitor the important." ///</span><span>$ echo "If it can fail, make it observable." ///</span><span>$ echo "There is no cloud. It is just someone else's computer." ///</span><span>$ echo "Backups you don't test are wishes." ///</span><span>$ echo "To err is human. To automate is DevOps." ///</span></div></div>
<section id="contact" className="section wrap"><div className="sectionTitle"><small>05 //</small><h3>Establish Connection</h3></div><p className="command">$ SSH GAURAV@SHARMA --AUTH=CURIOSITY</p><div className="signal"><small>SIGNAL</small><p>Got a broken pipeline, a screaming server, or a DevOps opportunity? Ping me — I read every message.</p></div><div className="contactlinks"><a href="https://www.linkedin.com/in/gaurav-sharma-003645242/"><Linkedin/><span><small>LINKEDIN</small>Connect with me</span>→</a><a href="mailto:YOUR_EMAIL"><Mail/><span><small>PREFERRED CHANNEL</small>Send me a direct email</span>→</a><a href="YOUR_GITHUB_URL"><Github/><span><small>GITHUB</small>Explore my repositories</span>→</a></div>
<ContactForm/></section>
<footer className="wrap">GAURAV@SHARMA:~$ <span>© 2026 · BUILT WITH NEXT.JS · STATUS: ONLINE</span></footer>
</main>}
