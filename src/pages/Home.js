import Navbar from "../componentes/Navbar"

const Home = () =>{
  const url = '/imagens/Aurora Estetic.png'
 
    return(
        <div>
        <h1>AURORA ESTETIC</h1>
      <Navbar />
      <img className='rodapeAurora' src={url} ></img>
 
        </div>
    )
}
export default Home