//Essa página é o coração (Core) da aplicação, aqui não lidamos com a "casca" (o visual com HTML/CSS). Note que usamos '.ts' e não '.tsx' na extensão desse arquivo, porque ele é de lógica pura

//Essa pasta "core" serve para guardar as "Regras de Negócio". É onde você define como os dados do seu sistema devem se comportar, independente se você está usando React, Vue ou até mesmo se o site está fora do ar.

export default class Tarefa {  //Essa class Tarefa é um "molde", antes você lidava com nomes e idades soltos. Agora, você criou  um objeto oficial chamado "Tarefa". Toda vez que o seu sitema falar de um cliente, ele seguirá esse padrão exato.
    #id: string | null //string ou null são os únicos tipos de valor que id pode ter, definimos com TypeScript. OBS: Você pode passar um id manualmente, ou pode deixar o banco criar um, se vc n passar então será null e o banco cria.
    #descricao: string //string é o único tipo de valor que descricao pode ter, definimos isso com TypeScript.
    #dataLimite: number //number é o único tipo de valor que dataLimite pode ter, definimos isso com TypeScript.
    #concluido: boolean //boolean é o único tipo de valor que concluido pode ter, definimos isso com Typescript.

    //OBS: OS "#" antes dos nomes é uma funcionalidade moderna do JavaScript/TypeScript chamada Atributos Privados. Eles impedem que alguém fora da classe Tabela mude o nome do Tarefa diretamente, ex: tabela.descricao = "Mudei". Usamos isso porque nos garante que só conseguimos acessar esses valores pelos "getters" que criamos abaixo.

    constructor(id: string | null = null, descricao: string, dataLimite: number, concluido: boolean = false) { //Acima repetimos a regra do id, para que você possa criar um id, ou deixar null para que o banco o gere. Note o concluido, usamos boolean = false porque todas começarão como n concluídas.
        this.#id = id
        this.#descricao = descricao
        this.#dataLimite = dataLimite
        this.#concluido =  concluido
        //constructor é a função que 'nasce' com o objeto. Quando você fizer "new Tarefa("1233", Olá, 20/12)", o construtor pega esses valores e guarda nas variáveis privadas.
    }

    alternarConcluido() { //Função criada no mundo TypeScript para alterar o 'status' da tarefa, mundando de concluido: boolean false para concluido boolean true e vice e versa.
        this.#concluido = !this.#concluido
    }//Isso será usado no mundo do Banco de dados no arquivo src/backend/db/ColecaoTarefa.tsx.

    static vazio() {
        return new Tarefa('', '', 0)
    } //Isso é um facilitador. Em vez que você escrever new Tarefa('','', 0) toda vez que precisar de um tarefa limpa (para um formulário de "Nova Tarefa", por exemplo) você só chama Tarefa.vazio().

    get id() { //Esse é um Getter. Isso permite que você "leia" o valor (ex: console.log(tarefa.id)), mas como não existem "setters", você não pode alterá-los por acidente.
        return this.#id
    }

    get descricao() {
        return this.#descricao
    }

    get dataLimite() {
        return this.#dataLimite
    }

    get concluido() {
        return this.#concluido
    }
 
}

//DICA ESMERALDA: Toda vez que for criar um arquivo "Core" da sua aplicação assim como esse, se atente ao padrão que sempre deve se repetir, que é: atributos privados (como: #id), constructor, getters (como: get id() {..}) e static vazio. E nesse caso o que muda são as propriedades. No projeto de Clientes, as propriedades eram 'nome' e 'idade', no seu Dashboard, são 'descricao', 'dataLimite' e 'concluido'..

