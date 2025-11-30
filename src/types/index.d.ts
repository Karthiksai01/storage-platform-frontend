export interface Folder {
  _id: string;
  name: string;
  parent?: string | null;
  createdAt: string;
}
export interface FileEntry {
  _id: string;
  name: string;
  url: string;
  folder: string;
  createdAt: string;
}
