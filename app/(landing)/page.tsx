import Buttons from "./components/Buttons";

export default async function Page() {

  return (
    <>
      <main className="flex flex-col items-center gap-5">
        <section>
          <h1 className="text-[1.5rem] p-5 font-extrabold text-center sm:text-[2rem] md:text-[3rem] lg:text-[4rem]">E-COMMERCE WEBSITE <br />TEMPLATE</h1>
        </section>
        <section className="flex gap-5">
          <Buttons/>
        </section>
      </main>
    </>
  )
} 