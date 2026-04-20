import { useState, useEffect } from "react";
import Tarefa from "../core/Tarefa"; //Importei a classe Tarefa que está na pasta src/core que usaremos.
import ColecaoTarefa from "../backend/db/ColecaoTarefa"; //Importamos a ColecaoTarefa.ts pois é o arquivo que executa as regras do backend.
import TarefaRepositorio from "../core/TarefaRepositorio"; //Importamos TarefaRepositorio porque é o arquivo que cria as regras do backend.
import Layout from "../components/Layout"; //Importamos Layout.tsx pois é o componente que agrupará os outros componentes fragmentos do projeto. 
import Botao from "../components/Botao"; //Importamos Botao.tsx pois ele será aninhado dentro de Layout.
import Formulario from "../components/Formulario"; //Importamos Formulario.tsx pois ele será aninhado dentro de Layout.
import Tabela from "../components/Tabela"; //Importamos Tabela.tsx pois ele será aninhado dentro de Layout. 

export default function Home() {
  const repo: TarefaRepositorio = new ColecaoTarefa() //A const repo deve se comportar como o 'TarefaRepositorio' manda, pois é nele que temos as funções 'salvar', 'excluir' e 'obterTodos'. Já 'new ColecaoTarefa' está criando uma instância dessa classe que se conecta com as "regras" do back. OBS: resumindo, estamos criando instâncias da classe ColecaoTarefa que usa TarefaRepositorio para conversar do seu front com o back.

  const [tarefas, setTarefas] = useState<Tarefa[]>([]); //Estado criado para guardar as tarefas que virem do banco de dados. O <Tarefa[]> quer dizer que só será aceito um Array onde cada ítem segue o modelo da classe "Tarefa". E o '[]' no fim quer dizer que começa com uma lista vazia.
  const [tarefa, setTarefa] = useState<Tarefa>(Tarefa.vazio()); //Esse estado serve para garantir que quando alguém abrir o form para uma nova tarefa, os campos não venham com "lixo" de uma edição anterior, ou para que os campos fiquem vazios. Mas também serve para levar uma tarefa para a "edição". O 'Tarefa.vazio()' está sendo chamado do arquivo Tarefa.ts quando criamos esse facilitador, pra evitar de limpar de outra forma.
  const [filtro, setFiltro] = useState<'todas' | 'concluidas' | 'pendentes'>('todas'); //Estado que para os filtros da tabela.
  const [visivel, setVisivel] = useState<'formulario' | 'tabela'>('formulario'); //Estado que guarda a visualização do formulário e da tabela, o valor inicial está setado 'tabela'. Usamos Union Type(TypeScript) para restringir os valores de estado para somente 'tabela' e 'form'. Fazer isso evita erros de digitação que geram bugs. OBS: Estamos usando SPA aqui, pois n trocamos URL ao mudar de form pra tabela e etc.

  const [concluido, setConcluido] = useState(false); //Estado para guardar o status da tarefa, o valor inicial é falso.

  const tarefasExibidas = tarefas.filter(tarefa => {
    if(filtro === 'concluidas') return tarefa.concluido //Se filtro for igual a concluidas.
    if(filtro === 'pendentes') return !tarefa.concluido
    return true //Se for 'todas', mostra tudo.
  }); //Isso é para os botões que filtrarão a lista.

  async function obterTodos() { //Função que busca no Firebase e atualiza a tela.
      await repo.obterTodos().then(setTarefas); //Usamos repo para buscar a função 'obterTodos()' que está no arquivo Tarefa.ts, e nele passamos '.then() porque leva certo tempo até que chegue a resposta, e nele o setTarefas que vai inserir as tarefas no estado tarefas.
  }

  useEffect(() => { //Usaremos useEffect para ativar a função que busca a lista assim que que a tela inicia.
    obterTodos(); //Busca do banco todas as tarefas.
  }, []) //Usamos [] para buscar apenas uma vez.

  async function salvarTarefa(tarefa: Tarefa) { // Agora ela recebe a tarefa do formulário
    await repo.salvar(tarefa);
    setVisivel('tabela'); // Volta para a tabela após salvar
    obterTodos();
  } //Função criada para salvar tarefa, seja ela nova ou editada do banco de dados. Note que temos como parâmetro o objeto 'tarefa'. Isso será passado via props para 'Formulario.tsx'. Que lá vai usar isso no onClick do botão "Salvar" ou "Alterar", e teremos um novo cliente.

  async function excluirTarefa(tarefa: Tarefa) {
    
    await repo.excluir(tarefa); //repo usa a função ".excluir()" contida nela, e como parâmetro passamos o objeto tarefa para ela funcionar.
    await obterTodos(); //Invocamos obterTodos porque ela renderiza a tela novamente após a exclusão.
  }

  async function alterarStatus(tarefa: Tarefa) {
     await repo.concluirOuNaoConcluir(tarefa); //repo usa a função ".concluirOuNaoConcluir()" contida nela, e como parâmetro passamos o objeto tarefa para ela funcionar.
     console.log(tarefa.concluido);
     await obterTodos(); //Atualizamos a tela.
  }

  function tarefaSelecionada(tarefa: Tarefa) {
      setTarefa(tarefa); //Usamos setTarefa que é a função que leva uma tarefa para a edição. o (tarefa) nele faz com que o botão saiba qual tarefa editar. Na real, estamos mandando o setTarefa para o componente da Tabela.tsx que lá o usará no botão 'editar' para mandar uma tarefa para edição. 
      setVisivel('formulario'); //Usamos isso para que assim que o botão "editar" mande o usuário para o form, que seja mostrado o form na tela.
  } //Função criada para ativar botão de "editar" tarefa, que será passado para "Tabela.tsx" via props. Passamos (tarefa: Tarefa) como parâmetro para que lá na tabela o React saiba qual tarefa editar.

  function novaTarefa() { //OBS: Essa acontece ao mesmo tempo e é irmã de 'TarefaSelecionada'.
    setTarefa(Tarefa.vazio()) //Isso é o que deixa os campos do formulario vazios quando você inicia um novo form.
    setVisivel('formulario') //Isso é para que seja renderizado o form assim que for limpos os campos.
  } //Essa função serve para limpar dos campos do form os dados da edição anterior. O 'Tarefa.vazio()' está sendo chamado do arquivo Tarefa.ts quando criamos esse facilitador. OBS: Ela acontece no momento em que você clica em editar.

  return (
    <>
    <div className={`flex flex-col`}>
      <Layout titulo="Projeto Dashboard de Tarefas com Firebase">
      <div className={`flex flex-row mb-4`}>
      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 mr-2 cursor-pointer ${filtro === 'todas' ? `bg-yellow-400` : `bg-gray-400`}`} onClick={()=> setFiltro('todas')}>Todas</button>

      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 mr-2 cursor-pointer ${filtro === 'concluidas' ? `bg-orange-400` : `bg-gray-400`}`} onClick={()=> setFiltro('concluidas')}>Concluídas</button>

      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 cursor-pointer ${filtro === 'pendentes' ? `bg-red-400` : `bg-gray-400`}`} onClick={()=> setFiltro('pendentes')} >Pendentes</button>
      </div>

        {visivel === 'tabela'? ( //Se o estado visível for 'tabela' renderize abaixo o componente <Botao/> e <Tabela/>
          <>
          <div className={`flex flex-col`}>
          <Botao className="cursor-pointer" cor="blue" onClick={novaTarefa}>Nova tarefa</Botao> {/*Esse botão é o que abre o formulário para criar uma tarefa nova. Ele faz isso invcando 'novaTarefa' que altera a visualização de setVisivel para 'formulario'.*/}
        </div>

        <Tabela tarefas={tarefasExibidas} tarefaSelecionada={tarefaSelecionada} tarefaExcluida={excluirTarefa}
        status={alterarStatus}/>
          </>
        ) : ( //Se o estado visível for 'formulario' renderize abaixo o componente <Formulario/>
          <Formulario tarefa={tarefa} cancelado={() => setVisivel('tabela')} tarefaMudou={salvarTarefa} /> 
        )} {/*Note que passamos para Formulario a prop 'tarefa={tarefa}', isso porque é ele que usará esse estado tarefa para preencher os campos do input com os dados da tarefa no modo editar.*/}
        </Layout>

      {filtro === 'concluidas' && tarefasExibidas.length === 0 ? <p className={`p-4 font-medium`}>Sem tarefa concluída, Mãos à obra!</p> : null} {/*Mostra um aviso se o botão 'concluídas' estiver ativo e não tiver nenhuma tarefa concluída.*/}

      {filtro === 'todas' && tarefasExibidas.length === 0 ? <p className={`p-4 font-medium`}>Sem tarefas, Adicione uma!</p> : null} {/*Mostra um aviso se o botão 'todas' estiver ativo e não tiver nenhuma tarefa criada.*/}

      {filtro === 'pendentes' && tarefasExibidas.length === 0 ? <p className={`p-4 font-medium`}>Sem tarefas pendentes, Adicione uma!</p> : null} {/*Mostra um aviso se o botão 'pendentes' estiver ativo e não tiver nenhuma tarefa pendente.*/}
    
    </div>
    </>
  );
}
