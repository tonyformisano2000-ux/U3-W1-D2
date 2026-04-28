const MyFooter = () => {
  return (
    <>
      <p
        className="text-center bg-primary-subtle text-white fs-4"
        // style={numeri/booleani/JS}  oppure style={{oggetti, chiave:valore es background-color:"black", height:"20px"}}
        // oppure style="stringa"
      >
        TONY'S BOOKS - {new Date().getFullYear()}
      </p>
    </>
  );
};
export default MyFooter;
