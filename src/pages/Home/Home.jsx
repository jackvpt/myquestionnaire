// CSS
import "./Home.scss"

import { useItems } from "../../hooks/useItems"
import Edit from "../../components/Edit/Edit"
import ItemsDataGrid from "../../components/ItemsDataGrid/ItemsDataGrid"
import FilterBar from "../../components/FilterBar/FilterBar"
import ItemsCards from "../../components/ItemsCards/ItemsCards"

export default function Inventory() {
  const { data, isLoading, isError, error } = useItems()

  if (isLoading) return <p>Chargement…</p>
  if (isError) return <p>{error.message}</p>

  return (
    <section className="container__home">
      <h1>My Questionnaire</h1>
      <div className="container__home__layout">


      </div>
    </section>
  )
}
