//Imagine que você está construindo um sistema e ainda não decidiu se vai usar Firebase, MongoDB ou apenas salvar tudo em um arquivo de texto. O TabelaRepositorio é o documento que diz: "Não importa qual banco de dados vamos usar, ele PRECISA ter essas funções funcionando desse jeito". OBS: Esse é o arquivo que cria as "regras de backend". Isso é um dos conceitos mais importantes da Arquitetura de Software.

import Tarefa from "./Tarefa"; //Importamos o arquivo Tarefa.ts.

export default interface TabelaRepositorio {
    salvar(tarefa: Tarefa): Promise<Tarefa> //Você envia uma tarefa e tem a 'Promise' que o banco te devolverá a tarefa salva (te devolverá ela com um id do banco se você não passar nenhuma no envio). 
    excluir(tarefa: Tarefa): Promise<void> //Você envia uma tarefa para deletar e tem a 'Promise' de que não será retornado nada <void>. Apenas retornará a confirmação que "está feito".
    obterTodos(): Promise<Tarefa[]> //O TypeScript entende que o banco vai te devolver um Array (vetor) contendo vários objetos Tarefa. Isso porque você usou o [].
    concluirOuNaoConcluir(tarefa: Tarefa): Promise<Tarefa> //Você envia uma tarefa e tem a 'Promise' que o banco devolverá a tarefa com o valor de 'concluido = true' ou 'concluido = false' criando uma alternância. 
} //Aqui estamos exportando essas 3 funções.

//Assim como o arquivo "Tarefa.ts" da pasta core que é responsável por criar as regras do objeto "Tarefa", esse arquivo aqui é responsável por criar as regras do backend.