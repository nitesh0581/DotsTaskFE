const Button = ({
  tab,
  showTabSetting,
  total,
  onclick,
  setShowActiveTab,
  showActiveTab,
}) => {
  const handleClick = () => {
    if (tab?.id !== undefined) {
      setShowActiveTab(tab.id);
    }
    if (onclick) {
      onclick();
    }
  };

  const Icon = tab?.icon;
  const isActiveTab =
    tab?.id !== undefined
      ? showActiveTab === tab?.id // normal tabs
      : tab?.icon?.name === "IoSettingsOutline" && showTabSetting; // settings button

  return (
    <div
      className={`${isActiveTab ? "activeTab" : ""} tab`}
      onClick={handleClick}
    >
      {Icon && (
        <Icon
          style={{
            transform:
              Icon?.name === "ImAttachment"
                ? "rotate(180deg)"
                : Icon?.name === "IoSettingsOutline"
                ? showTabSetting
                  ? "rotate(90deg)"
                  : "rotate(-90deg)"
                : "none",
            transition:
              Icon?.name === "IoSettingsOutline"
                ? "transform 0.5s ease"
                : "none",
          }}
          size={24}
          color={"#9E9E9E"}
        />
      )}
      <span>
        {tab?.name}{" "}
        {tab.count != null && (
          <span className="tab-count">
            {tab?.name === "All" ? total ?? total : tab.count}
          </span>
        )}
      </span>
    </div>
  );
};
export default Button;
