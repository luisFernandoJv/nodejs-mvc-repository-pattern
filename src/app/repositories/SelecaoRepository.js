import { resolve } from "node:dns";
import { consulta } from "../database/conexao.js";
import { rejects } from "node:assert";

class SelecaoRepository {
  //CRUD

  create(selecao) {
    const sql = "INSERT INTO selecoes SET ?;";
    return consulta(sql, selecao, "Não foi possivel criar");
  }
  findAll() {
    const sql = "SELECT * FROM selecoes;";
    return consulta(sql, "Não foi possivel Localizar");
  }
  findById(id) {
    const sql = "SELECT * FROM selecoes WHERE id=?;";
    return consulta(sql, id, "Não foi possivel Localizar");
  }
  update(selecao, id) {
    const sql = "UPDATE selecoes SET ? WHERE id=?;";
    return consulta(sql, [selecao, id], "Não foi possivel atualizar");
  }
  delete(id) {
    const sql = "DELETE FROM selecoes WHERE id=?;";
    return consulta(sql, id, "Não foi possivel deletar");
  }
}

export default new SelecaoRepository();
