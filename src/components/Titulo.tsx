interface propsTitulo {
    children: any  //O children é uma palavra mágica no React. Ela serve para quando você quer colocar um componente dentro do outro, nesse exemplo, Layout.tsx está mandando um 'titulo' para cá, e o 'any' serve para dizer ao TypeScript que tudo bem aceitar esse tipo de dado.
}

export default function Titulo(props: propsTitulo) {
    return(
        <div className={`flex flex-col justify-center`}>
        <h1 className={`px-2 py-2 text-2xl font-medium`}>{props.children}</h1> {/*Aqui {props.children} está sendo usado para pegar de forma dinâmica o 'titulo' que foi passado para <Layout titulo=""> no index.tsx. Ou seja, Layout.tsx importa Titulo.tsx nele, e index.tsx passa a prop titulo pra Layout que manda pra Titulo.tsx.*/}
        <hr className="border-2 border-blue-500"/>
        </div>
    )

}