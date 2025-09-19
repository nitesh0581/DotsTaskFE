import { ImAttachment } from "react-icons/im";
import { LuUser } from "react-icons/lu";
import { BsChat, BsList } from "react-icons/bs";

export const tabsData = [
  {
    id: 0,
    name: "All",
    active: true,
  },
  {
    id: 1,
    name: "Files",
    icon: ImAttachment,
    active: true,
  },
  {
    id: 2,
    name: "People",
    icon: LuUser,
    active: true,
  },
  {
    id: 3,
    name: "Chats",
    icon: BsChat,
    active: false,
  },
  {
    id: 4,
    name: "List",
    icon: BsList,
    active: false,
  },
];
