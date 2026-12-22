/// Written by `bun run motion` from `motion/`, for `drawings/documents.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const ArchiveIcon: Dance = {
  back: { at: [4, 10], acts: [{ frames: "lid-off", time: 0.65 }] },
  front: { at: [12, 21.8], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
  mark: { at: [12, 21.8], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
};

export const AudioIcon: Dance = {
  "bar-1": { at: [3.6, 12], acts: [{ frames: "stretch-y", time: 0.55 }] },
  "bar-2": { at: [7.8, 12], acts: [{ frames: "stretch-y", time: 0.55, delay: 0.07 }] },
  "bar-3": { at: [12, 12], acts: [{ frames: "stretch-y", time: 0.55, delay: 0.14 }] },
  "bar-4": {
    at: [16.2, 12],
    acts: [{ frames: "stretch-y", time: 0.55, delay: 0.21000000000000002 }],
  },
  "bar-5": { at: [20.4, 12], acts: [{ frames: "stretch-y", time: 0.55, delay: 0.28 }] },
};

export const BookmarkPlusIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "drop", time: 0.6 }] },
  mark: { at: [12, 10], acts: [{ frames: "spin", time: 0.55 }] },
};

export const BoxIcon: Dance = {
  front: { at: [12, 22.4], acts: [{ frames: "hop", time: 0.6 }] },
  mark: { at: [12, 22.4], acts: [{ frames: "hop", time: 0.6 }] },
};

export const ClipboardIcon: Dance = {
  back: { at: [12, 12.4], acts: [{ frames: "thud", time: 0.55 }] },
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
  mark: { at: [12, 11], acts: [{ frames: "boing", time: 0.5, delay: 0.16 }] },
};

export const ClipboardListIcon: Dance = {
  back: { at: [12, 12.4], acts: [{ frames: "thud", time: 0.55 }] },
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
  "dot-1": { at: [7.8, 12], acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
  "dot-2": { at: [7.8, 17.2], acts: [{ frames: "pop", time: 0.5, delay: 0.22 }] },
};

export const CopyIcon: Dance = {
  front: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-ne", time: 0.55, delay: 0.05 }] },
};

export const CopyPlusIcon: Dance = {
  back: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  front: { at: [8.8, 15.2], acts: [{ frames: "swell", time: 0.55 }] },
  mark: { at: [8.8, 15.2], acts: [{ frames: "spin", time: 0.55 }] },
};

export const CsvIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FeatherIcon: Dance = {
  quill: { at: [12, 12], acts: [{ frames: "drift", time: 1.1 }] },
};

export const FileCodeIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [10.6, 15.4], acts: [{ frames: "spread", time: 0.55, delay: 0.08 }] },
};

export const FileDocxIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FileDownloadIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [10.6, 15], acts: [{ frames: "fall", time: 0.6, delay: 0.08 }] },
};

export const FileExportIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "lunge-right", time: 0.55, delay: 0.08 }] },
};

export const FileOffIcon: Dance = {
  front: { at: [10.6, 22.4], acts: [{ frames: "shake", time: 0.6 }] },
};

export const FilePdfIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FilePlusIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [10.6, 15.4], acts: [{ frames: "spin", time: 0.55 }] },
};

export const FileSearchIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [10, 15], acts: [{ frames: "peer", time: 0.8 }] },
};

export const FileSpreadsheetIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "cell-1": { at: [7.9, 12.8], acts: [{ frames: "pop", time: 0.5 }] },
  "cell-3": { at: [13.3, 12.8], acts: [{ frames: "pop", time: 0.5, delay: 0.07 }] },
  "cell-2": { at: [7.9, 18], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "cell-4": { at: [13.3, 18], acts: [{ frames: "pop", time: 0.5, delay: 0.21000000000000002 }] },
};

export const FileTextIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FileTimeIcon: Dance = {
  sheet: { at: [10.2, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
  under: { at: [14, 18.2], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const FileUploadIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [10.6, 15], acts: [{ frames: "rise", time: 0.6, delay: 0.08 }] },
};

export const FileZipIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "flick", time: 0.55 }] },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "tooth-1": { at: [9.3, 7.9], acts: [{ frames: "zip", time: 0.5 }] },
  "tooth-2": { at: [11.9, 10.3], acts: [{ frames: "zip", time: 0.5, delay: 0.08 }] },
  "tooth-3": { at: [9.3, 12.7], acts: [{ frames: "zip", time: 0.5, delay: 0.16 }] },
  "tooth-4": { at: [10.6, 17.5], acts: [{ frames: "zip", time: 0.5, delay: 0.24 }] },
};

