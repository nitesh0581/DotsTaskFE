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
import SkeletonCard from "./SKeletonCard";

const Search = () => {
  const [tabData, setTabData] = useState(tabsData);
  const [loading, setLoading] = useState(false);
  const [showActiveTab, setShowActiveTab] = useState(0);
  const [showTabSetting, setShowTabSetting] = useState(false);
  const [text, setText] = useState("");

  const handleTabSetting = () => {
    setShowTabSetting(!showTabSetting);
  };

  const filesFiltered = (MockJson?.results?.files || []).filter((file) =>
    text ? file?.name?.toLowerCase().includes(text.toLowerCase()) : true
  );

  const peopleFiltered = (MockJson?.results?.people || []).filter((person) =>
    text ? person?.name?.toLowerCase().includes(text.toLowerCase()) : true
  );

  const chatsFiltered = (MockJson?.results?.chats || []).filter((chat) =>
    text ? chat?.name?.toLowerCase().includes(text.toLowerCase()) : true
  );

  const listFiltered = (MockJson?.results?.list || []).filter((list) =>
    text ? list?.name?.toLowerCase().includes(text.toLowerCase()) : true
  );
  const allFiltered = [...filesFiltered, ...peopleFiltered, ...chatsFiltered];
  const counts = {
    0: allFiltered.length,
    1: filesFiltered.length,
    2: peopleFiltered.length,
    3: chatsFiltered.length,
    4: listFiltered.length,
  };

  const handleToggle = (tabId) => {
    setTabData((prev) =>
      prev?.map((tab) =>
        tab?.id == tabId ? { ...tab, active: !tab?.active } : tab
      )
    );
  };
  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className={`appContainer ${text ? "results-active" : ""}`}>
      <div
        className="searchWrapper"
        style={{
          borderBottomRightRadius: text ? 0 : "",
          borderBottomLeftRadius: text ? 0 : "",
        }}
      >
        <div className="searchIconContainer">
          {loading ? (
            <LuLoaderCircle className="loader" color="#9E9E9E" size={30} />
          ) : (
            <CiSearch
              color="#9E9E9E"
              size={30}
              style={{ strokeWidth: 1, padding: "0 2px 0 2px" }}
            />
          )}
        </div>
        <div className="searchFieldContainer">
          <input
            type="text"
            placeholder="Searching is easier"
            onChange={(e) => {
              handleSearch();
              setText(e.target.value);
            }}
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
      {/* {text && ( */}
      <div
        className={`results-container ${text ? "show-results" : ""}`}
        style={{
          borderTopRightRadius: text ? 0 : "",
          borderTopLeftRadius: text ? 0 : "",
        }}
      >
        <div className="filterTabs">
          <div className="tabs-container">
            {tabData &&
              tabData.map(
                (tab) =>
                  tab?.active && (
                    <Button
                      key={tab?.id}
                      tab={{
                        ...tab,
                        count: counts[tab.id] ?? 0,
                      }}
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
                {tabData &&
                  tabData?.map((tab) => {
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
                                  onClick={() => handleToggle(tab?.id)}
                                />
                              </div>
                            ) : (
                              <div>
                                <LiaToggleOffSolid
                                  fontSize={30}
                                  onClick={() => handleToggle(tab?.id)}
                                />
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
          {allFiltered.length === 0 && !loading && (
            <p style={{ textAlign: "center" }}>No items</p>
          )}
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
            : showActiveTab === 0
            ? allFiltered.map((item) => <Card key={item.id} item={item} />)
            : showActiveTab === 1
            ? filesFiltered.map((item) => <Card key={item.id} item={item} />)
            : showActiveTab === 2
            ? peopleFiltered.map((item) => <Card key={item.id} item={item} />)
            : showActiveTab === 3
            ? chatsFiltered.map((item) => <Card key={item.id} item={item} />)
            : null}
        </div>
      </div>
    </div>
  );
};

export default Search;
