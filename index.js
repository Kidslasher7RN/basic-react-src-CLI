// #!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import yargs from "yargs";
import {hideBin} from "yargs/helpers";

function cl(...args) {
  console.log(...args);
}

const reactPath = path.join(import.meta.dirname, "purak-e-react");

async function inspectFolder(reactPath, isDetail) {
  const items = await fs.readdir(path.join(reactPath, "src"), {
    withFileTypes: isDetail,
  });

  for (const item of items) {
    if (isDetail) {
      if (item.isFile()) {
        cl("📄 File:", item);
      } else if (item.isDirectory()) {
        cl("📁 Folder:", item);
      }
    } else {
      cl(item);
    }
  }
}

async function resetFolder(reactPath) {
  const items = await fs.readdir(path.join(reactPath, "src"), {
    withFileTypes: true,
  });

  const folders = items.filter((item) => item.isDirectory());

  folders && cl("[message] no such folder to delete");

  folders.forEach(async ({parentPath, name}) => {
    await fs.rm(path.join(parentPath, name), {recursive: true});
    cl("[delete] succesfully deleted : ", path.join(parentPath, name));
  });
}

async function createFolder(reactPath, format, snippets) {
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
    "contexts",
  ];

    folders.forEach(async (folderName) => {
      const result = await fs.mkdir(path.join(reactPath, "src", folderName), {
        recursive: true,
      });

      result
        ? cl("[create] succesfully created : ", result)
        : cl(
            `[folder] ${folderName} has already existed at ${path.join(reactPath, "src", folderName)}`,
          );
    });
  cl(format, snippets);
}

// resetFolder(reactPath);
// createFolder(reactPath, {snippets: true});

// .command(
//   commandName,
//   description,
//   builderFunction,
//   handlerFunction
// )

yargs(hideBin(process.argv))
  .command(
    "create [format] [snippets]", //refs create <the format you wanted> <snippets : true/false>
    "create folder snippets",
    (yargs) => {
      return yargs
        .option("format", {
          type: "string",
          demandOption: false,
          describe: "choose format that you prefer (available on README)",
          default: "basic",
        })
        .option("snippets", {
          type: "boolean",
          demandOption: false,
          describe: "add snippets inside folder for guidance",
          default: false,
        });
    },
    (argv) => {
      createFolder(reactPath, argv.format, argv.snippets);
    },
  )
  .command(
    "inspect [detail]", //refs inspect [detail : true/false] (optional)
    "inspect react src directory",
    (yargs) => {
      return yargs.option("detail", {
        type: "boolean",
        demandOption: false,
        describe: "show file details",
        default: false,
      });
    },
    (argv) => {
      inspectFolder(reactPath, argv.detail);
    },
  )
  .command(
    "reset",
    "reset <true/false>",
    (yargs) => {
      return yargs.option("confirm", {
        type: "boolean",
        demandOption: true,
        describe: "confirm to reset the folder <true/false>",
      });
    },
    (argv) => {
      if (argv.confirm) {
        resetFolder(reactPath);
      } else {
        return 0;
      }
    },
  )
  .help()
  .parse();
