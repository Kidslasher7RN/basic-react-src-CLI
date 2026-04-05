// #!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import yargs from "yargs";
import {hideBin} from "yargs/helpers";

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

async function createFolder(reactPath, {snippets} = {snippets: false}) {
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

  //   folders.forEach(async (folderName) => {
  //     const result = await fs.mkdir(path.join(reactPath, "src", folderName), {
  //       recursive: true,
  //     });

  //     result
  //       ? cl("[create] succesfully created : ", result)
  //       : cl(
  //           `[folder] ${folderName} has already existed at ${path.join(reactPath, "src", folderName)}`,
  //         );
  //   });
  cl(snippets);
}

// inspectFolder(reactPath, true);
// resetFolder(reactPath);
// createFolder(reactPath, {snippets: true});

// cl(reactPath);

// const argv = yargs(hideBin(process.argv)).argv;
// cl(argv);

// .command(
//   commandName,
//   description,
//   builderFunction,
//   handlerFunction
// )

yargs(hideBin(process.argv))
  .command(
    "create <format> <snippets>", //refs create <the format you wanted> <snippets : true/false>
    "create folder snippets",
    (yargs) => {
      return yargs
        .option("format", {
          type: "string",
          demandOption: false,
          describe: "choose format that you prefer (available on README)",
        })
        .option("snippets", {
          type: "boolean",
          demandOption: false,
          describe: "add snippets inside folder for guidance",
        });
    },
    (argv) => {
      cl(argv);
    },
  )
  .command(
    "inspect <detail>",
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
      cl(argv);
    },
  )
  .help()
  .parse();
