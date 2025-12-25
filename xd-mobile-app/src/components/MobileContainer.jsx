const MobileContainer = ({ children }) => {
  return (
    <div className="page-wrapper">
      <div className="mobile-frame">{children}</div>
    </div>
  );
};

export default MobileContainer;
