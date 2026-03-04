type IncrementProps = {
  incrementCart: () => void;
};

function Increment({ incrementCart }: IncrementProps) {
  return (
    <>
      <button onClick={incrementCart}>
        Increment
      </button>
    </>
  );
}

export default Increment;
