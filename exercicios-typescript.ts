// EXERCICIO 01
interface calcularIMCProps{
  readonly peso: number;
  readonly altura: number;
}

function calcularIMC({peso, altura}: calcularIMCProps): number{
  const result = peso / (altura * altura);
  return parseFloat(result.toFixed(2));
}

// EXERCICIO 02

interface formatarNomeProps {
  nome: string;
  sobrenome?: string;
}

function formatarNome({nome, sobrenome}: formatarNomeProps): string{
  return nome + (sobrenome ? ` ${sobrenome} ` : '');
}

// EXERCICIO 03
interface verificarMaioridadeProps {
  idade: number;
}

function verificarMaioridade(props: verificarMaioridadeProps): boolean { 
  if(props.idade >= 18){
    return true;
  }else{
    return false
  }
}

// EXERCICIO 04

interface Produto{
  id: string;
  nome: string;
  preco: string;
  descricao?: string;
}

function formatarProduto(produto: Produto): string {
    const id = produto.id;
    const nome = produto.nome;
    const preco = produto.preco;
    const descricao = produto.descricao

    const result = `ID: ${id} \n Nome: ${nome} \n Preco: ${preco} \n Descricao: ${descricao ? descricao : ''}`;

    return result
}

// EXERCICIO 05
interface Pares{
  numeros: number[]
}

function filtrarPares(pares: Pares): number[]{
  const result = pares.numeros.filter(num => num % 2 === 0);

  return result;
}

// EXERCICIO 06
type UnidadeTemperatura = "celsius" | "fahrenheit";

function converterTemperatura(valor: number, unidade: UnidadeTemperatura): number {
  if (unidade === "celsius") {
    return (valor * 9/5) + 32;
  }
  return (valor - 32) * 5/9;
}

// EXERCICIO 07
function contarOcorrencias<T>(array: T[], elemento: T): number {
  return array.filter((item) => item === elemento).length;
}

// EXERCÍCIO 8

interface Aluno {
  nome: string;
  notas: number[];
  matricula: string;
}

function calcularMedia(aluno: Aluno): number {
  const soma = aluno.notas.reduce((acc, n) => acc + n, 0);
  return soma / aluno.notas.length;
}

// EXERCÍCIO 9

type ApiResponse<T> = {
  sucesso: boolean;
  dados: T | null;
  erro: string | null;
};

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

function buscarUsuarios(): ApiResponse<Usuario> {
  return {
    sucesso: true,
    dados: {
      id: 1,
      nome: "Bernardo Rocha",
      email: "bernardo@email.com",
    },
    erro: null,
  };
}

// EXERCICIO 10

import { useMemo, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

interface ListaTarefasProps {
  tarefas: Tarefa[];
  onToggle: (id: number) => void;
}

export default function ListaTarefas({ tarefas, onToggle }: ListaTarefasProps) {
  const [filtro, setFiltro] = useState<"todas" | "pendentes" | "concluidas">(
    "todas",
  );

  const tarefasFiltradas = useMemo(() => {
    if (filtro === "pendentes") {
      return tarefas.filter((t) => !t.concluida);
    }
    if (filtro === "concluidas") {
      return tarefas.filter((t) => t.concluida);
    }
    return tarefas;
  }, [tarefas, filtro]);

  return (
    <View style={{ padding: 16, gap: 12 }}>
      {/* Filtros */}
      <View style={{ flexDirection: "row", gap: 8 }}>
        <TouchableOpacity onPress={() => setFiltro("todas")}>
          <Text style={{ fontWeight: filtro === "todas" ? "700" : "400" }}>
            Todas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFiltro("pendentes")}>
          <Text style={{ fontWeight: filtro === "pendentes" ? "700" : "400" }}>
            Pendentes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFiltro("concluidas")}>
          <Text style={{ fontWeight: filtro === "concluidas" ? "700" : "400" }}>
            Concluídas
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      {tarefasFiltradas.map((tarefa) => (
        <TouchableOpacity
          key={tarefa.id}
          onPress={() => onToggle(tarefa.id)}
          style={{
            padding: 12,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              textDecorationLine: tarefa.concluida ? "line-through" : "none",
              opacity: tarefa.concluida ? 0.6 : 1,
            }}
          >
            {tarefa.titulo}
          </Text>
        </TouchableOpacity>
      ))}

      {tarefasFiltradas.length === 0 && (
        <Text>Nenhuma tarefa encontrada.</Text>
      )}
    </View>
  );
}