import Tarefa from "../core/Tarefa"; //Importamos o arquivo 'Tarefa.ts' que é o "Core" da nossa aplicação. Pois para renderizar a tabela precisaremos dos dados do cliente.
interface propsTabela {
   tarefas: Tarefa[] //Estamos dizendo ao TypeScript que o que ele vai receber aqui é a lista completa de tarefas vindas de index.tsx para cá. Por isso o [] no fim.
   tarefaSelecionada? : (tarefa: Tarefa) => void //O TypeScript não está apenas pedindo um dado como um (número ou um texto), ele está pedindo uma ação (função) que o "index.tsx" vai mandar para a "Tabela.tsx". o "?" que significa opcional, ou seja, se você n passar uma ação de "selecionar" no index.tsx, a tabela vai funcionar mas o botão de editar n fará nada. OBS: O (tarefa: Tarefa) promete entregar um objeto do tipo 'Tarefa' como presente.
   tarefaExcluida? : (tarefa: Tarefa) => void //TypeScript está pedindo uma função vinda de index.tsx para cá, essa função a de 'excluirTarefa'. É opcional porque sem ela a tabela funciona, mas não dará para excluir.
   status? : (tarefa: Tarefa) => void
}

export default function Tabela(props: propsTabela) {
    function renderizarCabecalho() {
        return(
            <tr>
                <th>Id</th>
                <th>Descricao da Tabela</th>
                <th>Data Limite</th>
                <th>Concluido</th>
            </tr>
        )
    } //Criamos essa função para não poluir tanto a renderização abaixo. Essa é responsável pelo cabeçalho.

    function renderizarDados() {
        return props.tarefas?.map((tarefa, i) => {
            //Aqui o "?" (Optional Chaining) evita erro se a lista estiver vazia ou nula, se não tiver isso e a lista vier vazia o js trava. "tarefa" é um 'ítem' de tarefas. "i" é o índice do tarefa.
            //Executamos o 'map' para cada tarefa encontrada, e transformamos ela na renderização abaixo.
            return(
             <tr className={tarefa.concluido ? 'bg-green-500' : 'bg-gray-200'} key={tarefa.id}>
             <td className={`px-3`}>{tarefa.id}</td>
             <td className="font-medium">{tarefa.descricao}</td>
             <td className={`px-3`}>{new Date(tarefa.dataLimite).toLocaleDateString('pt-BR')}</td>
             <td>
                <button onClick={() => props.status?.(tarefa)} className={`border-2 border-gray-400 bg-white rounded-md px-1 cursor-pointer mr-4`}>{tarefa.concluido ? '✅' : '❌'}</button>

                <button onClick={() => props.tarefaExcluida?.(tarefa)} className={`rounded-md px-2 cursor-pointer bg-white border-2 border-red-500 font-bold mr-4`}>Remover</button>
                
                <button onClick={() => props.tarefaSelecionada?.(tarefa)} className={`rounded-md px-2 cursor-pointer bg-gray-400 border-2 border-black font-bold`}>Editar</button>
             </td>
           </tr>
            )
        })
    }

    return(
        <div className={`flex`}>
        <table className={`bg-blue-100`}>
        <thead className={`h-12`}>
          {renderizarCabecalho()} {/*Renderizamos somente o cabeçalho com essa função.*/}
        </thead>
        <tbody>
          {renderizarDados()} {/*Renderizamos somente o tbody com essa função.*/}
        </tbody>
        </table>
        </div>
    )
}