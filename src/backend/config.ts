//Esse arquivo é como a Central de Comando da conexão entre o seu Frontend e o Google. Ele serve para:

//1. Inicializar o "Túnel" de Comunicação. O Firebase não fica conectado o tempo todo. O config.ts roda assim que o seu app inicia para abrir esse túnel. Ele usa as credenciais que você colocou no .env.local para provar que aquele site tem permissão para mexer no banco de dados "X".

//2. Evitar a Reinicialização (O erro do Next.js). Lembra que falamos do if (!firebase.apps.length)? O config.ts é o lugar onde essa lógica mora. Ele garante que, mesmo que você edite o código 50 vezes e a página dê "refresh", o app só se conecte ao Firebase uma única vez, economizando memória e evitando erros chatos no console.

//3. Exportar as Ferramentas Prontas. A parte mais importante é o export default. Em vez de você ter que configurar o Firebase em cada página do seu site, você faz tudo uma vez só no config.ts e exporta o banco já "pronto para o uso".

import { initializeApp, getApps, getApp } from "firebase/app"; //initializeApp é o botão de "ligar". Ela recebe aquele seu objeto firebaseConfig (com as chaves do .env.local) e tenta estabelecer o contato com o servidor do Google. getApps: Ela olha para o seu projeto e pergunta: "Já existe algum 'túnel' de conexão aberto aqui?". Ela retorna uma lista (array) com as conexões ativas. getApp: Se já existir uma conexão aberta, essa função pega essa conexão para você usar, em vez de criar uma nova do zero.
import { getFirestore } from "firebase/firestore"; //getFirestore: O Firebase tem dois tipos de bancos de dados (o Realtime e o Firestore). Ao importar o getFirestore, você está dizendo: "Eu quero usar o banco de dados moderno, baseado em coleções e documentos". Ela pega aquela conexão que você abriu com o initializeApp e prepara as ferramentas de banco de dados (como adicionar, ler ou excluir tarefas).

const firebaseConfig = { //Objeto de Configuração (Puxando do seu .env.local)
    apiKey: process.env.NEXT_PUBLIC_API_KEY, //É a chave de identificação da API. Diz qual projeto está fazendo a requisição.
    authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN, //Endereço oficial do seu projeto no Firebase (geralmente usado para sistemas de login).
    projectId: process.env.NEXT_PUBLIC_PROJECT_ID //É o ID único do seu projeto.
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp(); //A Lógica de Inicialização (Evita erro de duplicidade no Next.js)

const db = getFirestore(app); //A Instância do Banco de Dados

export {db}; //Exportação para uso em outros arquivos