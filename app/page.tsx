import Buttons from "./components/Buttons";

export default async function Page() {

  return (
    <>
      <main className="flex flex-col items-center gap-5">
        <section>
          <h1 className="text-[2rem] font-extrabold text-center lg:text-[4rem] md:text-[3rem] sm:text-[2rem]">E-COMMERCE WEBSITE <br />TEMPLATE</h1>
        </section>
        <section className="flex gap-5">
          <Buttons/>
        </section>
      </main>
    </>
  )
}