import Header from "./Header"

import Main_cards from "./Main_cards"

import Footer from "./Footer"

const App = () => {
  return (
    <>
     <Header/>
      <div className="card-container">
      <Main_cards nombre="Carlos" puesto="Product Owner" email={"carlos@gmail.com"}/>
      <Main_cards nombre="Victor" puesto="Fronted developer" email={"miranda839@gmail.com"}/>
      <Main_cards nombre="Nicolas" puesto="Backend developer" email={"nicolas@gmail.com"}/>
      <Main_cards nombre="Agustin" puesto="Designer" email={"agustin@gmail.com"}/>
      </div>
      <Footer />
    </>
  )
}
export default App

