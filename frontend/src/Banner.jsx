import "./Banner.css"

function Banner(props) {
  return (
    <>
    <div className="product-card">
        <img src={props.url} alt="Product Image"></img>
    </div>
    </>
  )
}

export default Banner