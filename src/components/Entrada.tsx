//Esse componente representa os inputs que serão usados no projeto (id, descricao, dataLimite). Na real nós criaremos somente um "molde" ou modelo de input aqui, esse modelo terá suas regras do TypeScript. E nós só "teremos vários inputs" quando criarmos instâncias de <Entrada/> no Formulário.
interface propsEntrada { //Usando TypeScript passamos para Entrada.tsx as propriedades que ele pode receber via props.
   tipo?: 'text'|'number'|'date' //Receberá a propriedade tipo tendo 3 opções: text, number ou date.
   texto: string //Receberá a propriedade texto de Formulario.tsx com o valor sendo uma string. OBS: Isso serve para passar os nomes dos campos (descricao ou dataLimite).
   valor: any //Receberá qualquer outra prop.
   className?: string //Receberá propriedades css vindas do Pai Formulario no tipo string. É opcional.
   somenteLeitura? : boolean //Propriedade opcional usada para definir se um campo vai ser editável ou não, ex: Queremos que o 'id' nunca seje editado. Por isso o campo (ID) definido com 'somenteLeitura = true', pois esse user viria do banco de dados. O boolean só serve para dizer que isso tudo é true ou false. OBS: Se quiser que um campo n seja editável use isso.
   valorMudou?: (valor: any) => void //Função (callback) que Entrada.tsx (Filho) usa para avisar o pai (Formulario.tsx) que o usuário digitou alguma coisa. O "?" diz que é opcional. (valor: any) indica o que o usuário digitou no input (nome ou número), e na verdade esse valor são funções 'setDescricao' e 'setData' que vieram de Formulario.tsx via prop para cá e que serão usadas para alterar os estados 'descricao' e 'data' lá no Pai. void é padrão.
}

export default function Entrada(props: propsEntrada) {
    return(
        <div className={`flex flex-col ${props.className}`}>
            <label className={`mb-2`}>
                {props.texto} {/*Isso é o que dará nome ao Label do input ex: Descricao da Tarefa, Data Limite.*/}
            </label>
            <input 
            type={props.tipo ?? 'text'}
            value={props.valor}
            readOnly={props.somenteLeitura}
            onChange={e => props.valorMudou?.(e.target.value)}
            className={`border-2 border-gray-500 rounded-md mx-2 mb-2 max-w-xs bg-gray-300`}
             /> {/*No type temos uma condição que diz: Se n tiver a props.tipo vindo de Formulario.tsx para cá, então o type é "string".*/} {/*No value temos 'prop.valor' que é o 'estado' que armazena o dígito do input que vem de Formulario.tsx para cá.*/} {/*No readOnly temos 'props.somenteLeitura' que quer dizer: Já que somenteLeitura é opcional, se isso for passado para uma instância de Entrada ex: <Entrada somenteLeitura/> esse campo não será editável.*/} {/*No onChange temos {e => props.valorMudou?..} isso no input é o que vai avisar o Pai(Formulario.tsx) que foi inserido um valor no input seja pra editar uma tarefa, ou para inserir um novo! E quando isso chega no Pai os estados 'descricao' ou 'data' são alterados, e isso faz o input funcionar.*/}
        </div>
    )
}

//OBS: Perceba que nesse exercício criamos um 'input' com superpoderes!! Pois se antes no React normal nós fazíamos um input funcionar de forma simples e às vezes dentro do próprio componente de Form.jsx, dessa vez criamos um componente complexo para os inputs! Fizemos com que ele recebesse condições de leitura, condições de tipo, e até condições de comunicação. 

//Isso foi necessário pois estamos subindo de nível, e é assim que grandes sistemas com os do Facebook, Netflix ou Aribnb trabalham.

//OBS: Esse componente Entrada que criamos aqui é um molde para todos os inputs que você terá no seu projeto, se você precisar de 20 ou mais inputs todos terão os mesmos padrões, e para definir a quantidade de inputs basta somente criar instâncias de <Entrada /> no Formula.