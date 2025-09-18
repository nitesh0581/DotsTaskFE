import { ImAttachment } from "react-icons/im";
import { LuUser } from "react-icons/lu";
import { BsChat, BsList } from "react-icons/bs";
export const tabsData = [
  {
    id: 0,
    name: "All",
    // count: 10,
    active: true,
  },
  {
    id: 1,
    name: "Files",
    icon: ImAttachment,
    // count: 2,
    active: true,
  },
  {
    id: 2,
    name: "People",
    icon: LuUser,
    // count: 1,
    active: true,
  },
  {
    id: 3,
    name: "Chats",
    icon: BsChat,
    // count: 0,
    active: true,
  },
  {
    id: 4,
    name: "List",
    icon: BsList,
    // count: 0,
    active: true,
  },
];
