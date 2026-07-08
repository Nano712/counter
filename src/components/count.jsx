const style = {
  display: "flex",
  justifyContent: "center",
  fontSize: "5rem",
  padding: "75px 0",
};

export const Counter = (props) => {
  const { num } = props;
  return <div style={style}> {num} </div>;
};
