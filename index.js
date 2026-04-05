// #!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";

function cl(...args) {
  console.log(...args);
}

const reactPath = path.join(import.meta.dirname, "purak-e-react");

async function inspectFolder(reactPath, isDetail = false) {
  const items = await fs.readdir(path.join(reactPath, "src"), {
    withFileTypes: isDetail,
  });

  for (const item of items) {
    if (item.isFile()) {
      console.log("📄 File:", item.name);
    } else if (item.isDirectory()) {
      console.log("📁 Folder:", item.name);
    }
  }
}

async function resetFolder(reactPath) {
  console.log(reactPath);
  const items = await fs.readdir(path.join(reactPath, "src"), {
    withFileTypes: true,
  });

  const folder = items.filter((item) => item.isDirectory());
  cl(folder);
}

async function recreateFolder(reactPath) {
  const folders = [
    "components",
    "pages",
    "layouts",
    "fragments",
    "hooks",
    "services",
    "utils",
    "assets",
    "store",
  ];

  folders.forEach(async (folderName) => {
    const result = await fs.mkdir(path.join(reactPath, "src", folderName), {
      recursive: true,
    });

    result
      ? cl("[folder] succesfully created : ", result)
      : cl(
          `[folder] ${folderName} has already existed at ${path.join(reactPath, "src", folderName)}`,
        );
  });
}

// inspectFolder(reactPath, true);
resetFolder(reactPath);
// recreateFolder(reactPath);
// cl(reactPath);
