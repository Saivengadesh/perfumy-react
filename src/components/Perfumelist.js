import one from "../images/one.jpg"
import two from "../images/two.jpg"
import three from "../images/three.jpg"

function Perfumelist()
{
  return(
    <div class="products">
            <div class="box">
                        <img src={one} alt="one"/>
                        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>    
            </div>
                
            
            <div class="box">
                <img src={two} alt="two"/>  
                <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p> 
            </div>
            <div class="box">
                <img src={three} alt="three"/>
                <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
            </div>

            
        </div>
  )
}
export default Perfumelist