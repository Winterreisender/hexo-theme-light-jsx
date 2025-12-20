import { useHexoContext } from "../../_component/HexoContext"

export default function Category({item}) {
  const { url_for } = useHexoContext();

  return <div className="categories">
    { item.categories.map(x =>
      <a href={url_for(x.path)} key={x.path}> {x.name} </a>
    ) }
  </div>
}
