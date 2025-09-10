import { useNavigate, useParams } from "react-router-dom";
import { listaAparelho } from "../../listaAparelhos";

export default function VisualizarAparelhos(){
    const visualizar= listaAparelho
    const navegacao = useNavigate()
    const {id} = useParams()
    const nid:number=Number(id?? 0)
    const proc=visualizar.filter(prod=>prod.id==nid)
    const aparelho=proc[0]


    const comprar=()=>{
        alert(`Comprar feita do produto: ${aparelho.modelo}`)
        return navegacao("/aparelhos")
    }
    return(
        <main>
            <aside>
                <div>
                    <h2>Produto: {aparelho.modelo}</h2>
                    <h3>{aparelho.marca} | {aparelho.preco}</h3>
                    <img src={aparelho.image} alt="" />
                    <a>
                        <h3>Descrição: </h3>
                        <p>{aparelho.descricao}</p>
                    </a>
                </div>
            </aside>
            <button onClick={comprar}>Comprar</button>
        </main>
    )
}