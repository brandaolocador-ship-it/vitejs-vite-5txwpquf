import { useState, useEffect } from "react";
import instrutorDAO from "./dao/instrutorDAO";
import InstrutorForm from "./components/InstrutorForm";
import InstrutorList from "./components/InstrutorList";

export default function App() {
  const [instrutores, setInstrutores] = useState([]);
  const [instrutorEditando, setInstrutorEditando] = useState(null);

  useEffect(() => {
    setInstrutores(instrutorDAO.listar());
  }, []);

  function atualizarLista() {
    setInstrutores(instrutorDAO.listar());
    setInstrutorEditando(null);
  }

  function handleExcluir(id) {
    instrutorDAO.excluir(id);
    atualizarLista();
  }

  return (
    <div style={{ padding: "20px" }}>
      <InstrutorForm
        instrutorEditando={instrutorEditando}
        onSalvar={atualizarLista}
      />

      <InstrutorList
        instrutores={instrutores}
        onEditar={setInstrutorEditando}
        onExcluir={handleExcluir}
      />
    </div>
  );
}

