import {useState, useEffect} from "react";
import Botao from "./Botao"; //Importamos o Botao.tsx, pois o usuaremos no formulário.
import Tarefa from "../core/Tarefa"; //Importamos o componente Tarefa.ts, pois precisaremos das suas regras.
import Entrada from "../components/Entrada"; //Importamos o componente Entrada.tsx pois ele é o que nos permitirá criar os inputs 'id', 'descricao' e 'data', pois ele é o molde dos inputs.

interface propsFormulario {
    tarefa: Tarefa //Precisamos da classe Tarefa.
    tarefaMudou?: (tarefa: Tarefa) => void //Prop opcional. É a função que envia a nova Tarefa completa de volta para o banco de dados quando clicamos em "Salvar". OBS: Ele recebe de index.tsx a função 'salvarTarefa'.
    cancelado?: () => void //Propriedade opcional que recebe de index.tsx a prop 'cancelado' que permitirá com o botão, alternar do formulário para a tabela. OBS: Ele recebe a função 'setVisivel' de index.tsx que altera o estado entre form e tabela.
}

export default function Formulario(props: propsFormulario) {
    const [id, setId] = useState(''); //Estado para guardar o que é digitado no input ID.
    const [descricao, setDescricao] = useState(''); //Estado para guardar o que é digitado no input descrição.
    const [data, setData] = useState(''); //Estado para guardar o que é digitado no input dataLimite.
    const [concluido, setConcluido] = useState(false); //Estado para guardar o status da tarefa, o valor inicial é falso.

    function formatarDataParaInput(ms: number) {
        if (!ms) return ''
        const d = new Date(ms)
        // d.toLocaleDateString('en-CA') retorna "YYYY-MM-DD" respeitando o fuso local!
        return d.toLocaleDateString('en-CA') 
    } //Função para converter o número (ms) do Firebase para o formato do input (YYYY-MM-DD)

    useEffect(() => { //Usaremos isso para ouvir a mudança no estado 'tarefa' que está no index.tsx. Quando clicar no botão de 'editar' da tabela, vai acionar esse estado no index, e de lá somos avisados aqui que terá uma edição.
        setId(props.tarefa?.id ?? ''); //Se a tarefa tiver id é edição e os inputs ficam preenchidos, se n é nova tarefa e os campos ficam vazios.
        setDescricao(props.tarefa?.descricao ?? ''); //Se a tarefa tiver descricão é edição e os inputs ficam preenchidos, se n é nova tarefa e os campos ficam vazios.
        setData(formatarDataParaInput(props.tarefa?.dataLimite)); //Se a tarefa tiver uma data é edição e os inputs ficam preenchidos, se n é nova tarefa e os campos ficam vazios. 
        setConcluido(props.tarefa?.concluido ?? false) //Aqui diz que toda tarefa nova vem desmarcada, ou seja concluído false.
    }, [props.tarefa]) //O 'vigia' foca na tarefa que vem do Index. Temos a dependência 'props.tarefa', se isso for 'mexido' no index.tsx somos avisado aqui em Formulario, e isso ativa os códigos do useEffect.
    
    return(
        <div>
            {id ? (
                <Entrada 
                somenteLeitura
                texto="Id"
                valor={id}
                className="mb-4" />
            ) : false} {/*Aqui temos uma render condicional, se o 'id' estiver setado renderizamos essa "Entrada", se não, retorna false (o que quer dizer que se n tem id é pq n tem tarefa pra ser editada). OBS: Isso se dará ao clicar em editar cliente, nesse caso já tem 'id' e cai nesse caso.*/} {/*Note que essa primeira instância de <Entrada/> representa o input Id. Note que passamos 'somenteLeitura' para impedir que o 'id' seja editado quando uma tarefa for para a edição.  */}

            <Entrada
            texto="Descrição da Tarefa"
            valor={descricao}
            valorMudou={setDescricao} 
            className="mb-4"/> {/*Essa representa o campo 'descricao'. Note que o valor dessa entrada input é o estado 'descricao' que pode ser vazio se for tarefa nova, ou a descrição da tarefa se for um que já veio do banco. Note que a prop 'valorMudou' envia {setDescricao}, lá em Entrada.tsx, ela captura o que foi digitado no input, e quando isso vem pra cá é usado para alterar o estado e mostrar o digito na tela.*/}

            <Entrada 
            texto="Data Limite"
            tipo="date"
            valor={data}
            valorMudou={setData}
            className="mb-4" /> {/*Essa representa o campo 'data'. Note que o valor dessa entrada input é o estado 'data' que pode ser vazio se for tarefa nova, ou a data da tarefa se for um que já veio do banco. Note que a prop 'valorMudou' envia {setData}, lá em Entrada.tsx, ela captura o que foi digitado no input, e quando isso vem pra cá é usado para alterar o estado e mostrar o digito na tela.*/}

            <div className="flex justify-end smt-7 pt-4 pb-2">
                <Botao cor="blue" className="mr-2" onClick={() => {// Converte a string "YYYY-MM-DD" para milissegundos.
                const dataEmMilissegundos = data ? new Date(data).getTime() : 0
                    
                props.tarefaMudou?.(new Tarefa(id, descricao, dataEmMilissegundos, concluido))}}> {/*Note no onClick, que estamos passando a 'prop.tarefaMudou (que trás a função salvarTarefa do index' que indica que salvamos uma tarefa nova ou uma editada, precisamos do 'new Tarefa()' para montar a tarefa com 'id', 'descricao', 'data' e 'concluido' e mandar para o Firebase.*/}
                    {id ? 'Alterar' : 'Salvar'} {/*Condição que diz: Se tiver id/modo edição então o nome do botão será 'Alterar' se não tiver id o nome será 'Salvar'. */}
                </Botao>
                <Botao onClick={props.cancelado}> {/*Note o onClick aqui, ele recebe a prop 'cancelado (que recebe a função que alterna a visualização para o formulário)' vindo de index.tsx para cá, e isso vai ativar a alternância do Fomulário para a tabela.*/}
                    Cancelar
                </Botao>
            </div>
        </div>
    )
}