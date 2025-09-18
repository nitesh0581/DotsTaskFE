import React from "react";
import { IoIosLink } from "react-icons/io";
import { RxExternalLink } from "react-icons/rx";
import { RiVideoFill } from "react-icons/ri";
import { FaFile, FaImage } from "react-icons/fa";
import { BsFillChatSquareTextFill } from "react-icons/bs";
import {} from "react-icons/go";

const Card = ({ item }) => {
  console.log(item, "itemm");
  const personStatus =
    item && item?.type == "person" && item?.status == "Active now"
      ? "activeDot"
      : item?.status == "Unactivated"
      ? "unactivatedDot"
      : "";
  const copyLink = item && item?.type == "person" && item?.avtar;

  const handleCopyLink = (link) => {
    navigator.clipboard.writeText(link);
    alert("Link copied!");
  };

  const handleOpen = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="card">
      <div className="card-left">
        <div
          className={`${
            item?.type != "person" ? "img-icon" : ""
          } card-img-container`}
        >
          {item?.type == "person" ? (
            <>
              <img src={item?.avatar} className="card-img" />
              <div className="imgStatusDotContainer">
                <div className={`${personStatus} dot`}></div>
              </div>
            </>
          ) : item?.type == "file" && item?.subType == "video" ? (
            <RiVideoFill fontSize={30} color="#9e9e9e   " />
          ) : item?.type == "file" && item?.subType == "file" ? (
            <FaFile fontSize={30} color="#9e9e9e" />
          ) : item?.type == "file" && item?.subType == "image" ? (
            <FaImage fontSize={30} color="#9e9e9e" />
          ) : item?.type == "chat" ? (
            <BsFillChatSquareTextFill fontSize={30} color="#9e9e9e" />
          ) : (
            ""
          )}
        </div>
        <div className="cardNameDetailContainer">
          <div className="card-name">{item?.name}</div>
          <div className="card-details">
            {item?.type == "person"
              ? item?.status
              : item?.type == "file"
              ? item?.location
              : item?.time}
          </div>
        </div>
      </div>
      <div className="card-right">
        <div className="card-link">
          <IoIosLink
            fontSize={28}
            onClick={() => handleCopyLink(item?.avatar)}
          />
        </div>
        <div className="card-newtab" onClick={() => handleOpen(item?.avatar)}>
          <RxExternalLink fontSize={28} /> New Tab
        </div>
      </div>
    </div>
  );
};

export default Card;
