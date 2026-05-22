function KategoriaSelect(props) {
  return (
    <select onChange={e => props.onChange(e.target.value)}>
      <option value="">Összes kategória</option>
      {props.kategoriak.map(k => (
        <option key={k.id} value={k.id}>
          {k.nev}
        </option>
      ))}
    </select>
  );
}

export default KategoriaSelect;