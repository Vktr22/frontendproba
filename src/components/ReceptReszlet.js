
function ReceptReszlet(props) {
  if (!props.recept) return null;

  return (
    <div className="details">
      <h2>{props.recept.nev}</h2>
      <p>{props.recept.leiras}</p>
    </div>
  );
}

export default ReceptReszlet;
