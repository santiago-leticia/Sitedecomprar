import { Link } from "react-router-dom";
import { listaAparelho } from "../../listaAparelhos";
export default function Home(){

    return(
        <main className="home">
            <div>
                <h2>Bem vindo ao Ponto Geek</h2>
            </div>
            <p></p>
            <aside className="texto">
                <p>O ponto greek, um lugar prefeito para fazer suas compras de produtos tecnologicos</p>
            </aside>
            <p></p>
            <article>
                <div className="pr1">
                    <h4>Produtos de intereses</h4>{
                    listaAparelho.slice(5,9).map((prod)=>(
                        <Link className="foto" to={`/aparelhos/visualizar/${prod.id}`}> 
                                <img className="f" src={prod.image} alt="" title={prod.modelo} />
                        </Link>
                    ))
                }
                </div>
                <aside className="pro1">
                    <figure>
                        <img src="/pr1.png" alt="" />
                    </figure>
                </aside>
            </article>
            <h5></h5>

            <article>
            <aside className="pro2">
                <figure>
                    <img src="/p2.png" alt="" />
                </figure>
            </aside>
            <div className="pr2">
                    <h4>Produtos de intereses</h4>{
                    listaAparelho.slice(1,5).map((prod)=>(
                        <Link className="foto" to={`/aparelhos/visualizar/${prod.id}`}> 
                                <img className="f" src={prod.image} alt="" title={prod.modelo}/>
                        </Link>
                    ))}
            </div>
            </article>
        </main>
    )
}