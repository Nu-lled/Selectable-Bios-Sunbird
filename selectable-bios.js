// @description Makes user profile bios selectable on Discord Phoenix.
// @version 1.0.0
// @author p_032_p
// @platform android
// @permissions hooks

const holds = new Map();

function pruneDeadHolds() {
  for (const [id, remove] of holds) {
    if (!phoenix.ui.node(id)) {
      try { remove(); } catch {}
      holds.delete(id);
    }
  }
}

function shouldSkipSubtree(n) {
  const aid = n.accessibilityId;
  return aid === "Note" || (typeof aid === "string" && aid.startsWith("connection-"));
}

function isTargetNode(n) {
  if (Array.isArray(n.on) && n.on.includes("press")) return false;
  if (typeof n.kind === "string") {
    return n.kind === "text" || n.kind === "markup";
  }
  return Array.isArray(n.children) && n.children.length === 0;
}

function patchSubtree(rootId) {
  const stack = [rootId];
  const seen = new Set();

  while (stack.length > 0) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);

    const n = phoenix.ui.node(id);
    if (!n || shouldSkipSubtree(n)) continue;

    if (isTargetNode(n)) {
      if (phoenix.ui.holdProps) {
        if (!holds.has(id)) {
          holds.set(id, phoenix.ui.holdProps(id, { selectable: true }));
        }
      } else {
        phoenix.ui.update(id, { selectable: true });
      }
    }

    if (Array.isArray(n.children)) {
      for (let i = n.children.length - 1; i >= 0; i--) {
        stack.push(n.children[i]);
      }
    }
  }
}

async function handleProfile(node) {
  pruneDeadHolds();
  patchSubtree(node.id);
  await phoenix.sleep(150);
  patchSubtree(node.id);
  await phoenix.sleep(400);
  patchSubtree(node.id);
}

phoenix.ui.onNode({ exact: "profile-tab-pages" }, (node) => {
  handleProfile(node);
});

phoenix.onUnload(() => {
  for (const remove of holds.values()) {
    try { remove(); } catch {}
  }
  holds.clear();
});