import fs from "node:fs/promises";
import path from "node:path";

function cl(...args) {
  console.log(...args);
}

const reactPath = path.join(import.meta.dirname, "purak-e-react");

async function inspectFolder(reactPath, isDetail) {
  const items = await fs.readdir(reactPath, "src", {withFileTypes: isDetail});

  for (const item of items) {
    if (item.isFile()) {
      console.log("📄 File:", item.name);
    } else if (item.isDirectory()) {
      console.log("📁 Folder:", item.name);
    }
  }
}

// inspectFolder(reactPath, true);

async function destroyItemsFolder(reactPath) {
  console.log(reactPath);
  const items = await fs.readdir(reactPath, "src", {withFileTypes: true});

  for (const item of items) {
    if (item.isFile()) {
      await fs.unlink(path.join(reactPath, item.name));
      cl(item.name, "deleted");
    } else if (item.isDirectory()) {
      await fs.rm(reactPath, {recursive: true, force: true});
      cl(item.name, "deleted");
    }
  }
}
// destroyItemsFolder(reactPath);

async function recreateFolder(reactPath) {
  cl(reactPath);
}

recreateFolder(reactPath);