export const FolderOffIcon: Dance = {
  flap: { at: [12, 22], acts: [{ frames: "shake", time: 0.6 }] },
  pocket: { at: [12, 22], acts: [{ frames: "shake", time: 0.6 }] },
};

export const FolderOpenIcon: Dance = {
  pocket: { at: [11, 18.4], acts: [{ frames: "pocket", time: 0.55 }] },
  front: { at: [12, 22], acts: [{ frames: "gape", time: 0.6 }] },
};

export const FolderPlusIcon: Dance = {
  pocket: { at: [11, 18.4], acts: [{ frames: "pocket", time: 0.55 }] },
  flap: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 15.3], acts: [{ frames: "spin", time: 0.55 }] },
};

export const FolderSearchIcon: Dance = {
  pocket: { at: [11, 18.4], acts: [{ frames: "pocket", time: 0.55 }] },
  flap: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [11.5, 15], acts: [{ frames: "peer", time: 0.8 }] },
};

export const FolderShareIcon: Dance = {
  pocket: { at: [11, 18.4], acts: [{ frames: "pocket", time: 0.55 }] },
  flap: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "lunge-right", time: 0.55, delay: 0.08 }] },
};

export const InboxIcon: Dance = {
  back: { at: [12, 12.4], acts: [{ frames: "fall", time: 0.6 }] },
  front: { at: [12, 21.8], acts: [{ frames: "jelly", time: 0.6, delay: 0.2 }] },
};

export const JsonIcon: Dance = {
  "brace-l": { acts: [{ frames: "lunge-left", time: 0.55 }] },
  "brace-r": { acts: [{ frames: "lunge-right", time: 0.55 }] },
};

export const LicenseIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "swell", time: 0.55 }] },
};

export const MailAlertIcon: Dance = {
  front: { at: [12, 19.8], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 9], acts: [{ frames: "envelope", time: 0.65, delay: 0.08 }] },
};

export const MailIcon: Dance = {
  front: { at: [12, 19.8], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 9], acts: [{ frames: "envelope", time: 0.65, delay: 0.08 }] },
};

export const MarkdownIcon: Dance = {
  front: { at: [12, 19.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const NotebookIcon: Dance = {
  rings: { acts: [{ frames: "jiggle", time: 0.55 }] },
  front: { at: [13, 22], acts: [{ frames: "jelly", time: 0.6, delay: 0.06 }] },
};

export const PapersIcon: Dance = {
  "sheet-left": { at: [12, 18], acts: [{ frames: "swing-left", time: 0.6 }] },
  "sheet-right": { at: [12, 18], acts: [{ frames: "swing-right", time: 0.6 }] },
  front: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const PatchIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "shake", time: 0.6 }] },
};

export const PencilPlusIcon: Dance = {
  front: { at: [2.8, 18.4], acts: [{ frames: "scribble", time: 0.75 }] },
  mark: { at: [2.8, 18.4], acts: [{ frames: "scribble", time: 0.75 }] },
};

export const SheetStackIcon: Dance = {
  "sheet-1": { at: [12, 8], acts: [{ frames: "fan-high", time: 0.6, delay: 0.07 }] },
  "sheet-2": { at: [12, 12], acts: [{ frames: "fan-mid", time: 0.6 }] },
  front: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const SquareCheckIcon: Dance = {
  front: { at: [12, 21.6], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 21.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const StickyNoteIcon: Dance = {
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [14.8, 14.8], acts: [{ frames: "peel", time: 0.65 }] },
};

export const TextIcon: Dance = {
  "line-1": { at: [3.6, 5.8], acts: [{ frames: "stretch-x", time: 0.55 }] },
  "line-2": { at: [3.6, 12], acts: [{ frames: "stretch-x", time: 0.55, delay: 0.08 }] },
  "line-3": { at: [3.6, 18.2], acts: [{ frames: "stretch-x", time: 0.55, delay: 0.16 }] },
};

export const WritingIcon: Dance = {
  front: { at: [10, 21.2], acts: [{ frames: "scribble", time: 0.75 }] },
  mark: { at: [10, 21.2], acts: [{ frames: "scribble", time: 0.75 }] },
  back: { at: [8.8, 20.6], acts: [{ frames: "jelly", time: 0.6, delay: 0.2 }] },
};

export const XmlIcon: Dance = {
  dot: { at: [5.4, 18.6], acts: [{ frames: "pop", time: 0.5 }] },
  "arc-1": { at: [5.4, 18.6], acts: [{ frames: "pop", time: 0.5, delay: 0.09 }] },
  "arc-2": { at: [5.4, 18.6], acts: [{ frames: "pop", time: 0.5, delay: 0.18 }] },
};

export const YamlIcon: Dance = {
  front: { at: [12, 20], acts: [{ frames: "jelly", time: 0.6 }] },
};
