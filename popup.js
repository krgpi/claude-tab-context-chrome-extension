const btn = document.getElementById("copy");
const status = document.getElementById("status");

btn.addEventListener("click", async () => {
  btn.disabled = true;
  status.textContent = "";
  status.className = "status";

  try {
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

    status.textContent = `Copied ${context.tabs.length} tabs`;
    status.className = "status ok";
  } catch (e) {
    status.textContent = e.message;
    status.className = "status error";
  } finally {
    btn.disabled = false;
  }
});
