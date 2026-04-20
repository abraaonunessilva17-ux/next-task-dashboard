//Lembre que na pasta core temos o arquivo 'TarefaRepositorio.ts', é lá que ficam as regras do "backend", isto é, é lá que vai dizer o que o back vai precisar: as funções essenciais. E esse arquivo aqui (ColecaoTarefa.ts) é o que executa essas regras! OBS: Como o back é o do Firebase, é aqui que criaremos o código que conversa com o Firebase.

import {db} from "../config"; //Importamos {db} que foi criada em 'config.ts' que é a (central de comando) do projeto.
import { collection, QueryDocumentSnapshot, doc, addDoc, setDoc, getDoc, deleteDoc, getDocs } from 'firebase/firestore'; //Importamos isso para a nova forma de usar o #colecao e para ativar ferramentas nas funções. Veja mais sobre no final do arquivo.
import Tarefa from "../../core/Tarefa"; //Importamos a classe Tarefa.ts da pasta core.
import TarefaRepositorio from "../../core/TarefaRepositorio"; //Importamos o arquivo que guarda as regras do backend.

export default class ColecaoTarefa implements TarefaRepositorio { //Note o 'implements', isso diz que a classe ColecaoTarefa está 'assinando o contrato' que criei com 'TarefaRepositorio' que é onde estão as regras do backend.
    //Logo abaixo teremos um conversor, como nesse projeto temos o nosso "Mundo do TypeScript" (nosso app) onde usamos a classe Tarefas que tem seus métodos, tipos e um jeito de ser criada (new Tarefa..), temos o "Mundo do Firestore"(Nuvem), em que o Google não conhece a classe Tarefa e só entende documentos de texto/JSON. Por isso precisamos disso, para mandar para o banco os nossos dados de forma que ele entenda, e para recebê-los de forma que nosso app entenda.
    #conversor: any = { //Deixamos como privado.
         toFirestore(tarefa: Tarefa): any { //Do nosso app para o Google. Note abaixo que transformamos o "Tarefa" em um objeto simples que o banco de dados consege guardar. 
            return {
                descricao: tarefa.descricao,
                dataLimite: tarefa.dataLimite,
                concluido: tarefa.concluido
            } //Por mais que possamos criar um id manualmente, nunca o passamos aqui para ser levado para o banco. Pois o id do banco que é usado pra identifcar a tarefa.
         }, fromFirestore(snapshot: QueryDocumentSnapshot, options: any): Tarefa { //snapshot é uma caixa com os conteúdos. Ela tem o conteúdo dentro, mas também tem informações escritas do lado de fora (como o ID/Endereço). options:São apenas configurações extras que o Firebase usa às vezes (como lidar com datas).
            const dados = snapshot.data(options); //O método .data() olha o que está dentro do documento (os campos que você salvou: descricao, dataLimite, concluido) e transforma isso em um objeto JavaScript comum. Mas n pega ainda o id, pois ele fica "fora da caixa".

            const dataEmObjeto = dados.dataLimite?.toDate ? dados.dataLimite.toDate() : new Date(dados.dataLimite); //Pegamos a data do Firebase (que é um objeto complexo e garantimos que ela vire um objeto 'Date' do JS.
            
            const dataEmNumero = dataEmObjeto.getTime();//É um "filtro de segurança" para o seu app não travar se a data vier no formato do Google. Aqui vira o number que a classe quer pois transformamos o objeto Date em Milissegundos (number). Fizemos isso pq em Trefas.ts o dataLimite é 'number'.

            return new Tarefa(snapshot.id as any, dados.descricao, dataEmNumero, dados.concluido) //new Tarefa() é onde você faz a reconstrução do seu objeto oficial. Você pega as peças soltas e monta o seu "molde" (a classe Tarefa): dados.descricao, dados.dataLimite e etc que são conteúdos que estavam na caixa. o snapshot.id é o dado que está do lado de fora da caixa, e agora ele é inserido no Tarefa.
         }
    }

    async salvar(tarefa: Tarefa): Promise<Tarefa> {
        if(tarefa?.id) { //Se tarefa já possui id(modo editar), então faça abaixo..
            await setDoc(doc(this.#colecao(), tarefa.id), tarefa); //(modo edição): usamos a ferramenta 'doc' para criar a referência do endereço. Passamos o atalho this.#colecao() para indicar a 'gaveta' e o 'tarefa.id' para identificar o arquivo específico. Por fim, passamos o obj 'tarefa' com os novos dados que vão alterar os antigos.
            return tarefa //Ao término, delvolve a tarefa para que saibamos que terminou.
        } else {
            const docRef = await addDoc(this.#colecao(), tarefa); //Se não tem id(nova tarefa), em addDoc que cria uma tarefa nova, passamos 'this.#colecao()' para indicar a 'gaveta', e passamos o obj 'tarefa' para criar a nova tarefa.
            const docSnapshot = await getDoc(docRef); //Usamos getDoc para ler um documento específico (docRef) que guarda nosso 'snapshot', a foto dos dados.
            return docSnapshot.data() as Tarefa; //Retornamos a nova 'tarefa' prontinha já convertida e com id preenchido. Usamos 'as Tarefa' para assegurar o TypeScript de que esse arquivo é de fato do tipo Tarefa.
        }
    } //Usamos 'async' pois essa função que vem de 'TarefaRepositorio' usa Promise. No parâmetro o (tarefa: Tarefa) diz: Para isso funcionar, preciso entregar um objeto do tipo Tarefa. O 'Promise<Tarefa>' quer dizer que como o dado vem do (Google/Firebase) então temos a 'promessa' de que teremos o objeto <Tarefa> depois de alguns milissegundos.

    async excluir(tarefa: Tarefa): Promise<void>{
        if(tarefa?.id) { //Já que nosso 'id' é opcional e que 'doc' só aceita tarefas com id 'definido'  para excluir, criamos essa if que verifica se a tarefa possui mesmo 'id'. Se tiver, ela faz..
        const documentoRef = doc(this.#colecao(), tarefa.id); //Primeiro localizamos o documento usando o nosso atalho #colecao() e o ID.
        return await deleteDoc(documentoRef); //Pedimos ao Firebase para deletar esse documento específico
        }
    } //Para "excluir" funcionar precisamos do objeto 'Tarefa' para saber qual 'excluir', e a Promise dele não retorna nada(void) pois o dado será simplemente excluído. OBS: Mesmo n retornando nada <void>, mas usamos 'return' pois nele virá uma 'confirmação de exclusão'.

    async obterTodos(): Promise<Tarefa[]> {
        const snapshot = await getDocs(this.#colecao()); //Em snapshot guardamos o seguinte. O getDocs busca o "pacote" completo de documentos no banco, e nessa busca ele usa #colecao para preparar os documentos para a conversão no objeto <Tarefa>.
        return snapshot.docs.map(doc => doc.data()) as Tarefa[]; //Em snapshot que contém os pacotes de documentos já preparados, usamos 'docs' para acessar a lista de documentos e fazer um '.map(), onde em cada documento(doc) iremos passar 'data()' para 'abrir' os documentos e ativar neles o conversor e deixar eles no tipo <Tarefa>. O as Tarefa[] é para garantir ao TypeScript que é um array de Tarefa.

    } //obterTodos pede a lista de todas as tarefas[], mas note que ele não precisa do objeto 'Tarefa' no parâmetro, pois não passa nada para ter a lista.
    
    async concluirOuNaoConcluir(tarefa: Tarefa): Promise<Tarefa> {
        if(tarefa?.id) { //Já que nosso 'id' é opcional e que 'doc' só aceita tarefas com id 'definido' para alterar o concluído, criamos essa if que verifica se a tarefa possui mesmo 'id'. Se tiver, ela faz..
            tarefa.alternarConcluido(); //Ativamos no mundo do Backend no objeto Tarefa a função 'alternarConcluido()' que criamos no arquivo src/core/Tarefa.ts.
            const documentoRef = doc(this.#colecao(), tarefa.id); //Localizamos o documento usando o nosso atalho #colecao() e o ID.
            await setDoc(documentoRef, tarefa); //Usamos setDoc para ativar modo 'editar', e nele inserimos o 'documentoRef' que localizou o documento com ID e passamos 'tarefa' que será a tarefa atualizada com o 'status' de concluido alterado.
            return tarefa //Retornamos a tarefa
        }
        return tarefa; //Se não tiver id na tarefa, apenas retorna ela sem alteração.

    } //Você envia uma tarefa e tem a 'Promise' que o banco devolverá a tarefa com o valor de 'concluido = true' ou 'concluido = false' criando uma alternância. OBS: Passamos uma tarefa pois precisamos dizer qual tarefa será 'concluída' ou não.

    #colecao() {
        return collection(db, 'tarefas').withConverter(this.#conversor as any) as any; // o 'db' é a conexão que abrimos no 'config.ts'. É como se estivessemos pedindo para abrir aquela conta específica do Google. 'tarefas' é a gaveta (coleção) dentro do banco. Se não existir, o Firebase criará uma com esse nome assim que salvarmos a primeira coisa. 
    
        //E WithConverter(this.#conversor) -> nele colocamos nosso conversor, aqui estamos dizendo: "Firebase, toda vez que eu empurrar um objeto Tarefa para você, use o toFirestore para limpar o ID. E toda vez que você me devolver algo, use o fromFirestore para transformar em uma Tarefa oficial".

        //Como precisamos da conversão feita pelo "#conversor" que criamos acima em cada uma dessas funções (salvar, excluir e obterTodos), criamos '#colecao' como facilitador, que evita que chamemos o conversor em cada função.
    }
}

//Note que no topo do arquivo importamos isso: import { collection, withConverter, doc, addDoc, setDoc, getDoc } from 'firebase/firestore'; 

//Sabemos que essa é a forma de ativar as configurações do Firebase que usaremos nas funções. Sabendo disso:
/*
doc --> Serve para localizar um documento pelo ID.
addDoc --> Serve para Criar (uma nova tarefa).
setDoc --> Serve para Editar (uma tarefa).
getDoc --> Serve para ler um documento específico.
getDocs --> Serve para buscar um 'pacote' de documentos (Nesse paconte contém o seu documento desejado e vários outros).
deleteDoc --> Serve para deletar um documento.
*/

//OBS: Sempre onde tiver '.data()' serve para ativar a conversão do '#conversor' contida no '#colecao'. Ele é o comando de 'traduzir/converter'.

/*
AQUI A FUNÇÃO OBTER TODOS ANTES DO WITHCONVETER LÁ NO TOPO ACUSAR ERRO VERMELHO NELE.
async obterTodos(): Promise<Tarefa[]> {
        const snapshot = await getDocs(this.#colecao()); //Em snapshot guardamos o seguinte. O getDocs busca o "pacote" completo de documentos no banco, e nessa busca ele usa #colecao para preparar os documentos para a conversão no objeto <Tarefa>.
        return snapshot.docs.map(doc => doc.data()) as Tarefa[]; //Em snapshot que contém os pacotes de documentos já preparados, usamos 'docs' para acessar a lista de documentos e fazer um '.map(), onde em cada documento(doc) iremos passar 'data()' para 'abrir' os documentos e ativar neles o conversor e deixar eles no tipo <Tarefa>. O as Tarefa[] é para garanti ao TypeScript que é um arra de Tarefa.

    }
*/