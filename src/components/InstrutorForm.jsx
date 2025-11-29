import { useState, useEffect } from "react";
import instrutorDAO from "../dao/instrutorDAO";

export default function InstrutorForm({ instrutorEditando, onSalvar }) {
  const [form, setForm] = useState({
    nome: "",
    especialidade: "",
    email: "",
    cpf: "",
    telefone: "",
    endereco: "",
  });

  useEffect(() => {
    if (instrutorEditando) {
      setForm(instrutorEditando);
    } else {
      setForm({
        nome: "",
        especialidade: "",
        email: "",
        cpf: "",
        telefone: "",
        endereco: "",
      });
    }
  }, [instrutorEditando]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (instrutorEditando) {
      instrutorDAO.atualizar(instrutorEditando.id, form);
    } else {
      instrutorDAO.salvar(form);
    }

    onSalvar();
    setForm({
      nome: "",
      especialidade: "",
      email: "",
      cpf: "",
      telefone: "",
      endereco: "",
    });
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>{instrutorEditando ? "Editar Instrutor" : "Cadastrar Instrutor"}</h2>

      <input
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        name="especialidade"
        placeholder="Especialidade"
        value={form.especialidade}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        name="email"
        type="email"
        placeholder="E-mail"
        value={form.email}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        name="cpf"
        placeholder="CPF"
        value={form.cpf}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        name="telefone"
        placeholder="Telefone"
        value={form.telefone}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        name="endereco"
        placeholder="Endereço"
        value={form.endereco}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <button type="submit" style={styles.button}>
        Salvar
      </button>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: "600px",
    margin: "0 auto 40px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1677ff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
