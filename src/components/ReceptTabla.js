function ReceptTabla(props) {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Név</th>
          <th>Kategória</th>
        </tr>
      </thead>
      <tbody>
        {props.receptek.map(r => (
          <tr key={r.id} onClick={() => props.onSelect(r)}>
            <td>{r.nev}</td>
            <td>{r.kategoria ? r.kategoria.nev : ""}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ReceptTabla;