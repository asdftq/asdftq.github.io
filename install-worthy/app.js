(() => {
  const catalog = Array.isArray(window.INSTALL_WORTHY_CATALOG)
    ? window.INSTALL_WORTHY_CATALOG.filter((project) => project.visible !== false)
    : [];
  const installedId = new URLSearchParams(window.location.search).get("installed");
  const installedProject = catalog.find((project) => project.id === installedId);
  const projectList = document.getElementById("projectList");
  projectList.replaceChildren();

  for (const project of catalog) {
    projectList.append(createProject(project, installedId));
  }

  if (installedProject) {
    const heading = installedProject.preview
      ? installedProject.name
      : `${installedProject.shortName || installedProject.name} is ready.`;
    document.title = `${installedProject.name} — Installed · Install Worthy`;
    document.getElementById("heroEyebrow").textContent = "Thanks for installing";
    document.getElementById("hero-title").textContent = heading;
    document.getElementById("heroCopy").textContent = installedProject.description;
    const heroIcon = document.getElementById("installedIcon");
    heroIcon.src = installedProject.icon;
    heroIcon.alt = `${installedProject.name} icon`;
    heroIcon.hidden = false;
    document.getElementById("installedCopy").textContent = installedProject.firstStep;
    const note = document.getElementById("installedNote");
    note.hidden = false;
    if (installedProject.help) {
      const help = document.createElement("a");
      help.href = `${installedProject.id}/#help`;
      help.textContent = "Quick help";
      note.append(help);
    }
  }
})();

function createProject(project, installedId) {
  const article = document.createElement("article");
  article.className = "project";
  if (project.id === installedId) article.classList.add("is-installed");

  const icon = document.createElement("img");
  icon.className = "project-icon";
  icon.src = project.icon;
  icon.alt = "";
  icon.width = 42;
  icon.height = 42;

  const copy = document.createElement("div");
  copy.className = "project-copy";
  const title = document.createElement("h3");
  const detailLink = document.createElement("a");
  detailLink.href = `${project.id}/`;
  detailLink.textContent = project.name;
  title.append(detailLink);
  const description = document.createElement("p");
  description.textContent = project.description;
  copy.append(title, description);

  const actions = document.createElement("div");
  actions.className = "project-actions";

  for (const link of project.links) {
    if (project.id === installedId && link.platform === "Chrome") {
      const badge = document.createElement("span");
      badge.className = "installed-badge";
      badge.textContent = "Installed";
      actions.append(badge);
      continue;
    }

    const anchor = document.createElement("a");
    anchor.className = "project-link";
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.textContent = link.action || `Get for ${link.platform}`;
    anchor.setAttribute("aria-label", `${link.action || "Get"} ${project.name} for ${link.platform}`);
    actions.append(anchor);
  }

  article.append(icon, copy, actions);
  return article;
}
