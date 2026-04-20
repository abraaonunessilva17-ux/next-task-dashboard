import Titulo from "./Titulo"; //Importamos o componente Titulo.tsx, pois ele é um filho do Layout, e mandaremos dados para ele.

interface LayoutProps {
    //Imagine que você está criando uma caixa (o Layout). Esse 'interface' aqui é a etiqueta do lado de fora da caixa dizendo o que tem que ter dentro dela para ela funcionar.
    titulo: string //Você está dizendo que, quem usar o Layout (por exemplo, o index.tsx), obrigatoriamente precisa passar um texto (string) para o título.
    children: any //O children é uma palavra mágica no React. Ela serve para quando você quer colocar um componente dentro do outro, tipo: Quando estiver em index.tsx e fizer <Layout> <Conteudo /> </Layout>. O any diz que pode ser qualquer coisa (um texto, outro componente, uma lista, etc.).
}

export default function Layout(props: LayoutProps) {
    return (
        <div>
            <Titulo>{props.titulo}</Titulo>{/*Colocamos aqui o componente Titulo, e no seu conteúdo passamos prop.titulo, dessa forma a prop 'titulo' que index.tsx manda para Layout.tsx, está sendo passada para Titulo.tsx.*/}
            <div>{props.children}</div> {/*Essa props.children serve para que aqui em Layout seja renderizado todo o conteúdo do projeto, que vem de index.tsx para <Layout>{...}</Layout>.*/}
        </div>
    )

}