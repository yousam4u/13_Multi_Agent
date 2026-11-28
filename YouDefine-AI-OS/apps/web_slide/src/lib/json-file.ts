import fs from "fs";
import path from "path";

function isReplaceError(error: unknown) {
  const code = (error as NodeJS.ErrnoException).code;
  return code === "EPERM" || code === "EEXIST" || code === "EBUSY" || code === "EACCES";
}

/** Replace a JSON file. Windows often rejects rename over a file that is open. */
export function writeJsonAtomic(file: string, data: unknown) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const payload = JSON.stringify(data, null, 2);
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(temp, payload);
  try {
    try {
      fs.renameSync(temp, file);
      return;
    } catch (error) {
      if (!isReplaceError(error)) throw error;
    }
    try {
      fs.rmSync(file, { force: true });
      fs.renameSync(temp, file);
      return;
    } catch (error) {
      if (!isReplaceError(error) && (error as NodeJS.ErrnoException).code !== "ENOENT") {
        // Fall through to a direct overwrite when the destination is locked.
      }
    }
    fs.copyFileSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}
