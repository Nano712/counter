export const SumButton = (props) => {
  const { value, lavel, onClick } = props;
  return (
    <button onClick={() => onClick(value)} class="sumButton">
      {lavel}
    </button>
  );
};
