import { homedir } from "os";
import { join } from "path"
import { appDirectoryName, fileEncoding } from "@shared/constants";
import { ensureDir, readdirSync, stat } from "fs-extra";
import { NoteInfo } from "@shared/models";
import { GetNotes } from "@shared/types";

export const getRootDir = () => {
  return join(homedir(), appDirectoryName)
}

export const getNotes: GetNotes = async () => {
  const rootDir = getRootDir();

  // Make sure the directory exists, otherwise create it
  await ensureDir(rootDir)

  // A list of strings containing all the notes paths
  const notesFileNames = readdirSync(rootDir, {
    encoding: fileEncoding,
    withFileTypes: false,
  });

  const notes = notesFileNames.filter((fileName) => fileName.endsWith('.md'))

  // Return after all the promises are resolved and an array is returned
  return Promise.all(notes.map(getNoteInfoFromFilename))
}

export const getNoteInfoFromFilename = async (filename: string): Promise<NoteInfo> => {
  const filePath = join(getRootDir(), filename)
  const fileStats = await stat(filePath)

  return {
    title: filename.replace(/\.md$/, ''),
    lastEditTime: fileStats.mtimeMs
  }
}
