export default function InstrutorList({ instrutores, onEditar, onExcluir }) {
  return (
    <div style={styles.container}>
      <h2>Lista de Instrutores</h2>

      {instrutores.length === 0 ? (
        <p style={styles.emptyMessage}>Nenhum instrutor cadastrado</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Nome</th>
              <th style={styles.th}>Especialidade</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>CPF</th>
              <th style={styles.th}>Telefone</th>
              <th style={styles.th}>Endereço</th>
              <th style={styles.th}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {instrutores.map((instrutor) => (
              <tr key={instrutor.id} style={styles.tr}>
                <td style={styles.td}>{instrutor.nome}</td>
                <td style={styles.td}>{instrutor.especialidade}</td>
                <td style={styles.td}>{instrutor.email}</td>
                <td style={styles.td}>{instrutor.cpf}</td>
                <td style={styles.td}>{instrutor.telefone}</td>
                <td style={styles.td}>{instrutor.endereco}</td>
                <td style={styles.td}>
                  <button
                    onClick={() => onEditar(instrutor)}
                    style={styles.editButton}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onExcluir(instrutor.id)}
                    style={styles.deleteButton}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
  },
  emptyMessage: {
    textAlign: "center",
    color: "#666",
    fontSize: "16px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  th: {
    backgroundColor: "#1677ff",
    color: "white",
    padding: "12px",
    textAlign: "left",
    fontWeight: "600",
  },
  tr: {
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "12px",
    textAlign: "left",
  },
  editButton: {
    padding: "6px 12px",
    marginRight: "8px",
    backgroundColor: "#52c41a",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 12px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
