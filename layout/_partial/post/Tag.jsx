import { useHexoContext } from "../../_component/HexoContext"

export default function Tag({item}) {
  const { url_for } = useHexoContext();

  return <div className="tags">
    { item.tags.map(x =>
      <a href={url_for(x.path)} key={x.path}> {x.name} </a>
    ) }
  </div>
}
