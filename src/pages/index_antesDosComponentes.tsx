//Esse arquivo é de como ficou o meu projeto do task dashboard com banco Firebase antes da componentização. Use ele como estudo, para saber como criar um projeto antes de componentizar.

import { useState, useEffect } from "react";
import Tarefa from "../core/Tarefa"; //Importei a classe Tarefa que está na pasta src/core que usaremos.
import ColecaoTarefa from "../backend/db/ColecaoTarefa"; //Importamos a ColecaoTarefa.ts pois é o arquivo que executa as regras do backend.
import TarefaRepositorio from "../core/TarefaRepositorio"; //Importamos TarefaRepositorio porque é o arquivo que cria as regras do backend.

export function HomeOld() {
  const repo: TarefaRepositorio = new ColecaoTarefa() //A const repo deve se comportar como o 'TarefaRepositorio' manda, pois é nele que temos as funções 'salvar', 'excluir' e 'obterTodos'. Já 'new ColecaoTarefa' está criando uma instância dessa classe que se conecta com as "regras" do back. OBS: resumindo, estamos criando instâncias da classe ColecaoTarefa que usa TarefaRepositorio para conversar do seu front com o back.

  const [id, setId] = useState(''); //Estado para guardar o que é digitado no input ID.
  const [descricao, setDescricao] = useState(''); //Estado para guardar o que é digitado no input descrição.
  const [data, setData] = useState(''); //Estado para guardar o que é digitado no input dataLimite.
  const [concluido, setConcluido] = useState(false); //Estado para guardar o status da tarefa, o valor inicial é falso.
  const [tarefas, setTarefas] = useState<Tarefa[]>([]); //Estado criado para guardar as tarefas que virem do banco de dados. O <Tarefa[]> quer dizer que só será aceito um Array onde cada ítem segue o modelo da classe "Tarefa". E o '[]' no fim quer dizer que começa com uma lista vazia.
  const [filtro, setFiltro] = useState<'todas' | 'concluidas' | 'pendentes'>('todas');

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

  async function salvarTarefa() {
    const dataEmNumero = new Date(data).getTime(); //Transforma a string do input 'dataLimite' em milissegundos (number). (Precisamos dessa conversão pq em Tarefa.ts o 'dataLimite' pede tipo 'number').

    // 2. AQUI ENTRA A CORREÇÃO DO ID:
    // Se o estado 'id' estiver vazio (''), ele vira 'null'. 
    // Se tiver um ID real (de uma edição), ele mantém o ID.
    const idFinal = (id && id.trim() !== '') ? id : null;

    const tarefaParaSalvar = new Tarefa(idFinal, descricao, dataEmNumero, concluido); //Para salvar DEVEMOS montar a 'classe Tarefa' usando os estados que criamos acima, que correspondem aos mesmos dados da classe em Tarefa.ts.

    await repo.salvar(tarefaParaSalvar); //Repo possui a função 'salvar' que criamos no Tarefa.ts, estamos usando nela a const 'tarefaParaSalvar' declarada acima que 'monta' a classe new Tarefa.

    setId(''); //Limpamos o campo id.
    setDescricao('');
    setData('');
    await obterTodos(); //Atualiza a lista.
  } //Função criada para salvar tarefa, seja ela nova ou editada do banco de dados. Note que temos como parâmetro o objeto 'tarefa'. Isso será passado via props para 'Formulario.tsx'. Que lá vai usar isso no onClick do botão "Salvar" ou "Alterar", e teremos um novo cliente.

  async function excluirTarefa(tarefa: Tarefa) {
    
    await repo.excluir(tarefa); //repo usa a função ".excluir()" contida nela, e como parâmetro passamos o objeto tarefa para ela funcionar.
    await obterTodos(); //Invocamos obterTodos porque ela renderiza a tela novamente após a exclusão.
  }

  function prepararEdicao(tarefa: Tarefa) {
    setId(tarefa.id ?? ''); //tarefa já possui id? Se sim coloca o ID no estado (para o 'salvarTarefa' saber que é edição).
    setDescricao(tarefa.descricao); //Coloca a descrição da 'tarefa' (que é a descrição que vc criou pra tarefa) no input.

    const dataFormatada = new Date(tarefa.dataLimite).toISOString().split('T')[0];
    setData(dataFormatada); //A data precisa voltar para o formato 'yyyy-MM-dd' que o <input type="date"> entende.

    setConcluido(tarefa.concluido);
  }

  async function alterarStatus(tarefa: Tarefa) {
     await repo.concluirOuNaoConcluir(tarefa); //repo usa a função ".concluirOuNaoConcluir()" contida nela, e como parâmetro passamos o objeto tarefa para ela funcionar.
     console.log(tarefa.concluido);
     await obterTodos(); //Atualizamos a tela.
  }

  return (
    <>
    <div className={`flex flex-col`}>
      <h1 className={`text-4xl font-bold mb-4`}>Aqui teremos a tabela e o formulário.</h1>

      <div className={`flex flex-row mb-4`}>
      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 mr-2 cursor-pointer ${filtro === 'todas' ? `bg-yellow-400` : `bg-gray-400`}`} onClick={()=> setFiltro('todas')}>Todas</button>

      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 mr-2 cursor-pointer ${filtro === 'concluidas' ? `bg-orange-400` : `bg-gray-400`}`} onClick={()=> setFiltro('concluidas')}>Concluídas</button>

      <button className={`mt-5 border-2 border-black px-2 py-0 rounded-md font-bold w-25 cursor-pointer ${filtro === 'pendentes' ? `bg-red-400` : `bg-gray-400`}`} onClick={()=> setFiltro('pendentes')} >Pendentes</button>
      </div>

      <label className={`mx-2 font-medium`}>Id</label>
      <input className={`border-2 border-gray-500 rounded-md mx-2 mb-2 max-w-xs bg-gray-300`} placeholder="Id opcional" type="text" value={id} onChange={e=> setId(e.target.value)}/>

      <label className={`mx-2 font-medium`}>Descricão da Tarefa</label>
      <input className={`border-2 border-gray-500 rounded-md mx-2 mb-2 max-w-xs bg-gray-300`} placeholder="Descrição da tarefaa" type="text" value={descricao} onChange={e => setDescricao(e.target.value)}/>

      <label className={`mx-2 font-medium`}>Data Limite</label>
      <input className={`border-2 border-gray-500 rounded-md mx-2 mb-2 max-w-xs bg-gray-300`} placeholder="Data Limite" type="date" value={data} onChange={e => setData(e.target.value)}/>

      <button className={`mt-5 border-2 border-black px-2 py-1 mb-10 rounded-md bg-emerald-400 font-bold max-w-xs`} onClick={salvarTarefa}>{id ? 'Alterar Tarefa': 'Criar Tarefa'}</button>

      <table>
        <thead className={`bg-blue-100 h-10`}>
          <tr>
            <th>Id</th>
            <th>Descrição da tabela</th>
            <th>Data limite</th>
            <th>Concluido</th>
          </tr>
        </thead>
        <tbody>
          {tarefasExibidas.map(tarefa =>(
             <tr className={tarefa.concluido ? 'bg-green-500' : 'bg-gray-200'} key={tarefa.id}>
             <td>{tarefa.id}</td>
             <td className="font-medium">{tarefa.descricao}</td>
             <td className={`px-3`}>{new Date(tarefa.dataLimite).toLocaleDateString('pt-BR')}</td>
             <td>
                <button onClick={() => alterarStatus(tarefa)} className={`border-2 border-gray-400 bg-white rounded-md px-1 cursor-pointer mr-4`}>{tarefa.concluido ? '✅' : '❌'}</button>

                <button onClick={() => excluirTarefa(tarefa)} className={`rounded-md px-2 cursor-pointer bg-white border-2 border-red-500 font-bold mr-4`}>Remover</button>
                
                <button onClick={() => prepararEdicao(tarefa)} className={`rounded-md px-2 cursor-pointer bg-gray-400 border-2 border-black font-bold`}>Editar</button>
             </td>
           </tr>
          ))}
        </tbody>
      </table> {/*OBS: Note que no que seria o 'tarefa.dataLimite' nós passamos new Date(..) para converter a data de milissegundos para data normal / / /.*/}
      {filtro === 'concluidas' && tarefasExibidas.length === 0 ? <p className={`p-4 font-medium`}>Sem tarefa concluída, Mãos à obra!</p> : null}
    </div>
    </>
  );
}
