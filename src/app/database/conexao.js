import mysql from "mysql2";
import "dotenv/config";

const conexao = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

conexao.connect((err) => {
  if (err) {
    console.error("Erro ao conectar no banco:", err);
  } else {
    console.log("Conexão com banco de dados realizada com sucesso!");
  }
});

/**
 * ela executa um código sql ou sem valores
 * @param{string} sql instrução sql a ser executada
 * @param{string=id | [selecao, id]} valores a serem passado para sql
 * @param{*} mensagemReject mensagem a ser exibida
 * @returns objeto da Promise
 */

export const consulta = (sql, valores = "", mensagemReject) => {
  return new Promise((resolve, reject) => {
    conexao.query(sql, valores, (error, result) => {
      if (error) {
        return reject(mensagemReject);
      }
      const row = JSON.parse(JSON.stringify(result));
      return resolve(row);
    });
  });
};

export default conexao;
