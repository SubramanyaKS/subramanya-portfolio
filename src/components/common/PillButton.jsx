const PillButton = ({ OnClick, title, Icon }) => {
  return (
    <button type="button" onClick={OnClick} className="resume rounded-full">
      <span>{title}</span>
      {Icon && <Icon size={18} />}
    </button>
  );
};

export default PillButton;
