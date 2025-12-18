import { useHexoContext } from "../../_component/HexoContext"

export default function Title({item, index}) {
  const {url_for} = useHexoContext();
  if( item.link )
    if (item.title)
      return <h1 className="title"><a href={item.link} target="_blank">{ item.title }</a></h1>;
    else
      return <h1 className="title"><a href={item.link} target="_blank">{ item.link }</a></h1>
  else
    if (index)
      return <h1 className="title"><a href={url_for(item.path)}>{ item.title }</a></h1>
    else
      return <h1 className="p-name title" itemProp="headline name">{ item.title }</h1>
}
