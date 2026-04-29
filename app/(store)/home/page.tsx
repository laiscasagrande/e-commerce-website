import ProductList from "./components/ProductList"

async function getProducts() { //vai mostrar o oii mesmo se a função ainda não terminou de carregar, para o usuário poder ver alguma coisa em tela
  const res = await fetch('https://fakestoreapi.com/products')
  return res.json()
}

export default async function Home() {

  const products = await getProducts() //vai esperar carregar tudo antes de continuar, para não corrermos o risco de mostrar undefined quando chamarmos products

  return (
    <>
      <main>
        znkjnsjdfbjfb<ProductList products={products}/>
      </main>
    </>
  )
}