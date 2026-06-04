const status = document.getElementById("status");

async function copyTabContext() {
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!activeTab?.groupId || activeTab.groupId === chrome.tabGroups.TAB_GROUP_ID_NONE) {
    throw new Error("Active tab is not in a tab group");
  }

  const groupId = activeTab.groupId;

  await chrome.tabGroups.update(groupId, { title: "Claude (MCP)", color: "yellow" });

  const groupTabs = await chrome.tabs.query({ groupId });
  const context = {
    groupId,
    groupTitle: "Claude (MCP)",
    tabs: groupTabs.map((t) => ({
      tabId: t.id,
      title: t.title || "",
      url: t.url || "",
    })),
  };

  await navigator.clipboard.writeText(JSON.stringify(context, null, 2));
  return context.tabs.length;
}

copyTabContext()
  .then((count) => {
    status.textContent = `Copied ${count} tabs`;
    status.className = "status ok";
    setTimeout(() => window.close(), 700);
  })
  .catch((e) => {
    status.textContent = e.message;
    status.className = "status error";
  });
