import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { TbSquareLetterSFilled } from "react-icons/tb";
import { LuLoaderCircle } from "react-icons/lu";
import { IoSettingsOutline } from "react-icons/io5";

import MockJson from "../constant/MockData.json";
import { tabsData } from "../constant/constant";
import Button from "./Button";
import { LiaToggleOnSolid, LiaToggleOffSolid } from "react-icons/lia";
import Card from "./Card";

const Search = () => {
  const [loading, setLoading] = useState(false);
  const [showActiveTab, setShowActiveTab] = useState(0);
  const [showTabSetting, setShowTabSetting] = useState(false);
  const [text, setText] = useState("");
  const handleSearch = () => {
    setLoading(true);
  };
  // const handleTabChange = (currTab) => {
  //   setShowActiveTab(currTab);
  // };
  const handleTabSetting = () => {
    setShowTabSetting(!showTabSetting);
  };
  const counts = {
    files: MockJson?.results?.files?.length || 0,
    people: MockJson?.results?.people?.length || 0,
    chats: MockJson?.results?.chats?.length || 0,
    total:
      (MockJson?.results?.files?.length || 0) +
      (MockJson?.results?.people?.length || 0) +
      (MockJson?.results?.chats?.length || 0),
  };

  return (
    <div className="appContainer">
      <div className="searchWrapper">
        <div className="searchIconContainer">
          {loading ? (
            <LuLoaderCircle className="loader" color="#9E9E9E" size={30} />
          ) : (
            <CiSearch
              color="#9E9E9E"
              size={30}
              style={{ strokeWidth: 1, padding: "0 2px 0 2px" }}
              onClick={handleSearch}
            />
          )}
        </div>
        <div className="searchFieldContainer">
          <input
            type="text"
            placeholder="Searching is easier"
            onChange={(e) => setText(e.target.value)}
            value={text}
          />
        </div>
        {text ? (
          <div className="clearSearch clearText">
            <span onClick={() => setText("")}>Clear</span>
          </div>
        ) : (
          <div className="clearSearch">
            <TbSquareLetterSFilled color="#9E9E9E" fontSize={30} />
            <span>quick access</span>
          </div>
        )}
      </div>
      <div className="results-container">
        <div className="filterTabs">
          <div className="tabs-container">
            {tabsData &&
              tabsData?.map(
                (tab) =>
                  tab?.active && (
                    <Button
                      key={tab?.id}
                      tab={tab}
                      total={counts[tab.key] || 0}
                      setShowActiveTab={setShowActiveTab}
                      showActiveTab={showActiveTab}
                    />
                  )
              )}
          </div>
          <div className="tab-setting">
            <Button
              tab={{ icon: IoSettingsOutline }}
              showTabSetting={showTabSetting}
              onclick={handleTabSetting}
            />
            {showTabSetting && (
              <div className="tabList">
                {tabsData &&
                  tabsData?.map((tab) => {
                    const Icon = tab?.icon;
                    return (
                      <>
                        {tab?.id > 0 && (
                          <div className="settingChild-container" key={tab?.id}>
                            <div className="settingchildleftSide">
                              <div>
                                <Icon
                                  fontSize={24}
                                  style={{
                                    transform:
                                      Icon?.name === "ImAttachment"
                                        ? "rotate(180deg)"
                                        : "",
                                  }}
                                />
                              </div>
                              <div className={`${tab?.active ? "active" : ""}`}>
                                {tab?.name}
                              </div>
                            </div>
                            {tab?.active ? (
                              <div>
                                <LiaToggleOnSolid
                                  fontSize={30}
                                  className="active"
                                />
                              </div>
                            ) : (
                              <div>
                                <LiaToggleOffSolid fontSize={30} />
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
        <div className="card-container">
          {MockJson &&
            MockJson?.results &&
            Object.values(MockJson?.results || {})
              .flat()
              .map((item) => <Card key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
};

export default Search;
