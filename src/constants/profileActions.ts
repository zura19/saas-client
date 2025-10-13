import { BellIcon, Bookmark, FileText } from "lucide-react";

export const profileActions = [
  {
    id: 1,
    to: "posts",
    heading: "Posts",
    description: "View all your posts",
    icon: FileText,
  },
  {
    id: 2,
    to: "bookmarks",
    heading: "Bookmarks",
    description: "Saved items",
    icon: Bookmark,
  },
  {
    id: 3,
    to: "notifications",
    heading: "Notifications",
    description: "Manage your notifications",
    icon: BellIcon,
  },
];
