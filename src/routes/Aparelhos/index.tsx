import { Link } from "react-router-dom";
import { listaAparelho } from "../../listaAparelhos";


export default function Aparelhos(){

    return(
        <main>
            <p></p>
            <div className="titulo">
                <h1>Aparelhos</h1>
            </div>
            <figure>{
                listaAparelho.slice(0,5).map((prod)=>(
                    <div key={prod.id}>
                        <h4>{prod.modelo}</h4>
                        <Link to={`/aparelhos/visualizar/${prod.id}`}> 
                            <a>
                                <img src={prod.image} alt=""  title={prod.modelo}/>
                            </a>
                        </Link>
                        <p>Preço: {prod.preco}</p>
                    </div>
                ))
            }
            </figure>
            <figure>{
                listaAparelho.slice(5,10).map((prod)=>(
                    <div key={prod.id}>
                        <h4>{prod.modelo}</h4>
                        <Link to={`/aparelhos/visualizar/${prod.id}`}> 
                            <a>
                                <img src={prod.image} alt="" title={prod.modelo} />
                            </a>
                        </Link>
                        <p>Preço: {prod.preco}</p>
                    </div>
                ))
            }
            </figure>
        </main>
    )
}